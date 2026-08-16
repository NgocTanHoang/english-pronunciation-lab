import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle2, XCircle, Sparkles, RefreshCw, Trophy, ArrowRight } from 'lucide-react';
import { AccentType, MinimalPair } from '../types';
import { MINIMAL_PAIRS_DATA } from '../data/minimalPairs';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';

interface ListeningDiscriminationGameProps {
  accent: AccentType;
}

export const ListeningDiscriminationGame: React.FC<ListeningDiscriminationGameProps> = ({ accent }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [targetChoice, setTargetChoice] = useState<'A' | 'B'>('A');
  const [selectedChoice, setSelectedChoice] = useState<'A' | 'B' | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffledPairs, setShuffledPairs] = useState<MinimalPair[]>(MINIMAL_PAIRS_DATA);

  // Initialize randomized game session
  useEffect(() => {
    const shuffled = [...MINIMAL_PAIRS_DATA].sort(() => Math.random() - 0.5);
    setShuffledPairs(shuffled);
    setCurrentIndex(0);
    loadQuestion(shuffled[0]);
  }, []);

  const loadQuestion = (pair: MinimalPair) => {
    setSelectedChoice(null);
    const pick: 'A' | 'B' = Math.random() > 0.5 ? 'A' : 'B';
    setTargetChoice(pick);

    // Auto-play audio on question load
    setTimeout(() => {
      playTargetAudio(pair, pick);
    }, 300);
  };

  const currentPair = shuffledPairs[currentIndex] || MINIMAL_PAIRS_DATA[0];

  const playTargetAudio = (pair = currentPair, pick = targetChoice) => {
    setIsPlaying(true);
    const word = pick === 'A' ? pair.wordA : pair.wordB;
    audioService.speak(word, accent, 1.0, undefined, () => setIsPlaying(false));
  };

  const handleSelectAnswer = (choice: 'A' | 'B') => {
    if (selectedChoice !== null) return; // already answered
    setSelectedChoice(choice);
    setTotalAnswered((prev) => prev + 1);

    const isCorrect = choice === targetChoice;
    if (isCorrect) {
      setScore((prev) => prev + 10);
      setStreak((prev) => prev + 1);
    } else {
      setStreak(0);
    }

    // Log to personal error profile
    const contrastLabel = `${currentPair.soundA} vs ${currentPair.soundB}`;
    storageService.logErrorRecord(contrastLabel, 'minimal-pairs', isCorrect);
  };

  const handleNext = () => {
    const nextIdx = (currentIndex + 1) % shuffledPairs.length;
    setCurrentIndex(nextIdx);
    loadQuestion(shuffledPairs[nextIdx]);
  };

  const isAnswered = selectedChoice !== null;
  const isCorrect = selectedChoice === targetChoice;

  return (
    <div id="listening-discrimination-game" className="space-y-6 max-w-3xl mx-auto">
      {/* Header Stats */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-2xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">Luyện phân biệt âm tai nghe (Ear Training)</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
              Minimal Pairs
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Nghe kỹ âm thanh và chọn chính xác từ bạn vừa nghe được.
          </p>
        </div>

        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="text-right">
            <span className="text-slate-500 block text-[10px] font-medium">Điểm số</span>
            <span className="text-base font-bold text-blue-700">{score} XP</span>
          </div>
          <div className="text-right">
            <span className="text-slate-500 block text-[10px] font-medium">Chuỗi đúng</span>
            <span className="text-base font-bold text-amber-600">🔥 {streak}</span>
          </div>
        </div>
      </div>

      {/* Main Game Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 shadow-2xs space-y-6 text-center">
        <div className="flex items-center justify-between text-xs text-slate-500 font-mono font-medium">
          <span>Câu {currentIndex + 1} / {shuffledPairs.length}</span>
          <span className="px-2.5 py-1 rounded bg-slate-100 text-blue-700 font-bold border border-slate-200">
            Cặp đối lập: {currentPair.soundA} vs {currentPair.soundB}
          </span>
        </div>

        {/* Audio Replay Hero Button */}
        <div className="py-6 flex flex-col items-center justify-center">
          <button
            id="btn-play-game-audio"
            onClick={() => playTargetAudio()}
            disabled={isPlaying}
            className={`w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-200 shadow-md ${
              isPlaying
                ? 'bg-blue-600 text-white scale-105 shadow-blue-600/30 ring-8 ring-blue-500/20'
                : 'bg-blue-600 hover:bg-blue-700 text-white active:scale-95 shadow-blue-600/25'
            }`}
          >
            <Volume2 className={`w-10 h-10 ${isPlaying ? 'animate-bounce' : ''}`} />
            <span className="text-[11px] font-bold mt-1">Nghe lại</span>
          </button>
          <span className="text-xs text-slate-500 mt-3 font-medium">Nhấn nút loa để nghe lại âm thanh</span>
        </div>

        {/* Options (Word A vs Word B) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Choice A */}
          <button
            id="btn-choice-a"
            onClick={() => handleSelectAnswer('A')}
            disabled={isAnswered}
            className={`p-5 rounded-2xl border transition text-left flex flex-col justify-between ${
              !isAnswered
                ? 'bg-slate-50 hover:bg-blue-50/50 border-slate-200 hover:border-blue-300 cursor-pointer shadow-2xs'
                : targetChoice === 'A'
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/30'
                : selectedChoice === 'A'
                ? 'bg-rose-50 border-rose-500 text-rose-950'
                : 'bg-slate-50/70 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-blue-700">A</span>
              {isAnswered && targetChoice === 'A' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              {isAnswered && selectedChoice === 'A' && targetChoice !== 'A' && <XCircle className="w-5 h-5 text-rose-600" />}
            </div>
            <div className="text-2xl font-bold font-serif text-slate-900">{currentPair.wordA}</div>
            <div className="text-xs font-mono text-slate-500 mt-1 font-medium">
              {accent === 'UK' ? currentPair.ipaA_UK : currentPair.ipaA_US}
            </div>
            <div className="text-xs text-slate-500 mt-0.5 italic font-medium">{currentPair.meaningA}</div>
          </button>

          {/* Choice B */}
          <button
            id="btn-choice-b"
            onClick={() => handleSelectAnswer('B')}
            disabled={isAnswered}
            className={`p-5 rounded-2xl border transition text-left flex flex-col justify-between ${
              !isAnswered
                ? 'bg-slate-50 hover:bg-blue-50/50 border-slate-200 hover:border-blue-300 cursor-pointer shadow-2xs'
                : targetChoice === 'B'
                ? 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-2 ring-emerald-500/30'
                : selectedChoice === 'B'
                ? 'bg-rose-50 border-rose-500 text-rose-950'
                : 'bg-slate-50/70 border-slate-200 opacity-60'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono font-bold text-blue-700">B</span>
              {isAnswered && targetChoice === 'B' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
              {isAnswered && selectedChoice === 'B' && targetChoice !== 'B' && <XCircle className="w-5 h-5 text-rose-600" />}
            </div>
            <div className="text-2xl font-bold font-serif text-slate-900">{currentPair.wordB}</div>
            <div className="text-xs font-mono text-slate-500 mt-1 font-medium">
              {accent === 'UK' ? currentPair.ipaB_UK : currentPair.ipaB_US}
            </div>
            <div className="text-xs text-slate-500 mt-0.5 italic font-medium">{currentPair.meaningB}</div>
          </button>
        </div>

        {/* Feedback Section */}
        {isAnswered && (
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-left text-xs space-y-3 animate-in fade-in duration-150 shadow-2xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-bold text-sm">
                {isCorrect ? (
                  <span className="text-emerald-700 flex items-center gap-1.5 font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Chính xác! (+10 XP)
                  </span>
                ) : (
                  <span className="text-rose-700 flex items-center gap-1.5 font-semibold">
                    <XCircle className="w-4 h-4 text-rose-600" /> Chưa chính xác! Từ đúng là: "
                    <strong className="underline font-bold">{targetChoice === 'A' ? currentPair.wordA : currentPair.wordB}</strong>"
                  </span>
                )}
              </div>

              <button
                id="btn-next-question"
                onClick={handleNext}
                className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-2xs"
              >
                <span>Câu tiếp theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Vietnamese Note */}
            <p className="text-slate-700 leading-relaxed pt-2 border-t border-slate-200 font-medium">
              <strong className="text-amber-700 font-semibold">💡 Giải mã phân biệt: </strong>
              {currentPair.vietnameseNote}
            </p>

            {/* Side-by-side pronunciation buttons with both isolated phoneme and words */}
            <div className="pt-2 space-y-2">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Nghe so sánh đối chiếu:
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {/* Sound A / Word A */}
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-200 shadow-2xs">
                  <button
                    onClick={() => audioService.playPhonemeSound(currentPair.soundA, accent)}
                    title={`Nghe âm vị ${currentPair.soundA}`}
                    className="px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white font-serif font-bold text-xs flex items-center gap-1 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{currentPair.soundA}</span>
                  </button>
                  <button
                    onClick={() => audioService.speak(currentPair.wordA, accent)}
                    title={`Nghe từ ${currentPair.wordA}`}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <span>Từ: {currentPair.wordA}</span>
                  </button>
                </div>

                {/* Sound B / Word B */}
                <div className="flex items-center gap-1.5 bg-white p-2 rounded-xl border border-slate-200 shadow-2xs">
                  <button
                    onClick={() => audioService.playPhonemeSound(currentPair.soundB, accent)}
                    title={`Nghe âm vị ${currentPair.soundB}`}
                    className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-serif font-bold text-xs flex items-center gap-1 transition"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>{currentPair.soundB}</span>
                  </button>
                  <button
                    onClick={() => audioService.speak(currentPair.wordB, accent)}
                    title={`Nghe từ ${currentPair.wordB}`}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 transition"
                  >
                    <span>Từ: {currentPair.wordB}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
