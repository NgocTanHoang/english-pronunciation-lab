import React from 'react';
import { Search, Flame, Globe, Settings, Sparkles, BookOpen } from 'lucide-react';
import { AccentType, UserProgress } from '../types';

interface NavbarProps {
  accent: AccentType;
  progress: UserProgress;
  onToggleAccent: () => void;
  onOpenSearch: () => void;
  onOpenSettings: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  accent,
  progress,
  onToggleAccent,
  onOpenSearch,
  onOpenSettings,
}) => {
  return (
    <header id="app-navbar" className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200 text-[#1A1C1E] px-4 sm:px-6 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#1B2B3A] flex items-center justify-center font-mono font-bold text-white shadow-sm text-lg">
            /p/
          </div>
          <div>
            <span className="font-extrabold text-base tracking-tight text-slate-900 block">
              Phono<span className="text-blue-600">Craft</span>
            </span>
            <span className="text-[10px] text-slate-500 font-medium hidden sm:block">
              English Phonetics & Pronunciation Master
            </span>
          </div>
        </div>

        {/* Search Bar Button */}
        <button
          id="btn-open-search-navbar"
          onClick={onOpenSearch}
          className="hidden md:flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200 text-slate-500 text-xs transition w-64 justify-between"
        >
          <div className="flex items-center gap-2">
            <Search className="w-3.5 h-3.5" />
            <span>Tìm kiếm âm vị, từ vựng...</span>
          </div>
          <span className="font-mono text-[10px] bg-white border border-gray-200 text-slate-600 px-1.5 py-0.5 rounded shadow-2xs">
            ⌘K
          </span>
        </button>

        {/* Right Actions: Accent switch, Streak, Settings */}
        <div className="flex items-center gap-2.5">
          {/* Mobile search button */}
          <button
            onClick={onOpenSearch}
            className="md:hidden p-2 rounded-xl bg-white border border-gray-200 text-slate-600 hover:text-slate-900 hover:bg-gray-50 shadow-2xs"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Accent Switcher Button */}
          <button
            id="btn-toggle-accent-navbar"
            onClick={onToggleAccent}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-gray-200 hover:border-blue-400 hover:bg-blue-50/50 text-xs font-semibold text-slate-700 transition shadow-2xs"
            title="Đổi giọng phát âm Anh - Anh / Anh - Mỹ"
          >
            <span className="text-base">{accent === 'UK' ? '🇬🇧' : '🇺🇸'}</span>
            <span className="text-blue-600 font-mono font-bold">{accent}</span>
          </button>

          {/* Streak Badge */}
          <div
            id="streak-badge-navbar"
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-orange-50 border border-orange-200 text-orange-700 text-xs font-bold font-mono shadow-2xs"
            title="Chuỗi ngày luyện tập liên tiếp"
          >
            <Flame className="w-3.5 h-3.5 fill-current text-orange-500" />
            <span>{progress.streakDays}d</span>
          </div>

          {/* Settings trigger */}
          <button
            id="btn-open-settings-navbar"
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-white hover:bg-gray-50 border border-gray-200 text-slate-600 hover:text-slate-900 transition shadow-2xs"
            title="Cài đặt"
          >
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
};
