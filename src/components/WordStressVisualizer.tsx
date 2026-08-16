import React, { useState } from 'react';
import { Search, Volume2, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { WordPhonetics, AccentType } from '../types';
import { WORD_BANK } from '../data/wordBank';
import { audioService } from '../services/audioService';

interface WordStressVisualizerProps {
  accent: AccentType;
}

export const WordStressVisualizer: React.FC<WordStressVisualizerProps> = ({ accent }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentWord, setCurrentWord] = useState<WordPhonetics>(WORD_BANK[0]); // default 'development'
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0);

  const handleSelectPredefined = (w: WordPhonetics) => {
    setCurrentWord(w);
    setSearchTerm('');
    setErrorMessage('');
  };

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchTerm.trim().toLowerCase();
    if (!query) return;

    // Check local word bank first
    const localMatch = WORD_BANK.find((w) => w.word.toLowerCase() === query);
    if (localMatch) {
      setCurrentWord(localMatch);
      setErrorMessage('');
      return;
    }

    // Query backend AI endpoint for dynamic phonetic analysis
    setIsLoading(true);
    setErrorMessage('');
    try {
      const res = await fetch(`/api/phonetics/lookup?word=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        setCurrentWord(data);
      } else {
        setErrorMessage('Không tìm thấy phiên âm chi tiết. Hãy thử từ vựng thông dụng khác.');
      }
    } catch (err) {
      console.warn('Lookup error', err);
      setErrorMessage('Lỗi kết nối khi phân tích từ. Đang sử dụng cơ sở dữ liệu mẫu.');
    } finally {
      setIsLoading(false);
    }
  };

  const playWord = (speed: number = playbackSpeed) => {
    audioService.speak(currentWord.word, accent, speed);
  };

  return (
    <div id="word-stress-visualizer" className="space-y-6">
      {/* Header & Search Bar */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-2xs">
        <div className="flex items-center gap-2 mb-2">
          <h2 className="text-xl font-bold text-slate-900">Phân tích Trọng âm & Âm tiết (Word Stress & Syllables)</h2>
          <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
            Syllable Studio
          </span>
        </div>
        <p className="text-xs text-slate-500 mb-4 font-medium">
          Nhập bất kỳ từ tiếng Anh nào hoặc chọn các từ bẫy trọng âm kinh điển để xem phân tách Onset - Nucleus - Coda, trọng âm chính/phụ và các vùng giảm âm Schwa.
        </p>

        {/* Search input */}
        <form onSubmit={handleLookup} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="input-word-search"
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Nhập từ cần phân tích trọng âm (e.g. photography, comfortable, chocolate)..."
              className="w-full bg-slate-50 border border-slate-200 focus:border-blue-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition font-medium"
            />
          </div>
          <button
            id="btn-search-word"
            type="submit"
            disabled={isLoading}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 active:scale-95 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition flex items-center gap-2 shadow-2xs"
          >
            {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            <span>Phân tích</span>
          </button>
        </form>

        {errorMessage && (
          <p className="text-xs text-rose-600 mt-2 flex items-center gap-1.5 font-medium">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>{errorMessage}</span>
          </p>
        )}

        {/* Quick word bank chips */}
        <div className="flex items-center gap-2 mt-4 flex-wrap">
          <span className="text-xs text-slate-500 font-semibold">Từ bẫy kinh điển:</span>
          {WORD_BANK.map((w) => (
            <button
              key={w.id}
              onClick={() => handleSelectPredefined(w)}
              className={`text-xs px-2.5 py-1 rounded-lg border transition font-mono ${
                currentWord.word === w.word
                  ? 'bg-blue-600 text-white border-blue-600 shadow-2xs font-bold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 font-medium'
              }`}
            >
              {w.word}
            </button>
          ))}
        </div>
      </div>

      {/* Main Analysis Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-6">
        {/* Word Title & Pronunciation Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 pb-5">
          <div>
            <div className="flex items-center gap-3">
              <h3 className="text-3xl font-extrabold font-serif text-slate-900 tracking-tight">{currentWord.word}</h3>
              <span className="text-xs px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                {currentWord.syllables.length} Âm tiết (Syllables)
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-xs">
              <span className="text-slate-500 font-medium">
                🇬🇧 UK:{' '}
                <strong className="text-blue-700 font-mono text-sm">{currentWord.ipa_uk}</strong>
              </span>
              <span className="text-slate-500 font-medium">
                🇺🇸 US:{' '}
                <strong className="text-emerald-700 font-mono text-sm">{currentWord.ipa_us}</strong>
              </span>
              {currentWord.meaning && (
                <span className="text-slate-600 font-medium italic">({currentWord.meaning})</span>
              )}
            </div>
          </div>

          {/* Audio trigger controls */}
          <div className="flex items-center gap-2">
            <button
              id="btn-play-word-normal"
              onClick={() => playWord(1.0)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs rounded-xl transition shadow-2xs"
            >
              <Volume2 className="w-4 h-4" />
              <span>Nghe chuẩn ({accent})</span>
            </button>
            <button
              id="btn-play-word-slow"
              onClick={() => playWord(0.6)}
              className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-mono text-xs rounded-xl transition font-semibold"
            >
              🐢 0.6x
            </button>
          </div>
        </div>

        {/* Syllable Blocks Display */}
        <div>
          <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block mb-3">
            Cấu trúc từng âm tiết (Onset - Nucleus - Coda) & Trọng âm
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {currentWord.syllables.map((syl, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-xl border flex flex-col justify-between transition relative overflow-hidden ${
                  syl.isStressed
                    ? 'bg-blue-50/70 border-blue-400 shadow-2xs ring-1 ring-blue-300'
                    : syl.isSecondaryStressed
                    ? 'bg-indigo-50/60 border-indigo-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                {/* Syllable Header Badge */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] text-slate-500 font-mono font-medium">Âm tiết #{idx + 1}</span>
                  {syl.isStressed ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-600 text-white shadow-2xs">
                      ˈ Trọng âm chính
                    </span>
                  ) : syl.isSecondaryStressed ? (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200">
                      ˌ Trọng âm phụ
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 font-medium">Unstressed</span>
                  )}
                </div>

                {/* Syllable text & IPA */}
                <div className="py-2 text-center">
                  <div
                    className={`text-xl font-bold font-mono ${
                      syl.isStressed ? 'text-blue-700 text-2xl scale-110' : 'text-slate-800'
                    }`}
                  >
                    {syl.text}
                  </div>
                  <div className="text-xs font-mono text-slate-500 mt-0.5 font-medium">/{syl.ipa}/</div>
                </div>

                {/* Syllable Internal Anatomy (Onset - Nucleus - Coda) */}
                <div className="border-t border-slate-200 pt-2 mt-2 grid grid-cols-3 gap-1 text-center text-[10px]">
                  <div>
                    <span className="text-slate-500 block font-medium">Onset</span>
                    <span className="font-mono text-slate-800 font-semibold">{syl.onset || '—'}</span>
                  </div>
                  <div>
                    <span className="text-blue-700 font-bold block">Nucleus</span>
                    <span className="font-mono text-blue-700 font-bold">{syl.nucleus}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block font-medium">Coda</span>
                    <span className="font-mono text-slate-800 font-semibold">{syl.coda || '—'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Word Insights: Stress Pattern, Schwa reduction, Final consonants */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-600" />
              <span>Quy luật trọng âm (Stress Pattern)</span>
            </h4>
            <p className="text-slate-700 font-medium">{currentWord.stressPattern}</p>

            {currentWord.weakVowels && currentWord.weakVowels.length > 0 && (
              <div className="pt-2 border-t border-slate-200">
                <span className="text-slate-500 block mb-1 font-medium">Vùng giảm nguyên âm Schwa (/ə/):</span>
                <div className="flex flex-wrap gap-1">
                  {currentWord.weakVowels.map((w, i) => (
                    <span key={i} className="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-mono text-[11px] font-semibold border border-blue-200">
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600" />
              <span>Phụ âm kết thúc (Final Consonants)</span>
            </h4>
            <p className="text-slate-700 font-medium">
              {currentWord.finalConsonants && currentWord.finalConsonants.length > 0
                ? `Âm cuối: ${currentWord.finalConsonants.join(', ')} (Cần bật dứt khoát, không được nuốt âm).`
                : 'Từ này kết thúc bằng nguyên âm mở.'}
            </p>

            {currentWord.commonMistakesVN && (
              <div className="pt-2 border-t border-slate-200 text-amber-800 font-medium">
                <strong className="text-amber-700">⚠️ Lỗi người Việt thường gặp: </strong>
                {currentWord.commonMistakesVN}
              </div>
            )}
          </div>
        </div>

        {/* Example sentence */}
        {currentWord.exampleSentence && (
          <div className="bg-blue-50/60 border border-blue-200 rounded-xl p-3.5 flex items-center justify-between gap-3 text-xs">
            <div>
              <span className="text-blue-700 font-bold block mb-0.5">Ví dụ trong ngữ cảnh câu:</span>
              <p className="text-slate-800 italic font-medium">"{currentWord.exampleSentence}"</p>
            </div>
            <button
              id="btn-play-sentence-example"
              onClick={() => audioService.speak(currentWord.exampleSentence!, accent)}
              className="p-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition shrink-0 shadow-2xs"
              title="Nghe cả câu"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
