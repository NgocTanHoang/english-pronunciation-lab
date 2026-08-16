import { AccentType } from '../types';

export const PHONEME_AUDIO_MAP: Record<
  string,
  {
    isolatedPrompt: string;
    rate?: number;
    description: string;
    formants?: [number, number, number];
  }
> = {
  // Monophthongs (12)
  'p-i-long': { isolatedPrompt: 'ee', rate: 0.7, formants: [280, 2250, 2900], description: 'Âm /iː/ dài' },
  '/iː/': { isolatedPrompt: 'ee', rate: 0.7, formants: [280, 2250, 2900], description: 'Âm /iː/ dài' },
  'iː': { isolatedPrompt: 'ee', rate: 0.7, formants: [280, 2250, 2900], description: 'Âm /iː/ dài' },

  'p-i-short': { isolatedPrompt: 'ih', rate: 0.95, formants: [400, 1900, 2600], description: 'Âm /ɪ/ ngắn' },
  '/ɪ/': { isolatedPrompt: 'ih', rate: 0.95, formants: [400, 1900, 2600], description: 'Âm /ɪ/ ngắn' },
  'ɪ': { isolatedPrompt: 'ih', rate: 0.95, formants: [400, 1900, 2600], description: 'Âm /ɪ/ ngắn' },

  'p-e': { isolatedPrompt: 'eh', rate: 0.9, formants: [550, 1800, 2500], description: 'Âm /e/ ngắn' },
  '/e/': { isolatedPrompt: 'eh', rate: 0.9, formants: [550, 1800, 2500], description: 'Âm /e/ ngắn' },
  'e': { isolatedPrompt: 'eh', rate: 0.9, formants: [550, 1800, 2500], description: 'Âm /e/ ngắn' },

  'p-ae': { isolatedPrompt: 'aa', rate: 0.85, formants: [700, 1700, 2450], description: 'Âm /æ/ mở rộng' },
  '/æ/': { isolatedPrompt: 'aa', rate: 0.85, formants: [700, 1700, 2450], description: 'Âm /æ/ mở rộng' },
  'æ': { isolatedPrompt: 'aa', rate: 0.85, formants: [700, 1700, 2450], description: 'Âm /æ/ mở rộng' },

  'p-a-long': { isolatedPrompt: 'aah', rate: 0.7, formants: [750, 1100, 2500], description: 'Âm /ɑː/ trầm dài' },
  '/ɑː/': { isolatedPrompt: 'aah', rate: 0.7, formants: [750, 1100, 2500], description: 'Âm /ɑː/ trầm dài' },
  'ɑː': { isolatedPrompt: 'aah', rate: 0.7, formants: [750, 1100, 2500], description: 'Âm /ɑː/ trầm dài' },

  // Short O (box, hot, lot) - /ɒ/
  'p-short-o': { isolatedPrompt: 'ah', rate: 0.85, formants: [600, 900, 2550], description: 'Âm /ɒ/ tròn môi ngắn' },
  'p-o-short': { isolatedPrompt: 'ah', rate: 0.85, formants: [600, 900, 2550], description: 'Âm /ɒ/ tròn môi ngắn' },
  '/ɒ/': { isolatedPrompt: 'ah', rate: 0.85, formants: [600, 900, 2550], description: 'Âm /ɒ/ tròn môi ngắn' },
  'ɒ': { isolatedPrompt: 'ah', rate: 0.85, formants: [600, 900, 2550], description: 'Âm /ɒ/ tròn môi ngắn' },

  // Long O (door, walk, law) - /ɔː/
  'p-long-o': { isolatedPrompt: 'awe', rate: 0.75, formants: [450, 800, 2600], description: 'Âm /ɔː/ dài' },
  'p-o-long': { isolatedPrompt: 'awe', rate: 0.75, formants: [450, 800, 2600], description: 'Âm /ɔː/ dài' },
  '/ɔː/': { isolatedPrompt: 'awe', rate: 0.75, formants: [450, 800, 2600], description: 'Âm /ɔː/ dài' },
  'ɔː': { isolatedPrompt: 'awe', rate: 0.75, formants: [450, 800, 2600], description: 'Âm /ɔː/ dài' },

  // Short U (book, good, put) - /ʊ/
  'p-short-u': { isolatedPrompt: 'ooh', rate: 0.95, formants: [450, 1100, 2300], description: 'Âm /ʊ/ thả lỏng' },
  'p-u-short': { isolatedPrompt: 'ooh', rate: 0.95, formants: [450, 1100, 2300], description: 'Âm /ʊ/ thả lỏng' },
  '/ʊ/': { isolatedPrompt: 'ooh', rate: 0.95, formants: [450, 1100, 2300], description: 'Âm /ʊ/ thả lỏng' },
  'ʊ': { isolatedPrompt: 'ooh', rate: 0.95, formants: [450, 1100, 2300], description: 'Âm /ʊ/ thả lỏng' },

  // Long U (blue, food) - /uː/
  'p-long-u': { isolatedPrompt: 'ooo', rate: 0.7, formants: [300, 870, 2250], description: 'Âm /uː/ chu môi dài' },
  'p-u-long': { isolatedPrompt: 'ooo', rate: 0.7, formants: [300, 870, 2250], description: 'Âm /uː/ chu môi dài' },
  '/uː/': { isolatedPrompt: 'ooo', rate: 0.7, formants: [300, 870, 2250], description: 'Âm /uː/ chu môi dài' },
  'uː': { isolatedPrompt: 'ooo', rate: 0.7, formants: [300, 870, 2250], description: 'Âm /uː/ chu môi dài' },

  // Wedge / Short U (cup, love) - /ʌ/
  'p-wedge': { isolatedPrompt: 'uh', rate: 1.0, formants: [650, 1200, 2550], description: 'Âm /ʌ/ bật hơi' },
  '/ʌ/': { isolatedPrompt: 'uh', rate: 1.0, formants: [650, 1200, 2550], description: 'Âm /ʌ/ bật hơi' },
  'ʌ': { isolatedPrompt: 'uh', rate: 1.0, formants: [650, 1200, 2550], description: 'Âm /ʌ/ bật hơi' },

  // Long Er / Nurse (bird, work) - /ɜː/
  'p-er-long': { isolatedPrompt: 'err', rate: 0.75, formants: [500, 1350, 1700], description: 'Âm /ɜː/ uốn lưỡi' },
  'p-schwa-long': { isolatedPrompt: 'err', rate: 0.75, formants: [500, 1350, 1700], description: 'Âm /ɜː/ uốn lưỡi' },
  '/ɜː/': { isolatedPrompt: 'err', rate: 0.75, formants: [500, 1350, 1700], description: 'Âm /ɜː/ uốn lưỡi' },
  'ɜː': { isolatedPrompt: 'err', rate: 0.75, formants: [500, 1350, 1700], description: 'Âm /ɜː/ uốn lưỡi' },

  // Schwa (about, banana) - /ə/
  'p-schwa': { isolatedPrompt: 'uh', rate: 1.15, formants: [500, 1500, 2500], description: 'Âm schwa /ə/ nhẹ' },
  '/ə/': { isolatedPrompt: 'uh', rate: 1.15, formants: [500, 1500, 2500], description: 'Âm schwa /ə/ nhẹ' },
  'ə': { isolatedPrompt: 'uh', rate: 1.15, formants: [500, 1500, 2500], description: 'Âm schwa /ə/ nhẹ' },

  // Diphthongs (8)
  'p-diph-ei': { isolatedPrompt: 'ay', rate: 0.8, description: 'Âm đôi /eɪ/' },
  '/eɪ/': { isolatedPrompt: 'ay', rate: 0.8, description: 'Âm đôi /eɪ/' },
  'eɪ': { isolatedPrompt: 'ay', rate: 0.8, description: 'Âm đôi /eɪ/' },

  'p-diph-ai': { isolatedPrompt: 'eye', rate: 0.8, description: 'Âm đôi /aɪ/' },
  '/aɪ/': { isolatedPrompt: 'eye', rate: 0.8, description: 'Âm đôi /aɪ/' },
  'aɪ': { isolatedPrompt: 'eye', rate: 0.8, description: 'Âm đôi /aɪ/' },

  'p-diph-oi': { isolatedPrompt: 'oy', rate: 0.8, description: 'Âm đôi /ɔɪ/' },
  '/ɔɪ/': { isolatedPrompt: 'oy', rate: 0.8, description: 'Âm đôi /ɔɪ/' },
  'ɔɪ': { isolatedPrompt: 'oy', rate: 0.8, description: 'Âm đôi /ɔɪ/' },

  'p-diph-ou': { isolatedPrompt: 'oh', rate: 0.8, description: 'Âm đôi /əʊ/ /oʊ/' },
  '/əʊ/': { isolatedPrompt: 'oh', rate: 0.8, description: 'Âm đôi /əʊ/' },
  'əʊ': { isolatedPrompt: 'oh', rate: 0.8, description: 'Âm đôi /əʊ/' },
  '/oʊ/': { isolatedPrompt: 'oh', rate: 0.8, description: 'Âm đôi /oʊ/' },
  'oʊ': { isolatedPrompt: 'oh', rate: 0.8, description: 'Âm đôi /oʊ/' },

  'p-diph-au': { isolatedPrompt: 'ow', rate: 0.8, description: 'Âm đôi /aʊ/' },
  '/aʊ/': { isolatedPrompt: 'ow', rate: 0.8, description: 'Âm đôi /aʊ/' },
  'aʊ': { isolatedPrompt: 'ow', rate: 0.8, description: 'Âm đôi /aʊ/' },

  'p-diph-ia': { isolatedPrompt: 'ear', rate: 0.8, description: 'Âm đôi /ɪə/' },
  'p-diph-ie': { isolatedPrompt: 'ear', rate: 0.8, description: 'Âm đôi /ɪə/' },
  '/ɪə/': { isolatedPrompt: 'ear', rate: 0.8, description: 'Âm đôi /ɪə/' },
  'ɪə': { isolatedPrompt: 'ear', rate: 0.8, description: 'Âm đôi /ɪə/' },

  'p-diph-ea': { isolatedPrompt: 'air', rate: 0.8, description: 'Âm đôi /eə/' },
  'p-diph-ee': { isolatedPrompt: 'air', rate: 0.8, description: 'Âm đôi /eə/' },
  '/eə/': { isolatedPrompt: 'air', rate: 0.8, description: 'Âm đôi /eə/' },
  'eə': { isolatedPrompt: 'air', rate: 0.8, description: 'Âm đôi /eə/' },

  'p-diph-ua': { isolatedPrompt: 'cure', rate: 0.8, description: 'Âm đôi /ʊə/' },
  'p-diph-ue': { isolatedPrompt: 'cure', rate: 0.8, description: 'Âm đôi /ʊə/' },
  '/ʊə/': { isolatedPrompt: 'cure', rate: 0.8, description: 'Âm đôi /ʊə/' },
  'ʊə': { isolatedPrompt: 'cure', rate: 0.8, description: 'Âm đôi /ʊə/' },

  // Consonants (24)
  // Stops / Plosives
  'p-p': { isolatedPrompt: 'puh', rate: 1.1, description: 'Âm bật môi /p/' },
  '/p/': { isolatedPrompt: 'puh', rate: 1.1, description: 'Âm bật môi /p/' },
  'p': { isolatedPrompt: 'puh', rate: 1.1, description: 'Âm bật môi /p/' },

  'p-b': { isolatedPrompt: 'buh', rate: 1.1, description: 'Âm hữu thanh /b/' },
  '/b/': { isolatedPrompt: 'buh', rate: 1.1, description: 'Âm hữu thanh /b/' },
  'b': { isolatedPrompt: 'buh', rate: 1.1, description: 'Âm hữu thanh /b/' },

  'p-t': { isolatedPrompt: 'tuh', rate: 1.1, description: 'Âm bật răng /t/' },
  '/t/': { isolatedPrompt: 'tuh', rate: 1.1, description: 'Âm bật răng /t/' },
  't': { isolatedPrompt: 'tuh', rate: 1.1, description: 'Âm bật răng /t/' },

  'p-d': { isolatedPrompt: 'duh', rate: 1.1, description: 'Âm hữu thanh /d/' },
  '/d/': { isolatedPrompt: 'duh', rate: 1.1, description: 'Âm hữu thanh /d/' },
  'd': { isolatedPrompt: 'duh', rate: 1.1, description: 'Âm hữu thanh /d/' },

  'p-k': { isolatedPrompt: 'kuh', rate: 1.1, description: 'Âm ngạc mềm /k/' },
  '/k/': { isolatedPrompt: 'kuh', rate: 1.1, description: 'Âm ngạc mềm /k/' },
  'k': { isolatedPrompt: 'kuh', rate: 1.1, description: 'Âm ngạc mềm /k/' },

  'p-g': { isolatedPrompt: 'guh', rate: 1.1, description: 'Âm ngạc mềm /ɡ/' },
  '/ɡ/': { isolatedPrompt: 'guh', rate: 1.1, description: 'Âm ngạc mềm /ɡ/' },
  'ɡ': { isolatedPrompt: 'guh', rate: 1.1, description: 'Âm ngạc mềm /ɡ/' },
  '/g/': { isolatedPrompt: 'guh', rate: 1.1, description: 'Âm ngạc mềm /g/' },
  'g': { isolatedPrompt: 'guh', rate: 1.1, description: 'Âm ngạc mềm /g/' },

  // Fricatives
  'p-f': { isolatedPrompt: 'fuh', rate: 0.9, description: 'Âm răng môi /f/' },
  '/f/': { isolatedPrompt: 'fuh', rate: 0.9, description: 'Âm răng môi /f/' },
  'f': { isolatedPrompt: 'fuh', rate: 0.9, description: 'Âm răng môi /f/' },

  'p-v': { isolatedPrompt: 'vuh', rate: 0.9, description: 'Âm răng môi /v/' },
  '/v/': { isolatedPrompt: 'vuh', rate: 0.9, description: 'Âm răng môi /v/' },
  'v': { isolatedPrompt: 'vuh', rate: 0.9, description: 'Âm răng môi /v/' },

  'p-theta': { isolatedPrompt: 'thhh', rate: 0.85, description: 'Âm th thè lưỡi /θ/' },
  'p-th-voiceless': { isolatedPrompt: 'thhh', rate: 0.85, description: 'Âm th thè lưỡi /θ/' },
  '/θ/': { isolatedPrompt: 'thhh', rate: 0.85, description: 'Âm th thè lưỡi /θ/' },
  'θ': { isolatedPrompt: 'thhh', rate: 0.85, description: 'Âm th thè lưỡi /θ/' },

  'p-eth': { isolatedPrompt: 'the', rate: 0.9, description: 'Âm th rung /ð/' },
  'p-th-voiced': { isolatedPrompt: 'the', rate: 0.9, description: 'Âm th rung /ð/' },
  '/ð/': { isolatedPrompt: 'the', rate: 0.9, description: 'Âm th rung /ð/' },
  'ð': { isolatedPrompt: 'the', rate: 0.9, description: 'Âm th rung /ð/' },

  'p-s': { isolatedPrompt: 'sss', rate: 0.85, description: 'Âm xì hơi /s/' },
  '/s/': { isolatedPrompt: 'sss', rate: 0.85, description: 'Âm xì hơi /s/' },
  's': { isolatedPrompt: 'sss', rate: 0.85, description: 'Âm xì hơi /s/' },

  'p-z': { isolatedPrompt: 'zzz', rate: 0.85, description: 'Âm rung /z/' },
  '/z/': { isolatedPrompt: 'zzz', rate: 0.85, description: 'Âm rung /z/' },
  'z': { isolatedPrompt: 'zzz', rate: 0.85, description: 'Âm rung /z/' },

  'p-esh': { isolatedPrompt: 'shhh', rate: 0.85, description: 'Âm suýt tròn môi /ʃ/' },
  'p-sh': { isolatedPrompt: 'shhh', rate: 0.85, description: 'Âm suýt tròn môi /ʃ/' },
  '/ʃ/': { isolatedPrompt: 'shhh', rate: 0.85, description: 'Âm suýt tròn môi /ʃ/' },
  'ʃ': { isolatedPrompt: 'shhh', rate: 0.85, description: 'Âm suýt tròn môi /ʃ/' },

  'p-ezh': { isolatedPrompt: 'zhe', rate: 0.85, description: 'Âm rung /ʒ/' },
  'p-zh': { isolatedPrompt: 'zhe', rate: 0.85, description: 'Âm rung /ʒ/' },
  '/ʒ/': { isolatedPrompt: 'zhe', rate: 0.85, description: 'Âm rung /ʒ/' },
  'ʒ': { isolatedPrompt: 'zhe', rate: 0.85, description: 'Âm rung /ʒ/' },

  'p-h': { isolatedPrompt: 'huh', rate: 0.9, description: 'Âm thanh hầu /h/' },
  '/h/': { isolatedPrompt: 'huh', rate: 0.9, description: 'Âm thanh hầu /h/' },
  'h': { isolatedPrompt: 'huh', rate: 0.9, description: 'Âm thanh hầu /h/' },

  // Affricates
  'p-tch': { isolatedPrompt: 'chuh', rate: 1.0, description: 'Âm bật tắc xát /tʃ/' },
  'p-ch': { isolatedPrompt: 'chuh', rate: 1.0, description: 'Âm bật tắc xát /tʃ/' },
  '/tʃ/': { isolatedPrompt: 'chuh', rate: 1.0, description: 'Âm bật tắc xát /tʃ/' },
  'tʃ': { isolatedPrompt: 'chuh', rate: 1.0, description: 'Âm bật tắc xát /tʃ/' },

  'p-dzh': { isolatedPrompt: 'juh', rate: 1.0, description: 'Âm tắc xát rung /dʒ/' },
  '/dʒ/': { isolatedPrompt: 'juh', rate: 1.0, description: 'Âm tắc xát rung /dʒ/' },
  'dʒ': { isolatedPrompt: 'juh', rate: 1.0, description: 'Âm tắc xát rung /dʒ/' },

  // Nasals
  'p-m': { isolatedPrompt: 'mmm', rate: 0.85, description: 'Âm mũi môi /m/' },
  '/m/': { isolatedPrompt: 'mmm', rate: 0.85, description: 'Âm mũi môi /m/' },
  'm': { isolatedPrompt: 'mmm', rate: 0.85, description: 'Âm mũi môi /m/' },

  'p-n': { isolatedPrompt: 'nnn', rate: 0.85, description: 'Âm mũi răng /n/' },
  '/n/': { isolatedPrompt: 'nnn', rate: 0.85, description: 'Âm mũi răng /n/' },
  'n': { isolatedPrompt: 'nnn', rate: 0.85, description: 'Âm mũi răng /n/' },

  'p-eng': { isolatedPrompt: 'ung', rate: 0.85, description: 'Âm mũi ngạc /ŋ/' },
  'p-ng': { isolatedPrompt: 'ung', rate: 0.85, description: 'Âm mũi ngạc /ŋ/' },
  '/ŋ/': { isolatedPrompt: 'ung', rate: 0.85, description: 'Âm mũi ngạc /ŋ/' },
  'ŋ': { isolatedPrompt: 'ung', rate: 0.85, description: 'Âm mũi ngạc /ŋ/' },

  // Approximants
  'p-l': { isolatedPrompt: 'luh', rate: 0.9, description: 'Âm cạnh lưỡi /l/' },
  '/l/': { isolatedPrompt: 'luh', rate: 0.9, description: 'Âm cạnh lưỡi /l/' },
  'l': { isolatedPrompt: 'luh', rate: 0.9, description: 'Âm cạnh lưỡi /l/' },

  'p-r': { isolatedPrompt: 'ruh', rate: 0.9, description: 'Âm tiếp cận /r/' },
  '/r/': { isolatedPrompt: 'ruh', rate: 0.9, description: 'Âm tiếp cận /r/' },
  'r': { isolatedPrompt: 'ruh', rate: 0.9, description: 'Âm tiếp cận /r/' },

  'p-w': { isolatedPrompt: 'wuh', rate: 0.9, description: 'Âm bán nguyên âm /w/' },
  '/w/': { isolatedPrompt: 'wuh', rate: 0.9, description: 'Âm bán nguyên âm /w/' },
  'w': { isolatedPrompt: 'wuh', rate: 0.9, description: 'Âm bán nguyên âm /w/' },

  'p-j': { isolatedPrompt: 'yuh', rate: 0.9, description: 'Âm bán nguyên âm /j/' },
  '/j/': { isolatedPrompt: 'yuh', rate: 0.9, description: 'Âm bán nguyên âm /j/' },
  'j': { isolatedPrompt: 'yuh', rate: 0.9, description: 'Âm bán nguyên âm /j/' },
};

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

  // Play isolated phoneme sound (Âm vị cô lập / Isolated Sound)
  public playPhonemeSound(
    symbolOrId: string,
    accent: AccentType = 'UK',
    speed: number = 1.0,
    onStart?: () => void,
    onEnd?: () => void
  ): void {
    const mapEntry = PHONEME_AUDIO_MAP[symbolOrId] || PHONEME_AUDIO_MAP[symbolOrId.replace(/[\/\[\]]/g, '')];
    const prompt = mapEntry ? mapEntry.isolatedPrompt : symbolOrId.replace(/[\/\[\]ː:]/g, '');
    const rate = mapEntry?.rate ? mapEntry.rate * speed : 0.85 * speed;

    this.speak(prompt, accent, rate, onStart, onEnd);
  }

  // Play sequence: Isolated Phoneme Sound followed by Sample Word
  public playPhonemeSequence(
    symbolOrId: string,
    sampleWord: string,
    accent: AccentType = 'UK',
    onEnd?: () => void
  ): void {
    this.playPhonemeSound(symbolOrId, accent, 0.85, undefined, () => {
      setTimeout(() => {
        this.speak(sampleWord, accent, 0.9, undefined, onEnd);
      }, 350);
    });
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

  public playRecordedAudio(blob: Blob, onEnded?: () => void): HTMLAudioElement {
    const url = URL.createObjectURL(blob);
    const audio = new Audio(url);
    audio.onended = () => {
      URL.revokeObjectURL(url);
      if (onEnded) onEnded();
    };
    audio.onerror = (e) => {
      console.warn('Playback error:', e);
      URL.revokeObjectURL(url);
      if (onEnded) onEnded();
    };
    audio.play().catch((e) => console.warn('Play recorded audio failed:', e));
    return audio;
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
