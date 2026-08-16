import React, { useState } from 'react';
import { X, CheckCircle2, XCircle, Sparkles, Award, ArrowRight, Volume2 } from 'lucide-react';
import { QuizQuestion, AccentType } from '../types';
import { audioService } from '../services/audioService';
import { storageService } from '../services/storageService';

interface DiagnosticTestModalProps {
  onClose: () => void;
  accent: AccentType;
  onFinish: (score: number) => void;
}

const DIAGNOSTIC_QUESTIONS: QuizQuestion[] = [
  {
    id: 'diag-1',
    type: 'minimal-pair-choice',
    difficulty: 2,
    prompt: 'Listen to the audio word: "sheep". What is the phonetic vowel difference compared to "ship"?',
    promptVn: 'Nghe từ "sheep". Sự khác biệt ngữ âm của nguyên âm này so với từ "ship" là gì?',
    audioWord: 'sheep',
    options: [
      { id: 'opt-1', text: '"sheep" has long /iː/ with smiling lips; "ship" has short relaxed /ɪ/', isCorrect: true },
      { id: 'opt-2', text: 'Both words have the exact same vowel sound in English', isCorrect: false },
      { id: 'opt-3', text: '"sheep" has a diphthong /eɪ/', isCorrect: false },
    ],
    correctExplanation: 'Sheep dùng nguyên âm dài /iː/ (môi căng cười), ship dùng nguyên âm ngắn thả lỏng /ɪ/.',
    categoryTag: 'vowels',
  },
  {
    id: 'diag-2',
    type: 'multiple-choice',
    difficulty: 2,
    prompt: 'Which description correctly describes the /θ/ sound in the word "think"?',
    promptVn: 'Mô tả nào chính xác cho âm /θ/ trong từ "think"?',
    audioWord: 'think',
    options: [
      { id: 'opt-1', text: 'Place tongue tip between teeth, blow air out gently without vocal cord vibration (Voiceless)', isCorrect: true },
      { id: 'opt-2', text: 'Hide tongue behind upper teeth and make an /s/ hissing sound', isCorrect: false },
      { id: 'opt-3', text: 'Press tongue tip against alveolar ridge and pop like a /t/ sound', isCorrect: false },
    ],
    correctExplanation: 'Âm /θ/ bắt buộc đặt đầu lưỡi giữa 2 hàm răng và thổi luồng hơi ra (Vô thanh).',
    categoryTag: 'consonants',
  },
  {
    id: 'diag-3',
    type: 'classify-ending',
    difficulty: 2,
    prompt: 'How is the "-ed" suffix pronounced in the verb "worked"?',
    promptVn: 'Đuôi "-ed" trong động từ "worked" được phát âm là gì?',
    audioWord: 'worked',
    options: [
      { id: 'opt-1', text: '/t/ (because base word "work" ends in voiceless /k/)', isCorrect: true },
      { id: 'opt-2', text: '/d/', isCorrect: false },
      { id: 'opt-3', text: '/ɪd/ (quốc-kịt)', isCorrect: false },
    ],
    correctExplanation: 'Từ "work" kết thúc bằng âm vô thanh /k/, do đó -ed được phát âm là /t/ -> /wɜːkt/.',
    categoryTag: 'ed-rules',
  },
  {
    id: 'diag-4',
    type: 'identify-stress',
    difficulty: 2,
    prompt: 'Where is the primary stress located in the word "photography"?',
    promptVn: 'Trọng âm chính rơi vào âm tiết nào trong từ "photography"?',
    audioWord: 'photography',
    options: [
      { id: 'opt-1', text: '1st syllable: PHO-to-gra-phy', isCorrect: false },
      { id: 'opt-2', text: '2nd syllable: pho-TOG-ra-phy', isCorrect: true },
      { id: 'opt-3', text: '3rd syllable: pho-to-GRA-phy', isCorrect: false },
    ],
    correctExplanation: 'Photography có trọng âm rơi vào âm tiết thứ 2 (TOG): /fəˈtɒɡ.rə.fi/.',
    categoryTag: 'word-stress',
  },
  {
    id: 'diag-5',
    type: 'identify-final-sound',
    difficulty: 2,
    prompt: 'Why is pronouncing final consonants (e.g. /t/, /d/, /k/, /s/) crucial in English?',
    promptVn: 'Vì sao việc phát âm phụ âm cuối cực kỳ quan trọng trong tiếng Anh?',
    options: [
      { id: 'opt-1', text: 'Without final sounds, words like cat, cap, cab, cash, catch sound identical', isCorrect: true },
      { id: 'opt-2', text: 'Final sounds are optional and can be dropped in fast speech', isCorrect: false },
      { id: 'opt-3', text: 'Only written words need final sounds', isCorrect: false },
    ],
    correctExplanation: 'Tiếng Anh dựa vào phụ âm cuối để phân biệt nghĩa của các từ.',
    categoryTag: 'final-sounds',
  },
  {
    id: 'diag-6',
    type: 'multiple-choice',
    difficulty: 2,
    prompt: 'In natural connected speech, how is "to" in "I want to go" pronounced?',
    promptVn: 'Trong văn nói tự nhiên, từ "to" trong câu "I want to go" thường được đọc như thế nào?',
    audioWord: 'want to go',
    options: [
      { id: 'opt-1', text: 'Weak form: /tə/ (schwa vowel)', isCorrect: true },
      { id: 'opt-2', text: 'Strong form: /tuː/ with high stress', isCorrect: false },
      { id: 'opt-3', text: '/toʊ/', isCorrect: false },
    ],
    correctExplanation: 'Trong câu nói tự nhiên, "to" gần như luôn ở dạng yếu (Weak Form) /tə/.',
    categoryTag: 'weak-forms',
  },
];

export const DiagnosticTestModal: React.FC<DiagnosticTestModalProps> = ({
  onClose,
  accent,
  onFinish,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [weakCategories, setWeakCategories] = useState<string[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQ = DIAGNOSTIC_QUESTIONS[currentIndex];

  const handleSelectOption = (optId: string) => {
    if (isAnswered) return;
    setSelectedOptionId(optId);
    setIsAnswered(true);

    const chosen = currentQ.options.find((o) => o.id === optId);
    if (chosen?.isCorrect) {
      setCorrectCount((prev) => prev + 1);
    } else {
      setWeakCategories((prev) => [...prev, currentQ.categoryTag]);
    }
  };

  const handleNext = () => {
    if (currentIndex < DIAGNOSTIC_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOptionId(null);
      setIsAnswered(false);
    } else {
      const finalScore = Math.round((correctCount / DIAGNOSTIC_QUESTIONS.length) * 100);
      storageService.completeDiagnostic(finalScore, weakCategories);
      setIsCompleted(true);
      onFinish(finalScore);
    }
  };

  return (
    <div id="diagnostic-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white border border-gray-200 rounded-2xl w-full max-w-xl text-slate-800 shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-150">
        <button
          id="btn-close-diagnostic"
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 hover:bg-gray-100 p-1.5 rounded-lg transition"
        >
          <X className="w-5 h-5" />
        </button>

        {!isCompleted ? (
          <div className="space-y-5">
            <div className="border-b border-gray-200 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <h3 className="text-base font-bold text-slate-900">
                  Bài Đánh giá Năng lực Ngữ âm (Diagnostic Test)
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Câu {currentIndex + 1} / {DIAGNOSTIC_QUESTIONS.length} — Phân loại điểm nghẽn phát âm
              </p>
            </div>

            <div className="space-y-1">
              <h4 className="text-sm font-bold text-slate-900">{currentQ.prompt}</h4>
              {currentQ.promptVn && <p className="text-xs text-slate-500">{currentQ.promptVn}</p>}
            </div>

            {currentQ.audioWord && (
              <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-700 font-medium">Nghe mẫu phát âm:</span>
                <button
                  onClick={() => audioService.speak(currentQ.audioWord!, accent)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition shadow-2xs"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Nghe</span>
                </button>
              </div>
            )}

            <div className="space-y-2">
              {currentQ.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                let btnStyle = 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800';

                if (isAnswered) {
                  if (opt.isCorrect) {
                    btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 ring-1 ring-emerald-400';
                  } else if (isSelected && !opt.isCorrect) {
                    btnStyle = 'bg-rose-50 border-rose-500 text-rose-900';
                  } else {
                    btnStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-60';
                  }
                }

                return (
                  <button
                    key={opt.id}
                    onClick={() => handleSelectOption(opt.id)}
                    disabled={isAnswered}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-medium transition flex items-start justify-between gap-2 shadow-2xs ${btnStyle}`}
                  >
                    <span>{opt.text}</span>
                    {isAnswered && opt.isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    {isAnswered && isSelected && !opt.isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {isAnswered && (
              <div className="bg-blue-50/60 p-3.5 rounded-xl border border-blue-200 text-xs space-y-2">
                <p className="text-slate-800">
                  <strong className="text-blue-700">💡 Giải thích: </strong>
                  {currentQ.correctExplanation}
                </p>
                <div className="flex justify-end pt-2 border-t border-blue-200/80">
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl transition shadow-xs text-xs"
                  >
                    <span>{currentIndex === DIAGNOSTIC_QUESTIONS.length - 1 ? 'Hoàn tất đánh giá' : 'Câu kế tiếp'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-4 space-y-5">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
              <Award className="w-8 h-8" />
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">Đánh giá Ngữ âm Hoàn tất!</h3>
              <p className="text-xs text-slate-500 mt-1">Hệ thống đã hiệu chỉnh lộ trình và hồ sơ lỗi cá nhân</p>
            </div>

            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 inline-block w-full">
              <span className="text-xs text-slate-500 font-medium block mb-1">Điểm đánh giá đầu vào</span>
              <div className="text-4xl font-extrabold text-emerald-600 font-mono">
                {Math.round((correctCount / DIAGNOSTIC_QUESTIONS.length) * 100)}%
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Đúng {correctCount} / {DIAGNOSTIC_QUESTIONS.length} câu hỏi
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition shadow-sm"
            >
              Bắt đầu hành trình học tập
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
