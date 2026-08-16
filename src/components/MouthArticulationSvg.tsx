import React from 'react';
import { PhonemeData } from '../types';

interface MouthArticulationSvgProps {
  phoneme: PhonemeData;
  className?: string;
}

export const MouthArticulationSvg: React.FC<MouthArticulationSvgProps> = ({ phoneme, className = '' }) => {
  // Determine tongue position coordinates on sagittal vocal tract section
  const isVowel = phoneme.category === 'monophthong' || phoneme.category === 'diphthong';

  let tongueX = 140; // 100 (front) to 180 (back)
  let tongueY = 160; // 130 (high/close) to 190 (low/open)

  if (phoneme.tongueHeight === 'high') tongueY = 135;
  else if (phoneme.tongueHeight === 'mid') tongueY = 160;
  else if (phoneme.tongueHeight === 'low') tongueY = 185;

  if (phoneme.tongueBackness === 'front') tongueX = 115;
  else if (phoneme.tongueBackness === 'central') tongueX = 145;
  else if (phoneme.tongueBackness === 'back') tongueX = 175;

  // For consonants, map place of articulation
  let focusPlaceX = 120;
  let focusPlaceY = 130;
  let placeLabel = '';

  if (phoneme.place === 'bilabial') {
    focusPlaceX = 65;
    focusPlaceY = 150;
    placeLabel = 'Hai môi (Lips)';
  } else if (phoneme.place === 'labiodental') {
    focusPlaceX = 75;
    focusPlaceY = 148;
    placeLabel = 'Răng trên - Môi dưới';
  } else if (phoneme.place === 'dental') {
    focusPlaceX = 85;
    focusPlaceY = 140;
    placeLabel = 'Răng & Đầu lưỡi';
  } else if (phoneme.place === 'alveolar') {
    focusPlaceX = 105;
    focusPlaceY = 125;
    placeLabel = 'Nướu răng trên';
  } else if (phoneme.place === 'postalveolar') {
    focusPlaceX = 125;
    focusPlaceY = 122;
    placeLabel = 'Sau nướu răng';
  } else if (phoneme.place === 'palatal') {
    focusPlaceX = 145;
    focusPlaceY = 120;
    placeLabel = 'Ngạc cứng (Hard Palate)';
  } else if (phoneme.place === 'velar') {
    focusPlaceX = 180;
    focusPlaceY = 128;
    placeLabel = 'Ngạc mềm (Velum)';
  } else if (phoneme.place === 'glottal') {
    focusPlaceX = 195;
    focusPlaceY = 220;
    placeLabel = 'Thanh hầu (Glottis)';
  }

  const isVoiced = phoneme.voicing === 'voiced';

  return (
    <div id="mouth-articulation-diagram" className={`bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-800 flex flex-col items-center shadow-2xs ${className}`}>
      <div className="w-full flex items-center justify-between mb-2">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
          Mô hình phát âm (Sagittal Vocal Tract)
        </span>
        <div className="flex items-center gap-2 text-xs">
          <span className={`inline-flex items-center px-2 py-0.5 rounded-full font-bold border ${isVoiced ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
            {isVoiced ? '● Voiced (Rung thanh quản)' : '○ Voiceless (Không rung)'}
          </span>
        </div>
      </div>

      <div className="relative w-full max-w-[280px] aspect-square">
        <svg viewBox="0 0 260 260" className="w-full h-full">
          {/* Head & Neck Profile Outline */}
          <path
            d="M 50,70 C 60,30 130,20 180,30 C 230,45 245,100 240,170 C 235,210 230,250 230,250 L 195,250 C 190,225 188,205 185,190"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="2"
            strokeDasharray="4 3"
          />

          {/* Hard & Soft Palate (Vòm họng trên) */}
          <path
            d="M 85,130 Q 110,120 145,120 Q 175,120 190,135 Q 195,150 192,165"
            fill="none"
            stroke="#64748b"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Upper Teeth & Lip */}
          <path
            d="M 55,135 Q 70,133 82,132 L 83,142"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 45,115 Q 65,116 72,130"
            fill="none"
            stroke="#f43f5e"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Lower Lip & Teeth & Jaw */}
          <path
            d="M 45,170 Q 65,168 76,155 L 77,147"
            fill="none"
            stroke="#94a3b8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M 40,185 Q 65,185 70,165"
            fill="none"
            stroke="#f43f5e"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Pharynx / Throat Back Wall */}
          <path
            d="M 195,165 Q 195,200 195,245"
            fill="none"
            stroke="#64748b"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Vocal Cords Area (Thanh quản) */}
          <g transform="translate(185, 220)">
            <ellipse
              cx="10"
              cy="10"
              rx="9"
              ry="6"
              fill={isVoiced ? '#10b981' : '#f59e0b'}
              fillOpacity="0.2"
              stroke={isVoiced ? '#059669' : '#d97706'}
              strokeWidth="2"
            />
            {isVoiced && (
              <g stroke="#059669" strokeWidth="1.5" fill="none">
                <path d="M 6,5 Q 10,2 14,5" />
                <path d="M 5,10 Q 10,7 15,10" />
                <path d="M 6,15 Q 10,12 14,15" />
              </g>
            )}
          </g>

          {/* Tongue Contour (Lưỡi thay đổi linh hoạt theo âm) */}
          {isVowel ? (
            <path
              d={`M 78,160 Q 95,${tongueY - 10} ${tongueX},${tongueY} Q ${tongueX + 30},${tongueY + 20} 185,210`}
              fill="rgba(244, 63, 94, 0.15)"
              stroke="#e11d48"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ) : (
            <path
              d={`M 78,160 Q ${focusPlaceX - 10},${focusPlaceY + 10} ${focusPlaceX},${focusPlaceY} Q ${focusPlaceX + 35},${focusPlaceY + 30} 185,210`}
              fill="rgba(244, 63, 94, 0.15)"
              stroke="#e11d48"
              strokeWidth="4"
              strokeLinecap="round"
            />
          )}

          {/* Point of Articulation indicator */}
          {!isVowel && phoneme.place && (
            <g transform={`translate(${focusPlaceX}, ${focusPlaceY})`}>
              <circle r="7" fill="#2563eb" fillOpacity="0.3" className="animate-ping" />
              <circle r="5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          )}

          {/* Vowel Target Circle */}
          {isVowel && (
            <g transform={`translate(${tongueX}, ${tongueY})`}>
              <circle r="6" fill="#e11d48" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          )}

          {/* Airflow Arrow */}
          <path
            d="M 180,225 Q 155,180 120,150 Q 80,145 45,145"
            fill="none"
            stroke="#2563eb"
            strokeWidth="2"
            strokeDasharray="4 3"
            markerEnd="url(#arrowhead)"
          />

          <defs>
            <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <polygon points="0 0, 6 3, 0 6" fill="#2563eb" />
            </marker>
          </defs>
        </svg>
      </div>

      {/* Anatomical descriptions */}
      <div className="w-full mt-3 grid grid-cols-2 gap-2 text-xs">
        <div className="bg-white rounded-lg p-2.5 border border-slate-200 shadow-2xs">
          <span className="text-slate-500 block mb-0.5 font-medium">Vị trí môi & hàm:</span>
          <span className="text-blue-700 font-bold">{(phoneme.mouthDescription || '').slice(0, 45)}...</span>
        </div>
        <div className="bg-white rounded-lg p-2.5 border border-slate-200 shadow-2xs">
          <span className="text-slate-500 block mb-0.5 font-medium">{isVowel ? 'Vị trí lưỡi:' : 'Điểm phát âm:'}</span>
          <span className="text-emerald-700 font-bold">
            {isVowel
              ? `Lưỡi ${phoneme.tongueHeight || 'mid'} / ${phoneme.tongueBackness || 'central'}`
              : placeLabel || phoneme.place || 'Khoang miệng'}
          </span>
        </div>
      </div>
    </div>
  );
};
