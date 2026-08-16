import React, { useState } from 'react';
import { X, Check, Globe, Clock, RotateCcw, Volume2, ShieldAlert } from 'lucide-react';
import { AccentType, UserProgress } from '../types';
import { storageService } from '../services/storageService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  accent: AccentType;
  onAccentChange: (accent: AccentType) => void;
  onProgressUpdated: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  accent,
  onAccentChange,
  onProgressUpdated,
}) => {
  const [progress, setProgress] = useState<UserProgress>(() => storageService.getProgress());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  if (!isOpen) return null;

  const handleGoalChange = (minutes: number) => {
    const p = storageService.getProgress();
    p.dailyGoalMinutes = minutes;
    storageService.saveProgress(p);
    setProgress({ ...p });
    onProgressUpdated();
  };

  const handleResetData = () => {
    localStorage.removeItem('phonocraft_user_progress_v2');
    const fresh = storageService.getProgress();
    setProgress(fresh);
    setShowResetConfirm(false);
    onProgressUpdated();
    alert('Đã thiết lập lại toàn bộ dữ liệu học tập thành công.');
  };

  return (
    <div
      id="settings-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-gray-200 rounded-2xl w-full max-w-md text-slate-800 shadow-2xl p-6 relative animate-in fade-in zoom-in-95 duration-150 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-gray-200 pb-3">
          <h3 className="text-base font-bold text-slate-900">Cài đặt Ứng dụng (Preferences)</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-gray-100 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Accent Selector */}
        <div className="space-y-2 text-xs">
          <label className="font-bold text-slate-700 flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-blue-600" />
            <span>Giọng mục tiêu (Target Accent):</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                onAccentChange('UK');
                storageService.setAccent('UK');
              }}
              className={`p-3 rounded-xl border font-semibold transition flex items-center justify-between ${
                accent === 'UK'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span>🇬🇧 Tiếng Anh - Anh (UK)</span>
              {accent === 'UK' && <Check className="w-4 h-4" />}
            </button>

            <button
              onClick={() => {
                onAccentChange('US');
                storageService.setAccent('US');
              }}
              className={`p-3 rounded-xl border font-semibold transition flex items-center justify-between ${
                accent === 'US'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
              }`}
            >
              <span>🇺🇸 Tiếng Anh - Mỹ (US)</span>
              {accent === 'US' && <Check className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Daily Practice Target */}
        <div className="space-y-2 text-xs">
          <label className="font-bold text-slate-700 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-600" />
            <span>Mục tiêu luyện tập mỗi ngày:</span>
          </label>
          <div className="grid grid-cols-4 gap-2">
            {[5, 10, 15, 20].map((m) => (
              <button
                key={m}
                onClick={() => handleGoalChange(m)}
                className={`py-2 rounded-xl border font-mono transition font-semibold ${
                  progress.dailyGoalMinutes === m
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                }`}
              >
                {m} phút
              </button>
            ))}
          </div>
        </div>

        {/* Reset Progress Section */}
        <div className="pt-4 border-t border-gray-200 space-y-3 text-xs">
          <label className="font-bold text-rose-600 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            <span>Dữ liệu & Tiến trình:</span>
          </label>
          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="w-full py-2 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300 text-rose-700 hover:bg-rose-50/50 transition flex items-center justify-center gap-2 font-medium"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Thiết lập lại dữ liệu học tập</span>
            </button>
          ) : (
            <div className="p-3 bg-rose-50 border border-rose-200 rounded-xl space-y-2">
              <p className="text-rose-800 text-[11px] font-medium">
                Hành động này sẽ xóa toàn bộ điểm quiz, lịch sử phát âm và trả về trạng thái ban đầu.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={handleResetData}
                  className="flex-1 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg transition text-xs shadow-2xs"
                >
                  Xác nhận xóa
                </button>
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="flex-1 py-1.5 bg-slate-100 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-200 transition text-xs font-semibold"
                >
                  Hủy
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
