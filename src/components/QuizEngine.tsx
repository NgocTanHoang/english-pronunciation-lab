import React, { useState } from 'react';
import { Volume2, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, Award } from 'lucide-react';
import { QuizQuestion, AccentType } from '../types';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';

interface QuizEngineProps {
  questions: QuizQuestion[];
  accent: AccentType;
  onComplete: (score: number, total: number) => void;
  onExit?: () => void;
}

export const QuizEngine: React.FC<QuizEngineProps> = ({
  questions,
  accent,
  onComplete,
  onExit,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optId);
    setIsAnswered(true);

    const chosen = currentQ.options.find((o) => o.id === optId);
    const isCorrect = !!chosen?.isCorrect;

    if (isCorrect) {
      setCorrectCount((prev) => prev + 1);
    }

    // Log to error profile
    storageService.logErrorRecord(currentQ.categoryTag, 'quiz', isCorrect);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      const finalScorePct = Math.round(((correctCount + (selectedOptionId && currentQ.options.find((o) => o.id === selectedOptionId)?.isCorrect ? 0 : 0)) / questions.length) * 100);
      onComplete(finalScorePct, questions.length);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOptionId(null);
    setIsAnswered(false);
    setCorrectCount(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const finalPct = Math.round((correctCount / questions.length) * 100);
    return (
      <div id="quiz-completed-view" className="bg-white border border-gray-200 rounded-2xl p-8 text-center space-y-6 max-w-lg mx-auto shadow-2xs">
        <div className="w-20 h-20 mx-auto rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 shadow-2xs">
          <Award className="w-10 h-10" />
        </div>

        <div>
          <h3 className="text-2xl font-bold font-serif text-slate-900">Hoàn thành bài kiểm tra!</h3>
          <p className="text-sm text-slate-500 mt-1 font-medium">Kết quả đánh giá kiến thức ngữ âm</p>
        </div>

        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 inline-block w-full">
          <div className="text-4xl font-extrabold text-blue-700 font-mono">{finalPct}%</div>
          <div className="text-xs text-slate-500 mt-1 font-medium">
            Đúng {correctCount} trên {questions.length} câu hỏi
          </div>
        </div>

        <div className="flex gap-3 justify-center">
          <button
            onClick={handleRestart}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition border border-slate-200"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm lại</span>
          </button>
          {onExit && (
            <button
              onClick={onExit}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-2xs"
            >
              <span>Tiếp tục học</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div id="quiz-engine" className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-7 shadow-2xs space-y-6 max-w-2xl mx-auto">
      {/* Quiz Header */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-3 text-xs text-slate-500 font-mono font-medium">
        <span>Câu hỏi {currentIndex + 1} / {questions.length}</span>
        <div className="flex items-center gap-2">
          <span>Đúng: <strong className="text-emerald-700 font-bold">{correctCount}</strong></span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          <span className="text-blue-700 font-bold">{currentQ.categoryTag}</span>
        </div>
      </div>

      {/* Question Prompt */}
      <div className="space-y-2">
        <h3 className="text-lg font-bold font-serif text-slate-900">{currentQ.prompt}</h3>
        {currentQ.promptVn && (
          <p className="text-xs text-slate-500 font-medium">{currentQ.promptVn}</p>
        )}
      </div>

      {/* Audio Play Trigger (if audio prompt exists) */}
      {currentQ.audioWord && (
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
          <span className="text-xs text-slate-700 font-medium">Nghe âm thanh mẫu:</span>
          <button
            onClick={() => audioService.speak(currentQ.audioWord!, accent)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition shadow-2xs"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span>Phát âm</span>
          </button>
        </div>
      )}

      {/* Options List */}
      <div className="space-y-2.5">
        {currentQ.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          let btnStyle = 'bg-slate-50 hover:bg-blue-50/50 border-slate-200 hover:border-blue-300 text-slate-800 shadow-2xs';

          if (isAnswered) {
            if (opt.isCorrect) {
              btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-950 ring-1 ring-emerald-500/40';
            } else if (isSelected && !opt.isCorrect) {
              btnStyle = 'bg-rose-50 border-rose-500 text-rose-950';
            } else {
              btnStyle = 'bg-slate-50/70 border-slate-200 text-slate-400 opacity-60';
            }
          }

          return (
            <button
              key={opt.id}
              onClick={() => handleSelectOption(opt.id)}
              disabled={isAnswered}
              className={`w-full p-4 rounded-xl border text-left transition flex items-start justify-between gap-3 text-xs sm:text-sm font-medium ${btnStyle}`}
            >
              <span>{opt.text}</span>
              {isAnswered && opt.isCorrect && (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              )}
              {isAnswered && isSelected && !opt.isCorrect && (
                <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Answer Explanation & Next Button */}
      {isAnswered && (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs animate-in fade-in duration-150 shadow-2xs">
          <p className="text-slate-700 leading-relaxed font-medium">
            <strong className="text-blue-700 font-bold">💡 Giải thích chi tiết: </strong>
            {currentQ.correctExplanation}
          </p>

          <div className="flex justify-end pt-2 border-t border-slate-200">
            <button
              id="btn-quiz-next"
              onClick={handleNext}
              className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-2xs"
            >
              <span>{currentIndex === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
