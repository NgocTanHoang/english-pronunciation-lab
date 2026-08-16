import React, { useState } from 'react';
import { Volume2, Play } from 'lucide-react';
import { audioService } from '../services/audioService';
import { AccentType } from '../types';

interface PitchContourSvgProps {
  pattern: 'falling' | 'rising' | 'fall-rise';
  sentence: string;
  ipa?: string;
  context?: string;
  pitchPoints?: number[];
  accent?: AccentType;
}

export const PitchContourSvg: React.FC<PitchContourSvgProps> = ({
  pattern,
  sentence,
  ipa,
  context,
  accent = 'UK',
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayAudio = () => {
    setIsPlaying(true);
    // Play pitch synth sweep
    audioService.playIntonationPitchSweep(pattern, 1400);
    // Also speak the sentence
    audioService.speak(sentence, accent as AccentType, 0.9, undefined, () => setIsPlaying(false));
  };

  // Generate SVG curve based on pattern
  let pathD = 'M 20,40 Q 120,30 200,45 Q 260,60 300,90'; // Falling default
  let strokeColor = '#2563eb';
  let badgeColor = 'bg-blue-50 text-blue-700 border-blue-200';
  let label = 'Ngữ điệu đi xuống (Falling ↘)';

  if (pattern === 'rising') {
    pathD = 'M 20,80 Q 100,75 190,70 Q 250,55 300,20';
    strokeColor = '#059669';
    badgeColor = 'bg-emerald-50 text-emerald-700 border-emerald-200';
    label = 'Ngữ điệu đi lên (Rising ↗)';
  } else if (pattern === 'fall-rise') {
    pathD = 'M 20,50 Q 100,30 180,85 Q 240,90 300,40';
    strokeColor = '#d97706';
    badgeColor = 'bg-amber-50 text-amber-700 border-amber-200';
    label = 'Ngữ điệu Xuống rồi Lên (Fall-Rise ↘↗)';
  }

  // Tokenize sentence to place words under the pitch curve
  const words = sentence.split(' ');

  return (
    <div id={`pitch-contour-${pattern}`} className="bg-white border border-gray-200 rounded-xl p-4 shadow-2xs">
      <div className="flex items-center justify-between mb-3">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${badgeColor}`}>
          {label}
        </span>
        <button
          id={`play-contour-${sentence.replace(/\s+/g, '-').slice(0, 15)}`}
          onClick={handlePlayAudio}
          disabled={isPlaying}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold transition shadow-xs"
        >
          {isPlaying ? <Volume2 className="w-3.5 h-3.5 animate-pulse" /> : <Play className="w-3.5 h-3.5 fill-current" />}
          <span>{isPlaying ? 'Đang phát...' : 'Nghe ngữ điệu'}</span>
        </button>
      </div>

      <div className="mb-2">
        <p className="text-base font-bold text-slate-900">{sentence}</p>
        {ipa && <p className="text-xs font-mono text-blue-700 font-semibold">{ipa}</p>}
        {context && <p className="text-xs text-slate-500 mt-1 italic">{context}</p>}
      </div>

      {/* SVG Pitch Canvas */}
      <div className="relative w-full h-28 bg-slate-50 rounded-lg p-2 border border-slate-200 flex flex-col justify-between overflow-hidden">
        {/* Pitch grid guidelines */}
        <div className="absolute inset-0 flex flex-col justify-between p-3 opacity-40 pointer-events-none">
          <div className="border-b border-dashed border-slate-300 text-[9px] text-slate-500 font-medium">High Pitch (300 Hz)</div>
          <div className="border-b border-dashed border-slate-300 text-[9px] text-slate-500 font-medium">Mid Pitch (200 Hz)</div>
          <div className="text-[9px] text-slate-500 font-medium">Low Pitch (120 Hz)</div>
        </div>

        {/* Pitch Curve */}
        <svg viewBox="0 0 320 110" className="w-full h-full relative z-10">
          <path
            d={pathD}
            fill="none"
            stroke={strokeColor}
            strokeWidth="4"
            strokeLinecap="round"
            className="transition-all duration-300"
          />

          {/* Start and End nodes */}
          <circle cx="20" cy={pattern === 'rising' ? 80 : 40} r="4.5" fill={strokeColor} />
          <circle cx="300" cy={pattern === 'falling' ? 90 : pattern === 'rising' ? 20 : 40} r="5" fill="#ffffff" stroke={strokeColor} strokeWidth="2.5" />
        </svg>

        {/* Word alignment below curve */}
        <div className="relative z-10 flex justify-between px-2 text-[11px] font-semibold text-slate-600">
          {words.map((w, idx) => (
            <span key={idx} className={idx === words.length - 1 ? 'text-blue-600 font-bold underline' : ''}>
              {w}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
