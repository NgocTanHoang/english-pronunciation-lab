import React, { useRef, useEffect, useState } from 'react';
import { Play, RotateCcw, Volume2 } from 'lucide-react';
import { audioService } from '../services/audioService';
import { AccentType } from '../types';

interface AudioWaveformVisualizerProps {
  referenceText: string;
  userAudioBlob: Blob | null;
  accent?: AccentType;
  playbackSpeed?: number;
  onClearRecording?: () => void;
}

export const AudioWaveformVisualizer: React.FC<AudioWaveformVisualizerProps> = ({
  referenceText,
  userAudioBlob,
  accent = 'UK',
  playbackSpeed = 1.0,
  onClearRecording,
}) => {
  const [isPlayingNative, setIsPlayingNative] = useState(false);
  const [isPlayingUser, setIsPlayingUser] = useState(false);
  const [userAudioUrl, setUserAudioUrl] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (userAudioBlob) {
      const url = URL.createObjectURL(userAudioBlob);
      setUserAudioUrl(url);
      return () => {
        URL.revokeObjectURL(url);
      };
    } else {
      setUserAudioUrl(null);
    }
  }, [userAudioBlob]);

  // Play Native Reference Audio
  const handlePlayNative = () => {
    setIsPlayingNative(true);
    audioService.speak(referenceText, accent as AccentType, playbackSpeed, undefined, () => {
      setIsPlayingNative(false);
    });
  };

  // Play User Recorded Audio
  const handlePlayUser = () => {
    if (!audioRef.current || !userAudioUrl) return;
    setIsPlayingUser(true);
    audioRef.current.playbackRate = playbackSpeed;
    audioRef.current.currentTime = 0;
    audioRef.current.play().catch((e) => console.warn('Play user audio failed', e));
  };

  return (
    <div id="audio-waveform-visualizer" className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 shadow-2xs">
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-xs font-bold text-blue-700 uppercase tracking-wider">
          So sánh phát âm (Acoustic Comparison)
        </h4>
        <span className="text-[11px] text-slate-500 font-mono font-medium">Tốc độ: {playbackSpeed}x</span>
      </div>

      <div className="space-y-3">
        {/* Native Audio Reference Track */}
        <div className="bg-white rounded-lg p-3 border border-slate-200 flex items-center justify-between gap-3 shadow-2xs">
          <div className="flex items-center gap-3">
            <button
              id="btn-play-native-ref"
              onClick={handlePlayNative}
              disabled={isPlayingNative}
              className={`w-9 h-9 rounded-full flex items-center justify-center transition shadow-xs ${
                isPlayingNative ? 'bg-blue-600 text-white animate-pulse' : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95'
              }`}
            >
              {isPlayingNative ? <Volume2 className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current translate-x-0.5" />}
            </button>
            <div>
              <span className="text-xs font-bold text-slate-800 block">
                Mẫu chuẩn bản xứ ({accent === 'UK' ? 'Anh - Anh 🇬🇧' : 'Anh - Mỹ 🇺🇸'})
              </span>
              <span className="text-xs text-blue-700 font-semibold">"{referenceText}"</span>
            </div>
          </div>

          {/* Simulated Waveform bars */}
          <div className="flex items-center gap-1 h-6">
            {[40, 70, 95, 60, 85, 100, 75, 45, 90, 60, 30].map((h, i) => (
              <div
                key={i}
                className={`w-1 rounded-full transition-all duration-200 ${
                  isPlayingNative ? 'bg-blue-600 animate-pulse' : 'bg-slate-300'
                }`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* User Recording Track */}
        <div className="bg-white rounded-lg p-3 border border-slate-200 flex items-center justify-between gap-3 shadow-2xs">
          {userAudioUrl ? (
            <>
              <div className="flex items-center gap-3">
                <button
                  id="btn-play-user-recorded"
                  onClick={handlePlayUser}
                  disabled={isPlayingUser}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition shadow-xs ${
                    isPlayingUser ? 'bg-emerald-600 text-white animate-pulse' : 'bg-emerald-600 hover:bg-emerald-700 text-white active:scale-95'
                  }`}
                >
                  {isPlayingUser ? <Volume2 className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current translate-x-0.5" />}
                </button>
                <div>
                  <span className="text-xs font-bold text-slate-800 block">Giọng thu âm của bạn</span>
                  <span className="text-[11px] text-emerald-700 font-semibold">Đã sẵn sàng để nghe lại</span>
                </div>
              </div>

              {/* User Waveform visualizer */}
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 h-6">
                  {[30, 50, 80, 100, 85, 60, 90, 70, 40, 20].map((h, i) => (
                    <div
                      key={i}
                      className={`w-1 rounded-full transition-all duration-200 ${
                        isPlayingUser ? 'bg-emerald-600 animate-pulse' : 'bg-emerald-200'
                      }`}
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>

                {onClearRecording && (
                  <button
                    id="btn-clear-recording"
                    onClick={onClearRecording}
                    title="Thu âm lại"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <audio
                ref={audioRef}
                src={userAudioUrl}
                onEnded={() => setIsPlayingUser(false)}
                onError={() => setIsPlayingUser(false)}
                className="hidden"
              />
            </>
          ) : (
            <div className="w-full py-2 text-center text-xs text-slate-500 flex items-center justify-center gap-2 font-medium">
              <span>Chưa có bản thu âm. Hãy nhấn nút micro bên dưới để ghi âm giọng của bạn.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
