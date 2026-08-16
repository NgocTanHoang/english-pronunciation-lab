import React, { useState, useEffect } from 'react';
import { Search, X, Volume2, ArrowRight, BookOpen, Activity } from 'lucide-react';
import { PhonemeData, AccentType } from '../types';
import { PHONEMES_DATA } from '../data/phonemes';
import { WORD_BANK } from '../data/wordBank';
import { MINIMAL_PAIRS_DATA } from '../data/minimalPairs';
import { LESSONS_DATA } from '../data/lessons';
import { audioService } from '../services/audioService';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  accent: AccentType;
  onSelectPhoneme: (phoneme: PhonemeData) => void;
  onNavigateTab: (tab: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  accent,
  onSelectPhoneme,
  onNavigateTab,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchingPhonemes = q
    ? PHONEMES_DATA.filter(
        (p) =>
          p.symbol.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.vietnameseName.toLowerCase().includes(q) ||
          p.audioSampleWord.toLowerCase().includes(q) ||
          p.examples.some((ex) => ex.word.toLowerCase().includes(q) || ex.meaningVn.toLowerCase().includes(q))
      )
    : [];

  const matchingWords = q
    ? WORD_BANK.filter(
        (w) =>
          w.word.toLowerCase().includes(q) ||
          w.ipa_uk.toLowerCase().includes(q) ||
          w.meaning?.toLowerCase().includes(q)
      )
    : [];

  const matchingLessons = q
    ? LESSONS_DATA.filter(
        (l) =>
          l.title.toLowerCase().includes(q) ||
          l.titleVn.toLowerCase().includes(q) ||
          l.tags.some((t) => t.toLowerCase().includes(q))
      )
    : [];

  const matchingPairs = q
    ? MINIMAL_PAIRS_DATA.filter(
        (m) =>
          m.wordA.toLowerCase().includes(q) ||
          m.wordB.toLowerCase().includes(q) ||
          m.soundA.toLowerCase().includes(q) ||
          m.soundB.toLowerCase().includes(q)
      )
    : [];

  return (
    <div
      id="global-search-modal"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 p-4 bg-slate-900/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="bg-white border border-gray-200 rounded-2xl w-full max-w-2xl text-slate-800 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Bar Input */}
        <div className="p-4 border-b border-gray-200 flex items-center gap-3 bg-slate-50/50">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            id="input-global-search"
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm kiếm âm vị (e.g. /θ/, schwa), từ vựng, bài học, cặp âm..."
            className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none font-medium"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-slate-700">
              <X className="w-4 h-4" />
            </button>
          )}
          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-semibold">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="p-4 overflow-y-auto space-y-4">
          {!q && (
            <div className="text-center py-8 text-xs text-slate-500 space-y-2">
              <p>Gõ từ khóa để tra cứu nhanh toàn bộ hệ thống ngữ âm học.</p>
              <div className="flex justify-center gap-2 flex-wrap text-[11px]">
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-mono font-medium">/θ/ cắn lưỡi</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-mono font-medium">/ə/ schwa</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-mono font-medium">development</span>
                <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200 font-mono font-medium">linking</span>
              </div>
            </div>
          )}

          {/* Phonemes Results */}
          {matchingPhonemes.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
                Âm vị IPA ({matchingPhonemes.length})
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchingPhonemes.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onSelectPhoneme(p);
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 cursor-pointer transition flex items-center justify-between group shadow-2xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-lg font-serif font-bold text-blue-600">{p.symbol}</span>
                      <div>
                        <span className="text-xs font-bold text-slate-900 block">{p.name}</span>
                        <span className="text-[10px] text-slate-500 font-medium">{p.audioSampleWord}</span>
                      </div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        audioService.speak(p.audioSampleWord, accent);
                      }}
                      className="p-1.5 rounded-lg bg-white border border-slate-200 group-hover:bg-blue-600 text-slate-600 group-hover:text-white transition shadow-2xs"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Words Results */}
          {matchingWords.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
                Từ vựng & Trọng âm ({matchingWords.length})
              </span>
              <div className="space-y-1.5">
                {matchingWords.map((w) => (
                  <div
                    key={w.id}
                    onClick={() => {
                      onNavigateTab('stress');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/50 cursor-pointer transition flex items-center justify-between shadow-2xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-900">{w.word}</span>
                        <span className="text-[11px] font-mono text-blue-600 font-semibold">{w.ipa_uk}</span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-medium">{w.stressPattern}</span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lessons Results */}
          {matchingLessons.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block">
                Bài học Lộ trình ({matchingLessons.length})
              </span>
              <div className="space-y-1.5">
                {matchingLessons.map((l) => (
                  <div
                    key={l.id}
                    onClick={() => {
                      onNavigateTab('curriculum');
                      onClose();
                    }}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 cursor-pointer transition flex items-center justify-between shadow-2xs"
                  >
                    <div>
                      <span className="text-xs font-bold text-slate-900">{l.title}</span>
                      <span className="text-[10px] text-slate-500 block font-medium">{l.titleVn}</span>
                    </div>
                    <BookOpen className="w-4 h-4 text-slate-400" />
                  </div>
                ))}
              </div>
            </div>
          )}

          {q && matchingPhonemes.length === 0 && matchingWords.length === 0 && matchingLessons.length === 0 && (
            <div className="text-center py-6 text-xs text-slate-500">
              Không tìm thấy kết quả phù hợp cho "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
