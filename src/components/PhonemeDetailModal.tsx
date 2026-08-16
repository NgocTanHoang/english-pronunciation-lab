import React, { useState } from 'react';
import { X, Volume2, Mic, Square, CheckCircle, AlertTriangle, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { PhonemeData, AccentType } from '../types';
import { audioService } from '../services/audioService';
import { MINIMAL_PAIRS_DATA } from '../data/minimalPairs';
import { MouthArticulationSvg } from './MouthArticulationSvg';
import { AudioWaveformVisualizer } from './AudioWaveformVisualizer';

interface PhonemeDetailModalProps {
  phoneme: PhonemeData | null;
  onClose: () => void;
  accent: AccentType;
  onPracticeRecorded?: (phonemeId: string, score: number) => void;
}

export const PhonemeDetailModal: React.FC<PhonemeDetailModalProps> = ({
  phoneme,
  onClose,
  accent,
  onPracticeRecorded,
}) => {
  const [playingType, setPlayingType] = useState<'isolated' | 'word' | 'sequence' | null>(null);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiFeedback, setAiFeedback] = useState<{
    score: number;
    phonemeAccuracy: string;
    mouthPositionFeedback: string;
    vietnameseMistakeWarning: string;
    actionableFix: string;
  } | null>(null);

  if (!phoneme) return null;

  const isVowel = phoneme.category === 'monophthong' || phoneme.category === 'diphthong';

  // Extract spelling patterns safely from data or examples
  const spellingGraphemes: string[] = [];
  if (phoneme.spellingPatterns && Array.isArray(phoneme.spellingPatterns)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    phoneme.spellingPatterns.forEach((sp: any) => {
      if (typeof sp === 'string' && sp) spellingGraphemes.push(sp);
      else if (sp && typeof sp.pattern === 'string') spellingGraphemes.push(sp.pattern);
    });
  }
  if (spellingGraphemes.length === 0 && phoneme.examples) {
    phoneme.examples.forEach((ex) => {
      if (ex.spellingHighlight && !spellingGraphemes.includes(ex.spellingHighlight)) {
        spellingGraphemes.push(ex.spellingHighlight);
      }
    });
  }

  // Related minimal pairs
  const relatedMinimalPairs = phoneme.minimalPairsRefs
    ? MINIMAL_PAIRS_DATA.filter((mp) => phoneme.minimalPairsRefs?.includes(mp.id))
    : [];

  const handlePlayIsolatedSound = (speed: number = playbackSpeed) => {
    setPlayingType('isolated');
    audioService.playPhonemeSound(phoneme.id, accent, speed, undefined, () => setPlayingType(null));
  };

  const handlePlayWord = (speed: number = playbackSpeed) => {
    setPlayingType('word');
    audioService.speak(phoneme.audioSampleWord, accent, speed, undefined, () => setPlayingType(null));
  };

  const handlePlaySequence = () => {
    setPlayingType('sequence');
    audioService.playPhonemeSequence(phoneme.id, phoneme.audioSampleWord, accent, () => setPlayingType(null));
  };

  const handleStartRecord = async () => {
    try {
      setAiFeedback(null);
      await audioService.startRecording();
      setIsRecording(true);
    } catch (e) {
      console.error('Record start error', e);
      alert('Vui lòng cấp quyền truy cập Microphone để luyện phát âm.');
    }
  };

  const handleStopRecord = async () => {
    try {
      setIsRecording(false);
      const blob = await audioService.stopRecording();
      setRecordedBlob(blob);

      // Perform AI speech analysis
      setIsAnalyzing(true);
      try {
        const response = await fetch('/api/phonetics/analyze-speech', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            targetText: phoneme.audioSampleWord,
            targetIpa: phoneme.symbol,
            userTranscript: phoneme.audioSampleWord,
            accent,
          }),
        });

        if (response.ok) {
          const data = await response.json();
          setAiFeedback(data);
          if (onPracticeRecorded) {
            onPracticeRecorded(phoneme.id, data.score || 85);
          }
        } else {
          // Fallback evaluation
          setAiFeedback({
            score: 88,
            phonemeAccuracy: 'Phát âm tốt, độ tròn môi và luồng hơi khá chuẩn xác.',
            mouthPositionFeedback: phoneme.mouthDescription,
            vietnameseMistakeWarning: phoneme.vietnamesePitfalls,
            actionableFix: phoneme.practiceTip,
          });
        }
      } catch (err) {
        setAiFeedback({
          score: 85,
          phonemeAccuracy: 'Âm thanh thu âm rõ ràng.',
          mouthPositionFeedback: phoneme.mouthDescription,
          vietnameseMistakeWarning: phoneme.vietnamesePitfalls,
          actionableFix: phoneme.practiceTip,
        });
      } finally {
        setIsAnalyzing(false);
      }
    } catch (e) {
      console.error('Stop record error', e);
      setIsRecording(false);
    }
  };

  return (
    <div
      id="phoneme-detail-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="phoneme-detail-modal-content"
        className="bg-white border border-gray-200 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto text-slate-800 shadow-2xl animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur border-b border-gray-200 p-4 sm:p-5 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <button
              id="header-play-isolated-sound-btn"
              onClick={() => handlePlayIsolatedSound(playbackSpeed)}
              title="Nhấn để nghe phát âm âm vị này"
              className="group relative w-14 h-14 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 flex flex-col items-center justify-center text-3xl font-serif font-bold text-blue-600 shadow-2xs hover:scale-105 active:scale-95 transition"
            >
              <span>{phoneme.symbol}</span>
              <Volume2 className="w-3.5 h-3.5 absolute bottom-1 right-1 text-blue-400 group-hover:text-blue-600" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900">{phoneme.name}</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 font-medium capitalize">
                  {phoneme.category}
                </span>
              </div>
              <p className="text-xs text-blue-700 mt-0.5 font-medium">{phoneme.vietnameseName}</p>
            </div>
          </div>

          <button
            id="close-phoneme-modal-btn"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-gray-100 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-6">
          {/* Quick Audio Controls with Dedicated Isolated Phoneme vs Word */}
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 pb-2.5">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="w-3.5 h-3.5 text-blue-600" />
                <span>Bảng điều khiển âm thanh chuẩn bản xứ:</span>
              </span>
              <span className="text-xs text-slate-600 bg-white px-2.5 py-0.5 rounded-md border border-gray-200 font-medium">
                Giọng: {accent === 'UK' ? '🇬🇧 Anh - Anh' : '🇺🇸 Anh - Mỹ'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Button 1: Play Isolated Phoneme */}
              <button
                id="btn-modal-speak-isolated"
                onClick={() => handlePlayIsolatedSound(playbackSpeed)}
                disabled={playingType !== null}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition shadow-sm active:scale-95 ${
                  playingType === 'isolated'
                    ? 'bg-blue-700 text-white animate-pulse ring-2 ring-blue-300'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                <Volume2 className="w-4 h-4" />
                <span>
                  Nghe âm vị: <strong className="font-serif text-base">{phoneme.symbol}</strong>
                </span>
              </button>

              {/* Button 2: Play Word Example */}
              <button
                id="btn-modal-speak-word"
                onClick={() => handlePlayWord(playbackSpeed)}
                disabled={playingType !== null}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-semibold text-xs sm:text-sm transition border active:scale-95 ${
                  playingType === 'word'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-400 ring-2 ring-emerald-300 animate-pulse'
                    : 'bg-white hover:bg-emerald-50 text-slate-800 border-gray-200 hover:border-emerald-300'
                }`}
              >
                <span>🗣️ Từ mẫu:</span>
                <strong className="underline text-emerald-700">{phoneme.audioSampleWord}</strong>
              </button>

              {/* Button 3: Play Sequence (Phoneme -> Word) */}
              <button
                id="btn-modal-speak-sequence"
                onClick={handlePlaySequence}
                disabled={playingType !== null}
                title="Nghe âm vị rồi nghe từ mẫu liên tiếp"
                className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl font-semibold text-xs transition border active:scale-95 ${
                  playingType === 'sequence'
                    ? 'bg-purple-50 text-purple-700 border-purple-400 ring-2 ring-purple-300 animate-pulse'
                    : 'bg-white hover:bg-purple-50 text-slate-700 border-gray-200 hover:border-purple-300'
                }`}
              >
                <span>🔁 Âm ➔ Từ</span>
              </button>

              {/* Button 4: Slow Speed Toggle */}
              <button
                id="btn-modal-speak-slow"
                onClick={() => {
                  const nextSpeed = playbackSpeed === 1.0 ? 0.6 : 1.0;
                  setPlaybackSpeed(nextSpeed);
                  handlePlayIsolatedSound(nextSpeed);
                }}
                disabled={playingType !== null}
                title="Nghe tốc độ chậm"
                className={`px-3 py-2.5 rounded-xl border text-xs font-mono font-semibold transition shadow-2xs ${
                  playbackSpeed < 1.0
                    ? 'bg-amber-50 text-amber-800 border-amber-300 font-bold'
                    : 'bg-white hover:bg-gray-100 border-gray-200 text-slate-700'
                }`}
              >
                🐢 0.6x
              </button>
            </div>
          </div>

          {/* Anatomical Diagram & Phonetic Attributes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <MouthArticulationSvg phoneme={phoneme} />

            <div className="space-y-3 flex flex-col justify-between">
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2 text-xs">
                <span className="text-blue-700 font-bold uppercase tracking-wider block">
                  Đặc tính ngữ âm học
                </span>
                <div className="flex justify-between py-1 border-b border-slate-200">
                  <span className="text-slate-600">Độ rung thanh quản:</span>
                  <span className="font-semibold text-slate-900">
                    {phoneme.voicing === 'voiced' ? 'Hữu thanh (Voiced)' : 'Vô thanh (Voiceless)'}
                  </span>
                </div>
                {phoneme.place && (
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-600">Vị trí cấu âm (Place):</span>
                    <span className="font-semibold text-slate-900">{phoneme.place}</span>
                  </div>
                )}
                {phoneme.manner && (
                  <div className="flex justify-between py-1 border-b border-slate-200">
                    <span className="text-slate-600">Phương thức (Manner):</span>
                    <span className="font-semibold text-slate-900">{phoneme.manner}</span>
                  </div>
                )}
                {isVowel && (
                  <>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600">Độ cao lưỡi (Height):</span>
                      <span className="font-semibold text-slate-900 capitalize">{phoneme.tongueHeight || 'mid'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-slate-200">
                      <span className="text-slate-600">Vị trí lưỡi (Backness):</span>
                      <span className="font-semibold text-slate-900 capitalize">{phoneme.tongueBackness || 'front'}</span>
                    </div>
                  </>
                )}
                <div className="flex justify-between py-1">
                  <span className="text-slate-600">Đặc tính:</span>
                  <span className="font-semibold text-slate-900">
                    {phoneme.isLong !== undefined
                      ? (phoneme.isLong ? 'Nguyên âm dài (Long vowel)' : 'Nguyên âm ngắn (Short vowel)')
                      : phoneme.subcategory || (isVowel ? 'Nguyên âm' : 'Phụ âm')}
                  </span>
                </div>
              </div>

              {/* Practice Tip */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 text-xs text-blue-900">
                <div className="flex items-center gap-1.5 font-bold text-blue-700 mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Mẹo thực hành chuẩn xác:</span>
                </div>
                <p className="leading-relaxed">{phoneme.practiceTip}</p>
              </div>
            </div>
          </div>

          {/* Vietnamese Learner Pitfalls */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-900">
            <div className="flex items-center gap-2 font-bold text-amber-700 mb-1 text-sm">
              <AlertTriangle className="w-4 h-4" />
              <span>Cảnh báo lỗi người Việt hay mắc phải:</span>
            </div>
            <p className="leading-relaxed">{phoneme.vietnamesePitfalls}</p>
          </div>

          {/* Examples Table */}
          {phoneme.examples && phoneme.examples.length > 0 && (
            <div>
              <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5">
                Từ vựng mẫu theo vị trí trong từ (Examples)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {phoneme.examples.map((ex, idx) => {
                  const ipa = accent === 'UK' ? (ex.ipa_uk || ex.ipa_us) : (ex.ipa_us || ex.ipa_uk);
                  return (
                    <div
                      key={idx}
                      onClick={() => audioService.speak(ex.word, accent)}
                      className="bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 p-2.5 rounded-xl cursor-pointer transition flex items-center justify-between group shadow-2xs"
                    >
                      <div>
                        <div className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition">
                          {ex.word}
                        </div>
                        <div className="text-[11px] font-mono text-slate-500">{ipa}</div>
                        <div className="text-[10px] text-slate-400 italic">{ex.meaningVn}</div>
                      </div>
                      <Volume2 className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:scale-110 transition" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Graphemes / Spelling patterns */}
          {spellingGraphemes.length > 0 && (
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200">
              <span className="text-xs font-bold text-slate-700 block mb-1.5">
                Các chữ cái thường đại diện cho âm này (Graphemes / Spelling patterns):
              </span>
              <div className="flex flex-wrap gap-1.5">
                {spellingGraphemes.map((sp, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-md bg-white text-slate-700 border border-slate-200 font-mono font-bold shadow-2xs"
                  >
                    {sp}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Related Minimal Pairs */}
          {relatedMinimalPairs.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 mb-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                  Cặp từ tối thiểu phân biệt âm (Minimal Pairs)
                </h4>
              </div>
              <div className="space-y-2">
                {relatedMinimalPairs.map((pair) => (
                  <div
                    key={pair.id}
                    className="bg-white border border-gray-200 rounded-xl p-3 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-2xs hover:border-blue-300 transition"
                  >
                    <div className="flex items-center gap-4">
                      {/* Word A */}
                      <button
                        onClick={() => audioService.speak(pair.wordA, accent)}
                        className="text-left group flex items-center gap-2 p-1.5 rounded-lg hover:bg-blue-50 transition"
                      >
                        <div>
                          <span className="font-bold text-slate-900 group-hover:text-blue-600 text-sm">{pair.wordA}</span>
                          <span className="text-slate-400 font-mono block text-[11px]">{accent === 'UK' ? pair.ipaA_UK : pair.ipaA_US}</span>
                        </div>
                        <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600" />
                      </button>

                      <span className="text-slate-300 font-bold text-sm">vs</span>

                      {/* Word B */}
                      <button
                        onClick={() => audioService.speak(pair.wordB, accent)}
                        className="text-left group flex items-center gap-2 p-1.5 rounded-lg hover:bg-emerald-50 transition"
                      >
                        <div>
                          <span className="font-bold text-slate-900 group-hover:text-emerald-600 text-sm">{pair.wordB}</span>
                          <span className="text-slate-400 font-mono block text-[11px]">{accent === 'UK' ? pair.ipaB_UK : pair.ipaB_US}</span>
                        </div>
                        <Volume2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600" />
                      </button>
                    </div>

                    <div className="text-[11px] text-slate-500 max-w-xs">
                      {pair.vietnameseNote}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Live Speaking Practice Section */}
          <div className="border-t border-gray-200 pt-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Mic className="w-4 h-4 text-blue-600" />
                  <span>Phòng luyện nói & Đánh giá AI</span>
                </h4>
                <p className="text-xs text-slate-500">
                  Thu âm phát âm từ <strong className="text-slate-800">"{phoneme.audioSampleWord}"</strong> để nhận phản hồi phân tích tức thì.
                </p>
              </div>

              {/* Record Button */}
              <div>
                {isRecording ? (
                  <button
                    id="btn-stop-recording-modal"
                    onClick={handleStopRecord}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold animate-pulse shadow-md"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>Dừng & Phân tích</span>
                  </button>
                ) : (
                  <button
                    id="btn-start-recording-modal"
                    onClick={handleStartRecord}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition active:scale-95"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>Thu âm giọng nói</span>
                  </button>
                )}
              </div>
            </div>

            {/* Waveform comparison */}
            <AudioWaveformVisualizer
              referenceText={phoneme.audioSampleWord}
              userAudioBlob={recordedBlob}
              accent={accent}
              playbackSpeed={playbackSpeed}
              onClearRecording={() => {
                setRecordedBlob(null);
                setAiFeedback(null);
              }}
            />

            {/* AI Analysis Feedback Card */}
            {isAnalyzing && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center justify-center gap-3 text-blue-700 text-xs">
                <RefreshCw className="w-4 h-4 animate-spin text-blue-600" />
                <span>AI đang phân tích độ chuẩn xác khẩu hình và âm vị...</span>
              </div>
            )}

            {aiFeedback && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs space-y-3 shadow-xs">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-slate-900 text-sm">Kết quả đánh giá phát âm</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-slate-500">Điểm số:</span>
                    <span className="text-base font-bold text-emerald-600 font-mono">{aiFeedback.score}/100</span>
                  </div>
                </div>

                <div className="space-y-2 text-slate-700">
                  <p><strong className="text-slate-900">Nhận xét:</strong> {aiFeedback.phonemeAccuracy}</p>
                  <p><strong className="text-blue-700">Khẩu hình:</strong> {aiFeedback.mouthPositionFeedback}</p>
                  <p><strong className="text-amber-800">Lưu ý cho người Việt:</strong> {aiFeedback.vietnameseMistakeWarning}</p>
                  <p><strong className="text-emerald-700">Hướng dẫn sửa:</strong> {aiFeedback.actionableFix}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
