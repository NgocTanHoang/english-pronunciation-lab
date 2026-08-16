import { AccentType } from '../types';

class AudioService {
  private synth: SpeechSynthesis | null = null;
  private audioContext: AudioContext | null = null;
  private mediaRecorder: MediaRecorder | null = null;
  private recordedChunks: Blob[] = [];
  private currentAudioStream: MediaStream | null = null;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.synth = window.speechSynthesis;
    }
  }

  private getAudioContext(): AudioContext {
    if (!this.audioContext) {
      const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.audioContext = new AudioContextClass();
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
    return this.audioContext;
  }

  // Play text or single word with selected English accent (UK / US) & speed
  public speak(
    text: string,
    accent: AccentType = 'UK',
    rate: number = 1.0,
    onStart?: () => void,
    onEnd?: () => void
  ): void {
    if (!this.synth) {
      console.warn('SpeechSynthesis is not supported in this browser.');
      onEnd?.();
      return;
    }

    this.synth.cancel(); // Stop any pending utterance

    const cleanText = text.replace(/[\/\[\]]/g, '').trim();
    if (!cleanText) {
      onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = Math.max(0.5, Math.min(rate, 2.0));
    utterance.pitch = 1.0;

    const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
    utterance.lang = targetLang;

    // Pick best matching voice
    const voices = this.synth.getVoices();
    if (voices && voices.length > 0) {
      const match = voices.find(
        (v) =>
          v.lang.replace('_', '-').toLowerCase().startsWith(targetLang.toLowerCase()) ||
          (accent === 'UK' && (v.name.includes('UK') || v.name.includes('British') || v.name.includes('Great Britain'))) ||
          (accent === 'US' && (v.name.includes('US') || v.name.includes('United States') || v.name.includes('American')))
      );
      if (match) {
        utterance.voice = match;
      }
    }

    if (onStart) utterance.onstart = () => onStart();
    if (onEnd) {
      utterance.onend = () => onEnd();
      utterance.onerror = () => onEnd();
    }

    this.synth.speak(utterance);
  }

  public stopSpeaking(): void {
    if (this.synth) {
      this.synth.cancel();
    }
  }

  // Generate scientific pitch frequency curve for intonation demonstration using Web Audio API
  public playIntonationPitchSweep(
    pitchPattern: 'falling' | 'rising' | 'fall-rise' | 'rise-fall',
    durationMs: number = 1200
  ): void {
    try {
      const ctx = this.getAudioContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      const now = ctx.currentTime;
      const dur = durationMs / 1000;

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.18, now + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);

      if (pitchPattern === 'falling') {
        osc.frequency.setValueAtTime(240, now);
        osc.frequency.exponentialRampToValueAtTime(280, now + dur * 0.3);
        osc.frequency.exponentialRampToValueAtTime(130, now + dur);
      } else if (pitchPattern === 'rising') {
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + dur * 0.3);
        osc.frequency.exponentialRampToValueAtTime(320, now + dur);
      } else if (pitchPattern === 'fall-rise') {
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + dur * 0.55);
        osc.frequency.exponentialRampToValueAtTime(260, now + dur);
      } else {
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(300, now + dur * 0.5);
        osc.frequency.exponentialRampToValueAtTime(150, now + dur);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + dur);
    } catch (e) {
      console.error('Failed to play pitch sweep:', e);
    }
  }

  // Audio Recording with MediaRecorder API
  public async startRecording(onDataAvailable?: (blob: Blob) => void): Promise<MediaStream> {
    this.recordedChunks = [];
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error('Microphone access is not supported in this browser environment.');
    }

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    this.currentAudioStream = stream;

    const mimeType = MediaRecorder.isTypeSupported('audio/webm')
      ? 'audio/webm'
      : MediaRecorder.isTypeSupported('audio/mp4')
      ? 'audio/mp4'
      : '';

    const options = mimeType ? { mimeType } : undefined;
    this.mediaRecorder = new MediaRecorder(stream, options);

    this.mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) {
        this.recordedChunks.push(e.data);
        if (onDataAvailable) onDataAvailable(e.data);
      }
    };

    this.mediaRecorder.start(100); // 100ms slices
    return stream;
  }

  public stopRecording(): Promise<Blob> {
    return new Promise((resolve, reject) => {
      if (!this.mediaRecorder) {
        reject(new Error('No active recorder found.'));
        return;
      }

      this.mediaRecorder.onstop = () => {
        const mime = this.recordedChunks[0]?.type || 'audio/webm';
        const audioBlob = new Blob(this.recordedChunks, { type: mime });
        this.cleanupRecordingStream();
        resolve(audioBlob);
      };

      if (this.mediaRecorder.state !== 'inactive') {
        this.mediaRecorder.stop();
      } else {
        const mime = this.recordedChunks[0]?.type || 'audio/webm';
        resolve(new Blob(this.recordedChunks, { type: mime }));
      }
    });
  }

  public cancelRecording(): void {
    if (this.mediaRecorder && this.mediaRecorder.state !== 'inactive') {
      try {
        this.mediaRecorder.stop();
      } catch (e) {
        console.warn('Error stopping recorder', e);
      }
    }
    this.cleanupRecordingStream();
    this.recordedChunks = [];
  }

  private cleanupRecordingStream(): void {
    if (this.currentAudioStream) {
      this.currentAudioStream.getTracks().forEach((track) => track.stop());
      this.currentAudioStream = null;
    }
  }

  // Live Web Speech Recognition for speech transcription
  public recordAndRecognizeSpeech(
    accent: AccentType = 'UK',
    onResult: (transcript: string, isFinal: boolean) => void,
    onError: (err: string) => void,
    onEnd: () => void
  ): { stop: () => void } {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      onError('Speech Recognition API is not natively supported in this browser. You can still record and playback audio.');
      onEnd();
      return { stop: () => {} };
    }

    const recognition = new SpeechRecognitionClass();
    recognition.lang = accent === 'UK' ? 'en-GB' : 'en-US';
    recognition.interimResults = true;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    let fullTranscript = '';

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; ++i) {
        if (event.results[i].isFinal) {
          fullTranscript += event.results[i][0].transcript;
        } else {
          interim += event.results[i][0].transcript;
        }
      }
      onResult(fullTranscript || interim, !!fullTranscript);
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onerror = (event: any) => {
      console.warn('SpeechRecognition error:', event.error);
      onError(event.error);
    };

    recognition.onend = () => {
      onEnd();
    };

    try {
      recognition.start();
    } catch (e) {
      onError(String(e));
      onEnd();
    }

    return {
      stop: () => {
        try {
          recognition.stop();
        } catch (e) {
          console.warn('Recognition stop error', e);
        }
      },
    };
  }
}

export const audioService = new AudioService();
