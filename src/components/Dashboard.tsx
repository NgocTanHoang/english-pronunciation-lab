import React from 'react';
import {
  Flame,
  Award,
  Sparkles,
  BookOpen,
  Headphones,
  Mic,
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock,
  Compass,
  Zap,
} from 'lucide-react';
import { UserProgress, AccentType } from '../types';
import { storageService } from '../services/storageService';

interface DashboardProps {
  progress: UserProgress;
  accent: AccentType;
  onNavigate: (tab: string) => void;
  onStartDiagnostic: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  accent,
  onNavigate,
  onStartDiagnostic,
}) => {
  const completedLessonsCount = Object.keys(progress.completedLessons || {}).length;
  const todayMinutes = Math.round(progress.todayPracticeSeconds / 60);
  const goalMinutes = progress.dailyGoalMinutes || 10;
  const progressPct = Math.min(100, Math.round((todayMinutes / goalMinutes) * 100));

  return (
    <div id="app-dashboard" className="space-y-6">
      {/* Diagnostic Callout (if not completed) */}
      {!progress.diagnosticCompleted && (
        <div className="bg-[#1B2B3A] text-white border border-slate-700/60 rounded-2xl p-5 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-in fade-in duration-200">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-300 shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">
                Đánh giá Ngữ âm Ban đầu (Diagnostic Assessment)
              </h3>
              <p className="text-xs text-slate-300 mt-0.5 max-w-xl leading-relaxed">
                Làm bài kiểm tra ngắn 2 phút (6 câu hỏi bẫy) để hệ thống nhận diện chính xác các điểm yếu ngữ âm và tối ưu hóa lộ trình học cho bạn.
              </p>
            </div>
          </div>

          <button
            id="btn-start-diagnostic-dashboard"
            onClick={onStartDiagnostic}
            className="px-5 py-2.5 bg-blue-500 hover:bg-blue-400 active:scale-95 text-white font-bold text-xs rounded-xl transition shadow-md whitespace-nowrap"
          >
            Bắt đầu đánh giá ngay
          </button>
        </div>
      )}

      {/* Hero Welcome & Practice Ring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left 2 cols: Daily Progress & Quick Roadmap */}
        <div className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block">
                PhonoCraft English Phonetics Studio
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                Luyện phát âm chuẩn & Ngữ âm học
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Giọng đang chọn: <strong className="text-slate-800">{accent === 'UK' ? '🇬🇧 Tiếng Anh - Anh (RP/Modern British)' : '🇺🇸 Tiếng Anh - Mỹ (General American)'}</strong>
              </p>
            </div>

            {/* Streak & XP Badges */}
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 px-3.5 py-2 rounded-xl border border-orange-200 text-center">
                <span className="text-[10px] text-orange-600 block font-mono font-medium">Chuỗi ngày</span>
                <span className="text-base font-bold text-orange-700 flex items-center gap-1">
                  <Flame className="w-4 h-4 fill-current text-orange-500" /> {progress.streakDays} ngày
                </span>
              </div>
              <div className="bg-blue-50 px-3.5 py-2 rounded-xl border border-blue-200 text-center">
                <span className="text-[10px] text-blue-600 block font-mono font-medium">Tổng XP</span>
                <span className="text-base font-bold text-blue-700 flex items-center gap-1">
                  <Award className="w-4 h-4 text-blue-600" /> {progress.xp}
                </span>
              </div>
            </div>
          </div>

          {/* Daily 10-Min Micro-Session Box */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-800 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-blue-600" />
                <span>Mục tiêu luyện tập hôm nay: {todayMinutes} / {goalMinutes} phút</span>
              </span>
              <span className="font-mono text-blue-600 font-bold">{progressPct}%</span>
            </div>

            <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-blue-600 h-full rounded-full transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] text-slate-600">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-blue-600" />
                <span>3m Phân biệt âm</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                <span>4m Trọng âm & Nối</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                <span>3m Thu âm nói</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right col: Learning Status Overview Card */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-600" />
              <span>Tiến độ Làm chủ Ngữ âm</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">Theo dõi quá trình chinh phục 44 âm vị</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-600">Bài học hoàn thành:</span>
              <span className="font-bold text-slate-900 font-mono">{completedLessonsCount} / 11 Bài</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-600">Thẻ Flashcard SRS:</span>
              <span className="font-bold text-blue-700 font-mono">{progress.srsDeck?.length || 0} thẻ</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200">
              <span className="text-slate-600">Điểm đánh giá đầu vào:</span>
              <span className="font-bold text-emerald-600 font-mono">
                {progress.diagnosticScore ? `${progress.diagnosticScore}%` : 'Chưa thi'}
              </span>
            </div>
          </div>

          <button
            id="btn-goto-srs-deck"
            onClick={() => onNavigate('srs')}
            className="w-full py-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold transition flex items-center justify-center gap-2"
          >
            <span>Ôn tập Spaced Repetition</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Hub Launch Grid */}
      <div>
        <h3 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
          <Compass className="w-4 h-4 text-blue-600" />
          <span>Không gian Học tập Chuyên sâu</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: IPA Chart */}
          <div
            id="card-nav-ipa"
            onClick={() => onNavigate('ipa')}
            className="group bg-white border border-gray-200 hover:border-blue-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 mb-3 group-hover:scale-105 transition">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-blue-600 transition">
                Bảng 44 Âm vị IPA Tương tác
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Khám phá mô hình mặt cắt phát âm Sagittal, âm hữu thanh/vô thanh và mẹo khắc phục lỗi cho người Việt.
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-blue-600 font-bold">
              <span>Mở bảng IPA</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 2: Minimal Pairs Listening Game */}
          <div
            id="card-nav-listening"
            onClick={() => onNavigate('listening')}
            className="group bg-white border border-gray-200 hover:border-emerald-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mb-3 group-hover:scale-105 transition">
                <Headphones className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-emerald-600 transition">
                Luyện tai nghe Cặp từ Tối thiểu
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Phân biệt âm /iː/ vs /ɪ/ (sheep/ship), /æ/ vs /e/ (bad/bed), /θ/ vs /s/ (thin/sin) và âm cuối.
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-emerald-600 font-bold">
              <span>Luyện nghe ngay</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 3: Word Stress & Syllable Analyzer */}
          <div
            id="card-nav-stress"
            onClick={() => onNavigate('stress')}
            className="group bg-white border border-gray-200 hover:border-amber-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-3 group-hover:scale-105 transition">
                <Activity className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-amber-600 transition">
                Phân tích Trọng âm & Âm tiết
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Tra cứu từ bất kỳ để xem cấu trúc Onset-Nucleus-Coda, trọng âm chính/phụ và vùng giảm âm Schwa.
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-amber-600 font-bold">
              <span>Phân tích từ</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 4: Speaking Lab */}
          <div
            id="card-nav-speaking"
            onClick={() => onNavigate('speaking')}
            className="group bg-white border border-gray-200 hover:border-rose-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mb-3 group-hover:scale-105 transition">
                <Mic className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-rose-600 transition">
                Phòng Thu âm & Chấm điểm AI
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Thu âm giọng nói, so sánh dạng sóng âm với người bản xứ và nhận đánh giá phát âm chi tiết.
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-rose-600 font-bold">
              <span>Vào phòng thu</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 5: Connected Speech & Intonation */}
          <div
            id="card-nav-connected"
            onClick={() => onNavigate('connected')}
            className="group bg-white border border-gray-200 hover:border-indigo-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-200 flex items-center justify-center text-indigo-600 mb-3 group-hover:scale-105 transition">
                <Zap className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition">
                Nối âm & Ngữ điệu câu (Intonation)
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Học Weak Forms (to, of, can...), các quy tắc nối âm (C-to-V, V-to-V) và biểu đồ cao độ ngữ điệu.
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-indigo-600 font-bold">
              <span>Khám phá nối âm</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 6: Structured Curriculum */}
          <div
            id="card-nav-curriculum"
            onClick={() => onNavigate('curriculum')}
            className="group bg-white border border-gray-200 hover:border-purple-400 hover:shadow-md rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-xs"
          >
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 mb-3 group-hover:scale-105 transition">
                <BookOpen className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-slate-900 group-hover:text-purple-600 transition">
                Lộ trình 11 Cấp độ EdTech
              </h4>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Chương trình học chuẩn từ Level 0 (Bản chất âm thanh) đến Level 10 (Nhịp điệu & Biểu cảm).
              </p>
            </div>
            <div className="pt-4 mt-2 flex items-center justify-between text-xs text-purple-600 font-bold">
              <span>Xem toàn bộ lộ trình</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
