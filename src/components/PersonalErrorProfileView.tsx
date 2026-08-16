import React, { useState } from 'react';
import { AlertTriangle, CheckCircle, TrendingUp, Target, RotateCcw, Sparkles } from 'lucide-react';
import { storageService } from '../services/storageService';
import { ErrorRecord } from '../types';

interface PersonalErrorProfileViewProps {
  onStartTargetedDrill?: (sound: string) => void;
}

export const PersonalErrorProfileView: React.FC<PersonalErrorProfileViewProps> = ({
  onStartTargetedDrill,
}) => {
  const [progress, setProgress] = useState(() => storageService.getProgress());
  const errorEntries = Object.values(progress.errorProfile || {}) as ErrorRecord[];

  // Sort by highest weakness score
  const sortedErrors = [...errorEntries].sort((a, b) => b.weaknessScore - a.weaknessScore);

  return (
    <div id="personal-error-profile-view" className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">Hồ sơ Lỗi Phát âm Cá nhân (Personal Error Profile)</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 font-semibold">
              Diagnostic & Analytics
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Hệ thống tự động theo dõi từng câu hỏi quiz, bài luyện tai nghe và bài nói của bạn để lập bản đồ các điểm yếu ngữ âm cần khắc phục.
          </p>
        </div>

        <div className="hidden sm:flex items-center gap-2 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 font-medium">
          <Target className="w-4 h-4 text-blue-600" />
          <span>Tổng {sortedErrors.length} điểm ngữ âm đã được phân tích</span>
        </div>
      </div>

      {/* Error Breakdown Cards */}
      {sortedErrors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sortedErrors.map((rec) => {
            const isHighWeakness = rec.weaknessScore >= 50;

            return (
              <div
                key={rec.soundOrTopic}
                className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs space-y-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold font-mono text-slate-900">{rec.soundOrTopic}</span>
                    <span
                      className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${
                        isHighWeakness
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      {rec.weaknessScore}% Tỷ lệ sai
                    </span>
                  </div>

                  <span className="text-xs text-slate-500 block mb-3 font-medium">Chuyên đề: {rec.category}</span>

                  {/* Progress bar */}
                  <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isHighWeakness ? 'bg-rose-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${rec.weaknessScore}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200 text-xs">
                  <span className="text-slate-500 font-medium">
                    Đúng: <strong className="text-emerald-600">{rec.correctCount}</strong> | Sai:{' '}
                    <strong className="text-rose-600">{rec.incorrectCount}</strong>
                  </span>

                  {onStartTargetedDrill && (
                    <button
                      onClick={() => onStartTargetedDrill(rec.soundOrTopic)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold transition shadow-2xs text-xs"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Luyện âm này</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center space-y-3 shadow-2xs">
          <CheckCircle className="w-12 h-12 mx-auto text-emerald-600" />
          <h3 className="text-lg font-bold text-slate-900">Chưa ghi nhận điểm yếu ngữ âm đáng chú ý</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Hãy tiếp tục làm các bài học và bài kiểm tra phân biệt âm tai nghe, hệ thống sẽ tự động cập nhật biểu đồ phân tích lỗi của bạn.
          </p>
        </div>
      )}
    </div>
  );
};
