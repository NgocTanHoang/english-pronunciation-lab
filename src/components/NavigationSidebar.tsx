import React from 'react';
import {
  LayoutDashboard,
  Grid3X3,
  BookOpen,
  Headphones,
  Activity,
  Mic,
  Zap,
  Layers,
  AlertTriangle,
} from 'lucide-react';

export interface NavItem {
  id: string;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Tổng quan (Dashboard)', shortLabel: 'Tổng quan', icon: LayoutDashboard },
  { id: 'ipa', label: 'Bảng 44 Âm IPA', shortLabel: 'Bảng IPA', icon: Grid3X3 },
  { id: 'curriculum', label: 'Lộ trình Bài học', shortLabel: 'Lộ trình', icon: BookOpen, badge: '11 Levels' },
  { id: 'listening', label: 'Luyện tai Phân biệt âm', shortLabel: 'Luyện tai', icon: Headphones },
  { id: 'stress', label: 'Trọng âm & Âm tiết', shortLabel: 'Trọng âm', icon: Activity },
  { id: 'speaking', label: 'Phòng Thu âm & AI', shortLabel: 'Nói & AI', icon: Mic, badge: 'AI' },
  { id: 'connected', label: 'Nối âm & Ngữ điệu', shortLabel: 'Nối âm', icon: Zap },
  { id: 'srs', label: 'Ôn tập Spaced Repetition', shortLabel: 'SRS Deck', icon: Layers },
  { id: 'errors', label: 'Hồ sơ Lỗi cá nhân', shortLabel: 'Hồ sơ lỗi', icon: AlertTriangle },
];

interface NavigationSidebarProps {
  activeTab: string;
  onSelectTab: (tabId: string) => void;
}

export const NavigationSidebar: React.FC<NavigationSidebarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <aside
      id="navigation-sidebar-desktop"
      className="hidden lg:flex flex-col w-64 shrink-0 bg-[#1B2B3A] text-white p-4 min-h-[calc(100vh-61px)] space-y-6 shadow-sm"
    >
      <div className="space-y-1">
        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 block">
          Chương trình Ngữ âm
        </span>

        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition text-left ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-mono font-normal ${
                    isActive ? 'bg-blue-700 text-white' : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-auto bg-[#13202C] p-3.5 rounded-xl border border-slate-700/60 text-[11px] text-slate-300 space-y-1">
        <p className="font-semibold text-white">PhonoCraft v2.5</p>
        <p className="text-slate-400">Học chuẩn ngữ âm theo chuẩn IPA quốc tế & Khẩu hình Sagittal.</p>
      </div>
    </aside>
  );
};

export const MobileBottomNav: React.FC<NavigationSidebarProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      id="navigation-bottom-mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t border-gray-200 px-2 py-2 flex items-center justify-around shadow-lg"
    >
      {NAV_ITEMS.slice(0, 5).map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            onClick={() => onSelectTab(item.id)}
            className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition ${
              isActive ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Icon className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] leading-none">{item.shortLabel}</span>
          </button>
        );
      })}
    </nav>
  );
};
