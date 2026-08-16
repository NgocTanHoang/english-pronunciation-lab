import React, { useState } from 'react';
import { Volume2, Info, Filter, Sparkles } from 'lucide-react';
import { PhonemeData, AccentType } from '../types';
import { PHONEMES_DATA } from '../data/phonemes';
import { audioService } from '../services/audioService';

interface IpaChartProps {
  accent: AccentType;
  onSelectPhoneme: (phoneme: PhonemeData) => void;
}

export const IpaChart: React.FC<IpaChartProps> = ({ accent, onSelectPhoneme }) => {
  const [filterVoicing, setFilterVoicing] = useState<'all' | 'voiced' | 'voiceless'>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'all' | 'vowels' | 'consonants'>('all');
  const [playingPhonemeId, setPlayingPhonemeId] = useState<string | null>(null);

  const monophthongs = PHONEMES_DATA.filter((p) => p.category === 'monophthong');
  const diphthongs = PHONEMES_DATA.filter((p) => p.category === 'diphthong');
  const consonants = PHONEMES_DATA.filter((p) => p.category === 'consonant');

  const handlePlayIsolatedSound = (e: React.MouseEvent, phoneme: PhonemeData) => {
    e.stopPropagation();
    setPlayingPhonemeId(phoneme.id);
    audioService.playPhonemeSound(
      phoneme.id,
      accent,
      0.9,
      undefined,
      () => setPlayingPhonemeId(null)
    );
  };

  const handlePlaySampleWord = (e: React.MouseEvent, phoneme: PhonemeData) => {
    e.stopPropagation();
    setPlayingPhonemeId(phoneme.id);
    audioService.speak(
      phoneme.audioSampleWord,
      accent,
      0.9,
      undefined,
      () => setPlayingPhonemeId(null)
    );
  };

  const matchesFilter = (p: PhonemeData) => {
    if (filterVoicing !== 'all' && p.voicing !== filterVoicing) return false;
    if (filterDifficulty && !p.isTrickyForVietnamese) return false;
    return true;
  };

  return (
    <div id="ipa-interactive-chart" className="space-y-6">
      {/* Chart Header & Controls */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">Bản đồ Ngữ âm Quốc tế (Interactive IPA Chart)</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-mono font-bold">
              44 Âm vị chuẩn
            </span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            Nhấn trực tiếp vào <strong>ký hiệu âm vị</strong> để nghe <strong>âm vị cô lập</strong>; nhấn vào <strong>từ mẫu</strong> để nghe từ ví dụ; hoặc nhấn vào thẻ để mở bảng hướng dẫn chi tiết & khẩu hình Sagittal.
          </p>
        </div>

        {/* Filter Toolbar */}
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {/* Category Tabs */}
          <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center gap-1">
            <button
              id="tab-filter-all"
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                activeTab === 'all' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Tất cả (44)
            </button>
            <button
              id="tab-filter-vowels"
              onClick={() => setActiveTab('vowels')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                activeTab === 'vowels' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Nguyên âm (20)
            </button>
            <button
              id="tab-filter-consonants"
              onClick={() => setActiveTab('consonants')}
              className={`px-3 py-1.5 rounded-lg font-semibold transition ${
                activeTab === 'consonants' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Phụ âm (24)
            </button>
          </div>

          {/* Vietnamese Priority Filter */}
          <button
            id="toggle-filter-vn-tricky"
            onClick={() => setFilterDifficulty(!filterDifficulty)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-semibold transition shadow-2xs ${
              filterDifficulty
                ? 'bg-amber-50 text-amber-800 border-amber-300'
                : 'bg-white text-slate-600 border-gray-200 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Âm người Việt hay phát âm sai</span>
          </button>
        </div>
      </div>

      {/* Legend & Guide */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 px-1">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-emerald-100 border border-emerald-500" />
            <span>Hữu thanh (Voiced - rung cổ họng)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-amber-100 border border-amber-500" />
            <span>Vô thanh (Voiceless - bật gió)</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
            <span className="text-rose-600 font-bold">Điểm nóng người Việt hay sai (⚠️)</span>
          </span>
        </div>
        <span className="text-slate-500 font-mono">Accent: {accent === 'UK' ? '🇬🇧 RP / Modern British' : '🇺🇸 General American'}</span>
      </div>

      {/* ================= SECTION 1: VOWELS (NGUYÊN ÂM) ================= */}
      {(activeTab === 'all' || activeTab === 'vowels') && (
        <div className="space-y-4">
          <div className="border-b border-gray-200 pb-2">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="text-blue-600">1. Nguyên âm (Vowels - 20 sounds)</span>
              <span className="text-xs font-normal text-slate-500">(Luồng hơi thông suốt, 100% là âm hữu thanh Voiced)</span>
            </h3>
          </div>

          {/* Monophthongs Grid */}
          <div>
            <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-2">
              • Nguyên âm đơn (Monophthongs - 12 âm)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
              {monophthongs.filter(matchesFilter).map((p) => (
                <PhonemeCard
                  key={p.id}
                  phoneme={p}
                  accent={accent}
                  isPlayingThisSound={playingPhonemeId === p.id}
                  onSelect={() => onSelectPhoneme(p)}
                  onPlayIsolatedSound={(e) => handlePlayIsolatedSound(e, p)}
                  onPlaySampleWord={(e) => handlePlaySampleWord(e, p)}
                />
              ))}
            </div>
          </div>

          {/* Diphthongs Grid */}
          <div className="pt-2">
            <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block mb-2">
              • Nguyên âm đôi (Diphthongs - 8 âm trượt)
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-2.5">
              {diphthongs.filter(matchesFilter).map((p) => (
                <PhonemeCard
                  key={p.id}
                  phoneme={p}
                  accent={accent}
                  isPlayingThisSound={playingPhonemeId === p.id}
                  onSelect={() => onSelectPhoneme(p)}
                  onPlayIsolatedSound={(e) => handlePlayIsolatedSound(e, p)}
                  onPlaySampleWord={(e) => handlePlaySampleWord(e, p)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================= SECTION 2: CONSONANTS (PHỤ ÂM) ================= */}
      {(activeTab === 'all' || activeTab === 'consonants') && (
        <div className="space-y-4 pt-4">
          <div className="border-b border-gray-200 pb-2">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="text-amber-700">2. Phụ âm (Consonants - 24 sounds)</span>
              <span className="text-xs font-normal text-slate-500">(Luồng hơi bị cản trở bởi môi, răng, lưỡi, nướu)</span>
            </h3>
          </div>

          {/* Consonants by Manner */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
            {consonants.filter(matchesFilter).map((p) => (
              <PhonemeCard
                key={p.id}
                phoneme={p}
                accent={accent}
                isPlayingThisSound={playingPhonemeId === p.id}
                onSelect={() => onSelectPhoneme(p)}
                onPlayIsolatedSound={(e) => handlePlayIsolatedSound(e, p)}
                onPlaySampleWord={(e) => handlePlaySampleWord(e, p)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

interface PhonemeCardProps {
  phoneme: PhonemeData;
  accent: AccentType;
  onSelect: () => void;
  onPlayIsolatedSound: (e: React.MouseEvent) => void;
  onPlaySampleWord: (e: React.MouseEvent) => void;
  isPlayingThisSound?: boolean;
}

const PhonemeCard: React.FC<PhonemeCardProps> = ({
  phoneme,
  onSelect,
  onPlayIsolatedSound,
  onPlaySampleWord,
  isPlayingThisSound,
}) => {
  const isVoiced = phoneme.voicing === 'voiced';

  return (
    <div
      id={`ipa-card-${phoneme.id}`}
      onClick={onSelect}
      className={`group relative bg-white hover:bg-blue-50/40 border rounded-xl p-3 cursor-pointer transition-all duration-150 shadow-xs flex flex-col justify-between select-none ${
        isPlayingThisSound
          ? 'ring-2 ring-blue-500 border-blue-500 bg-blue-50/50'
          : isVoiced
          ? 'border-gray-200 hover:border-emerald-500'
          : 'border-gray-200 hover:border-amber-500'
      }`}
    >
      {/* Top badges */}
      <div className="flex items-center justify-between mb-1.5">
        <span
          className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${
            isVoiced ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
          }`}
        >
          {isVoiced ? 'Voiced' : 'Voiceless'}
        </span>

        {phoneme.isTrickyForVietnamese && (
          <span className="text-[10px] text-rose-700 font-bold bg-rose-50 px-1 rounded border border-rose-200" title="Âm người Việt hay nhầm lẫn">
            ⚠️ VN
          </span>
        )}
      </div>

      {/* Center IPA Symbol - click to play isolated sound directly */}
      <div className="py-2 text-center relative">
        <button
          type="button"
          onClick={onPlayIsolatedSound}
          title="Nhấn để nghe riêng âm vị này"
          className="inline-block relative text-2xl sm:text-3xl font-serif font-bold text-slate-900 group-hover:text-blue-600 hover:scale-110 active:scale-95 transition duration-150 px-2 py-0.5 rounded-lg hover:bg-blue-100/60"
        >
          {phoneme.symbol}
          <span className="absolute -top-1 -right-2 opacity-0 group-hover:opacity-100 text-[9px] bg-blue-600 text-white font-sans px-1 rounded font-normal transition">
            Âm
          </span>
        </button>

        {/* Sample word button */}
        <div className="mt-1">
          <button
            type="button"
            onClick={onPlaySampleWord}
            title={`Nghe từ mẫu: "${phoneme.audioSampleWord}"`}
            className="text-xs text-blue-600 hover:text-blue-800 hover:underline font-semibold bg-blue-50/70 hover:bg-blue-100/80 px-2 py-0.5 rounded-md transition"
          >
            🗣️ {phoneme.audioSampleWord}
          </button>
        </div>
      </div>

      {/* Bottom Sample word & Audio trigger buttons */}
      <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-[11px] text-slate-500">
        <span className="truncate max-w-[70px] font-medium" title={phoneme.vietnameseName}>
          {phoneme.vietnameseName.split('(')[0].replace('Nguyên âm đơn ', '').replace('Nguyên âm đôi ', '')}
        </span>

        <div className="flex items-center gap-1">
          <button
            id={`play-sound-isolated-${phoneme.id}`}
            onClick={onPlayIsolatedSound}
            title="Nghe âm vị cô lập"
            className="p-1 rounded-md bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white transition shadow-2xs font-mono text-[10px] font-bold flex items-center gap-0.5"
          >
            <Volume2 className="w-3 h-3" />
            <span>Âm</span>
          </button>
        </div>
      </div>
    </div>
  );
};
