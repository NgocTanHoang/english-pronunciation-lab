import React, { useState } from 'react';
import { Volume2, RotateCcw, Check, Sparkles, Brain, Award, Layers } from 'lucide-react';
import { SRSItem, AccentType } from '../types';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';

interface SpacedRepetitionViewProps {
  accent: AccentType;
}

export const SpacedRepetitionView: React.FC<SpacedRepetitionViewProps> = ({ accent }) => {
  const [progress, setProgress] = useState(() => storageService.getProgress());
  const [deck, setDeck] = useState<SRSItem[]>(() => progress.srsDeck || []);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const activeCard = deck[currentIndex];

  const handleRate = (quality: 0 | 2 | 4 | 5) => {
    if (!activeCard) return;
    const updatedDeck = storageService.reviewSRSItem(activeCard.id, quality);
    setDeck([...updatedDeck]);
    setIsFlipped(false);
    setProgress(storageService.getProgress());

    if (currentIndex < deck.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePlayAudio = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeCard) return;
    audioService.speak(activeCard.sampleAudioText, accent);
  };

  const masteredCount = deck.filter((i) => i.stage === 'mastered').length;
  const learningCount = deck.filter((i) => i.stage === 'learning').length;

  return (
    <div id="spaced-repetition-view" className="space-y-6 max-w-2xl mx-auto">
      {/* Header & SRS Stats */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">Ôn tập Lặp lại Ngắt quãng (SRS Review)</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
              Spaced Repetition
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Thuật toán SuperMemo SM-2 tự động nhắc nhở những âm vị bạn hay phát âm sai đúng thời điểm vàng để ghi nhớ vĩnh viễn.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="text-right">
            <span className="text-slate-500 block text-[10px] font-medium">Đang luyện</span>
            <span className="text-amber-600 font-bold text-sm">{learningCount} thẻ</span>
          </div>
          <div className="text-right">
            <span className="text-slate-500 block text-[10px] font-medium">Đã làm chủ</span>
            <span className="text-emerald-600 font-bold text-sm">{masteredCount} thẻ</span>
          </div>
        </div>
      </div>

      {activeCard ? (
        <div className="space-y-6">
          {/* Progress bar */}
          <div className="flex items-center justify-between text-xs text-slate-500 font-mono font-medium">
            <span>Thẻ {currentIndex + 1} / {deck.length}</span>
            <span className="capitalize px-2.5 py-0.5 rounded bg-slate-100 text-blue-700 border border-slate-200">
              Giai đoạn: {activeCard.stage} (Lặp lại: {activeCard.repetitions} lần)
            </span>
          </div>

          {/* Flip Flashcard */}
          <div
            id="srs-card"
            onClick={() => setIsFlipped(!isFlipped)}
            className="bg-white border border-gray-200 hover:border-blue-400 rounded-3xl p-8 sm:p-10 min-h-[300px] flex flex-col justify-between items-center text-center cursor-pointer transition shadow-md hover:shadow-lg relative select-none"
          >
            <div className="w-full flex items-center justify-between text-xs text-slate-400">
              <span className="uppercase tracking-wider font-bold text-blue-600">{activeCard.type}</span>
              <span className="text-[11px] text-slate-400 font-medium">Nhấn để lật thẻ ⟳</span>
            </div>

            {/* Card Content Front / Back */}
            <div className="py-6 space-y-3">
              <div className="text-4xl sm:text-5xl font-serif font-bold text-blue-600">
                {activeCard.ipa}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{activeCard.title}</h3>
              <p className="text-xs text-slate-500 font-medium">{activeCard.subtitle}</p>

              {/* Back side details */}
              {isFlipped && (
                <div className="pt-4 border-t border-gray-200 space-y-2 animate-in fade-in duration-150">
                  <p className="text-sm font-bold text-emerald-700">{activeCard.meaningVn}</p>
                  <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed font-medium">
                    <strong className="text-slate-900">Mẹo nhớ:</strong> {activeCard.notes}
                  </p>
                </div>
              )}
            </div>

            {/* Audio Buttons */}
            <div className="w-full flex flex-wrap items-center justify-center gap-2">
              <button
                id="btn-play-srs-phoneme"
                onClick={(e) => {
                  e.stopPropagation();
                  audioService.playPhonemeSound(activeCard.ipa, accent);
                }}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-bold transition shadow-xs"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Nghe âm vị: <strong className="font-serif text-sm">{activeCard.ipa}</strong></span>
              </button>

              <button
                id="btn-play-srs-word"
                onClick={handlePlayAudio}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-800 text-xs font-semibold transition border border-slate-200"
              >
                <span>🗣️ Từ mẫu: "{activeCard.sampleAudioText}"</span>
              </button>
            </div>
          </div>

          {/* SM-2 Quality Rating Buttons (Shown after card flip) */}
          {isFlipped ? (
            <div className="space-y-2 animate-in fade-in duration-150">
              <span className="text-xs text-center block text-slate-600 font-semibold">
                Bạn nhớ âm này tốt như thế nào? (Chọn mức độ để tính thời gian ôn tập tiếp theo)
              </span>
              <div className="grid grid-cols-4 gap-2">
                <button
                  id="btn-srs-again"
                  onClick={() => handleRate(0)}
                  className="p-3 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-xs font-bold transition flex flex-col items-center shadow-2xs"
                >
                  <span>Chưa nhớ</span>
                  <span className="text-[10px] font-medium text-rose-600 font-mono mt-0.5">Ôn lại sớm</span>
                </button>

                <button
                  id="btn-srs-hard"
                  onClick={() => handleRate(2)}
                  className="p-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold transition flex flex-col items-center shadow-2xs"
                >
                  <span>Khó</span>
                  <span className="text-[10px] font-medium text-amber-600 font-mono mt-0.5">1 ngày</span>
                </button>

                <button
                  id="btn-srs-good"
                  onClick={() => handleRate(4)}
                  className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-bold transition flex flex-col items-center shadow-2xs"
                >
                  <span>Tốt</span>
                  <span className="text-[10px] font-medium text-emerald-600 font-mono mt-0.5">
                    {Math.max(2, activeCard.intervalDays * 2)} ngày
                  </span>
                </button>

                <button
                  id="btn-srs-easy"
                  onClick={() => handleRate(5)}
                  className="p-3 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-bold transition flex flex-col items-center shadow-2xs"
                >
                  <span>Dễ</span>
                  <span className="text-[10px] font-medium text-blue-600 font-mono mt-0.5">
                    {Math.max(4, activeCard.intervalDays * 3)} ngày
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center text-xs text-slate-500 font-medium">
              Nhấn vào thẻ để xem giải thích và chấm điểm độ ghi nhớ.
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center space-y-3 shadow-2xs">
          <Layers className="w-12 h-12 mx-auto text-slate-400" />
          <h3 className="text-lg font-bold text-slate-900">Deck ôn tập hiện tại đang trống</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Hãy làm bài tập hoặc tra cứu bảng IPA để hệ thống tự động lưu các âm bạn hay sai vào hàng đợi ôn tập.
          </p>
        </div>
      )}
    </div>
  );
};
