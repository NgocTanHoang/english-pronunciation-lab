import React, { useState } from 'react';
import { BookOpen, CheckCircle, Clock, Award, ChevronRight, ArrowLeft, Sparkles, Volume2 } from 'lucide-react';
import { Lesson, AccentType } from '../types';
import { LESSONS_DATA } from '../data/lessons';
import { QuizEngine } from './QuizEngine';
import { storageService } from '../services/storageService';
import { audioService } from '../services/audioService';

interface LessonViewerProps {
  accent: AccentType;
  onLessonFinished?: (lessonId: string, score: number) => void;
}

export const LessonViewer: React.FC<LessonViewerProps> = ({ accent, onLessonFinished }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [completedLessonMap, setCompletedLessonMap] = useState<Record<string, { score: number }>>(() => {
    return storageService.getProgress().completedLessons || {};
  });

  const handleSelectLesson = (lesson: Lesson) => {
    setSelectedLesson(lesson);
    setShowQuiz(false);
  };

  const handleQuizComplete = (score: number) => {
    if (!selectedLesson) return;
    const updated = storageService.markLessonComplete(selectedLesson.id, score);
    setCompletedLessonMap({ ...updated.completedLessons });
    if (onLessonFinished) {
      onLessonFinished(selectedLesson.id, score);
    }
  };

  return (
    <div id="lesson-viewer" className="space-y-6">
      {/* If a lesson is selected */}
      {selectedLesson ? (
        <div className="space-y-6">
          {/* Top Return Breadcrumb */}
          <div className="flex items-center justify-between">
            <button
              id="btn-back-to-curriculum"
              onClick={() => setSelectedLesson(null)}
              className="flex items-center gap-2 text-xs font-bold text-blue-700 hover:text-blue-800 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Quay lại danh sách lộ trình</span>
            </button>

            <span className="text-xs px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-mono font-semibold border border-slate-200">
              {selectedLesson.levelTitle}
            </span>
          </div>

          {/* Lesson Header */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                {selectedLesson.category.toUpperCase()}
              </span>
              <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{selectedLesson.durationMin} phút</span>
              </span>
            </div>

            <h2 className="text-2xl font-bold font-serif text-slate-900">{selectedLesson.title}</h2>
            <p className="text-sm text-blue-700 font-semibold">{selectedLesson.titleVn}</p>
            <p className="text-xs text-slate-500 leading-relaxed font-medium">{selectedLesson.descriptionVn}</p>

            {/* Objectives */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 mt-4 text-xs">
              <span className="text-blue-700 font-bold block uppercase tracking-wider">
                Mục tiêu bài học (Learning Objectives):
              </span>
              <ul className="space-y-1.5 text-slate-700 font-medium">
                {selectedLesson.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-600 font-bold">✓</span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Lesson Content or Quiz Toggle */}
          {!showQuiz ? (
            <div className="space-y-6">
              {/* Sections Breakdown */}
              {selectedLesson.sections.map((sec) => (
                <div
                  key={sec.id}
                  className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs space-y-4 text-slate-800"
                >
                  <h3 className="text-lg font-bold text-slate-900 border-b border-gray-200 pb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-600" />
                    <span>{sec.title}</span>
                  </h3>

                  {/* Formatted Markdown-like Content */}
                  <div className="text-xs sm:text-sm text-slate-700 leading-relaxed space-y-3 whitespace-pre-line font-medium">
                    {sec.contentMarkdown}
                  </div>

                  {/* Key Takeaways */}
                  {sec.keyPoints && sec.keyPoints.length > 0 && (
                    <div className="bg-blue-50/60 border border-blue-200 p-3.5 rounded-xl space-y-1.5 text-xs text-slate-800">
                      <strong className="text-blue-700 block font-bold">📌 Điểm mấu chốt cần nhớ:</strong>
                      <ul className="list-disc list-inside space-y-1 font-medium text-slate-700">
                        {sec.keyPoints.map((kp, idx) => (
                          <li key={idx}>{kp}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}

              {/* Start Quiz Call-to-Action */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 text-center space-y-4 shadow-2xs">
                <div className="w-12 h-12 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-2xs">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900">Kiểm tra & Củng cố kiến thức</h4>
                  <p className="text-xs text-slate-500 mt-1 font-medium">
                    Làm bài trắc nghiệm {selectedLesson.quiz.length} câu để kiểm tra mức độ nắm vững bài học.
                  </p>
                </div>
                <button
                  id="btn-start-lesson-quiz"
                  onClick={() => setShowQuiz(true)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-bold text-xs rounded-xl transition shadow-2xs inline-flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Bắt đầu bài kiểm tra</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setShowQuiz(false)}
                  className="text-xs text-slate-600 hover:text-slate-900 font-semibold transition"
                >
                  ← Đọc lại lý thuyết bài học
                </button>
              </div>

              <QuizEngine
                questions={selectedLesson.quiz}
                accent={accent}
                onComplete={handleQuizComplete}
                onExit={() => setSelectedLesson(null)}
              />
            </div>
          )}
        </div>
      ) : (
        /* Curriculum Overview Grid */
        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xl font-bold text-slate-900">Lộ trình Phát âm Toàn diện (Curriculum Levels)</h2>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-semibold">
                11 Cấp độ EdTech
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Khóa học được thiết kế bài bản từ bản chất âm thanh, hệ thống IPA, các quy tắc đuôi -s/-ed, trọng âm, giảm nguyên âm đến ngữ điệu câu.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {LESSONS_DATA.map((lesson) => {
              const comp = completedLessonMap[lesson.id];
              const isDone = !!comp;

              return (
                <div
                  key={lesson.id}
                  onClick={() => handleSelectLesson(lesson)}
                  className={`group bg-white border hover:border-blue-400 rounded-2xl p-5 cursor-pointer transition flex flex-col justify-between shadow-2xs ${
                    isDone ? 'border-emerald-300 bg-emerald-50/20' : 'border-gray-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold text-blue-700">
                        {lesson.levelTitle}
                      </span>
                      <div className="flex items-center gap-2">
                        {isDone ? (
                          <span className="flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                            <CheckCircle className="w-3 h-3" /> {comp.score}%
                          </span>
                        ) : (
                          <span className="text-[11px] text-slate-500 font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {lesson.durationMin}p
                          </span>
                        )}
                      </div>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-blue-700/90 mt-0.5 font-semibold">{lesson.titleVn}</p>
                    <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed font-medium">
                      {lesson.descriptionVn}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-4 mt-4 border-t border-gray-200 text-xs">
                    <div className="flex flex-wrap gap-1">
                      {lesson.tags.map((t, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium border border-slate-200">
                          {t}
                        </span>
                      ))}
                    </div>
                    <span className="flex items-center gap-1 font-bold text-blue-700 group-hover:translate-x-1 transition">
                      <span>Vào học</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
