import React, { useState } from 'react';
import { Volume2, Zap, Radio, Music, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AccentType } from '../types';
import { CONNECTED_SPEECH_EXAMPLES, WEAK_FORMS_DATA, INTONATION_PATTERNS } from '../data/connectedSpeech';
import { audioService } from '../services/audioService';
import { PitchContourSvg } from './PitchContourSvg';

interface ConnectedSpeechStudioProps {
  accent: AccentType;
}

export const ConnectedSpeechStudio: React.FC<ConnectedSpeechStudioProps> = ({ accent }) => {
  const [subTab, setSubTab] = useState<'linking' | 'weak-forms' | 'intonation'>('linking');

  return (
    <div id="connected-speech-studio" className="space-y-6">
      {/* Navigation Header */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-6 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900">Âm thanh trong Luồng giao tiếp (Connected Speech & Flow)</h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              Natural Fluency
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Làm chủ các quy luật nối âm, dạng yếu của từ chức năng (Weak Forms) và đường cao độ ngữ điệu câu.
          </p>
        </div>

        {/* Sub-tabs */}
        <div className="bg-slate-100 p-1 rounded-xl border border-slate-200 flex items-center gap-1 text-xs">
          <button
            id="subtab-linking"
            onClick={() => setSubTab('linking')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition ${
              subTab === 'linking' ? 'bg-white text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Nối âm & Nuốt âm</span>
          </button>

          <button
            id="subtab-weak-forms"
            onClick={() => setSubTab('weak-forms')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition ${
              subTab === 'weak-forms' ? 'bg-white text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Radio className="w-3.5 h-3.5" />
            <span>Weak Forms (Dạng yếu)</span>
          </button>

          <button
            id="subtab-intonation"
            onClick={() => setSubTab('intonation')}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-medium transition ${
              subTab === 'intonation' ? 'bg-white text-blue-700 shadow-2xs font-bold' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>Ngữ điệu & Cao độ</span>
          </button>
        </div>
      </div>

      {/* ================= TAB 1: LINKING, ASSIMILATION & ELISION ================= */}
      {subTab === 'linking' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CONNECTED_SPEECH_EXAMPLES.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 hover:border-blue-300 rounded-2xl p-5 shadow-2xs space-y-4 transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    {item.type.toUpperCase()}
                  </span>
                  <button
                    id={`btn-play-phrase-${item.id}`}
                    onClick={() => audioService.speak(item.phrase, accent, 0.9)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white text-xs font-semibold rounded-lg transition shadow-2xs"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Nghe nối âm</span>
                  </button>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">{item.phrase}</h3>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">{item.titleVn}</p>
                </div>

                {/* Compare Citation vs Connected */}
                <div className="grid grid-cols-2 gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[11px] mb-1 font-medium">Đọc từng từ rời rạc:</span>
                    <span className="font-mono text-slate-700 font-bold">{item.citationIPA}</span>
                  </div>
                  <div>
                    <span className="text-blue-700 font-bold block text-[11px] mb-1">Nối âm tự nhiên:</span>
                    <span className="font-mono text-emerald-600 font-bold">{item.connectedIPA}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <p className="text-slate-700 leading-relaxed font-medium">
                    <strong className="text-slate-900">Quy luật:</strong> {item.ruleExplanation}
                  </p>
                  <div className="bg-blue-50/60 border border-blue-200 p-2.5 rounded-lg text-slate-800">
                    <strong className="text-blue-700">💡 Mẹo phát âm:</strong> {item.vietnameseTip}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 2: WEAK FORMS LABORATORY ================= */}
      {subTab === 'weak-forms' && (
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Bản chất Dạng mạnh (Strong Form) vs Dạng yếu (Weak Form)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Trong tiếng Anh, các <strong>từ chức năng (Function Words)</strong> như <em>to, for, and, of, can, have, was, were...</em> chỉ mang chức năng ngữ pháp. Trong 95% trường hợp giao tiếp tự nhiên, người bản xứ <strong>hạ giọng và biến nguyên âm thành âm Schwa /ə/</strong> để dồn năng lượng vào các từ nội dung chính (Content Words).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {WEAK_FORMS_DATA.map((wf, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xl font-extrabold font-serif text-blue-600">{wf.word}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200 font-semibold">
                      {wf.partOfSpeech}
                    </span>
                  </div>

                  {/* Contrast Cards */}
                  <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-xs mb-2">
                    <div>
                      <span className="text-[10px] text-slate-500 block font-medium">Strong Form:</span>
                      <span className="font-mono text-rose-700 font-bold">{wf.strongIPA}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-emerald-700 font-bold block">Weak Form (95%):</span>
                      <span className="font-mono text-emerald-600 font-bold">{wf.weakIPA}</span>
                    </div>
                  </div>

                  {/* Audio sentence examples */}
                  <div className="space-y-1.5 text-xs">
                    <div
                      onClick={() => audioService.speak(wf.weakAudioExample, accent)}
                      className="p-2 rounded-lg bg-slate-50 hover:bg-blue-50/50 border border-slate-200 cursor-pointer transition flex items-center justify-between group shadow-2xs"
                    >
                      <span className="text-slate-800 group-hover:text-blue-700 transition text-[11px] font-medium">
                        "{wf.weakAudioExample}"
                      </span>
                      <Volume2 className="w-3.5 h-3.5 text-blue-600 shrink-0 ml-1" />
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-slate-500 pt-2 border-t border-gray-200 leading-snug font-medium">
                  {wf.explanationVn}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= TAB 3: INTONATION & PITCH CURVES ================= */}
      {subTab === 'intonation' && (
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-2xs">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              Hệ thống Ngữ điệu câu & Biểu đồ Cao độ (Intonation & Pitch Contours)
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">
              Ngữ điệu thể hiện thái độ, cảm xúc và cấu trúc ngữ pháp. Nhấn nút nghe để quan sát đường pitch cao độ và nghe âm thanh mô phỏng.
            </p>
          </div>

          <div className="space-y-6">
            {INTONATION_PATTERNS.map((p) => (
              <div key={p.id} className="space-y-3">
                <div className="border-b border-gray-200 pb-1">
                  <h4 className="text-base font-bold text-slate-900">{p.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">{p.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {p.examples.map((ex, i) => (
                    <PitchContourSvg
                      key={i}
                      pattern={p.contour}
                      sentence={ex.sentence}
                      ipa={ex.ipa}
                      context={ex.context}
                      pitchPoints={ex.pitchPoints}
                      accent={accent}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
