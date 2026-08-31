import React from 'react';
import { Hash } from 'lucide-react';
import { Question, AppMode } from '../types';

interface QuestionNavigatorProps {
  questions: Question[];
  userAnswers: Record<string, string[]>;
  isSubmitted: boolean;
  mode?: AppMode;
  onScrollToQuestion: (qId: string) => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  questions,
  userAnswers,
  isSubmitted,
  mode = 'exam',
  onScrollToQuestion,
}) => {
  const total = questions.length;
  let answeredCount = 0;
  let correctCount = 0;
  let wrongCount = 0;

  questions.forEach((q) => {
    const userAns = (userAnswers[q.id] || []).sort().join('');
    const realAns = [...q.answers].sort().join('');
    if (userAns.length > 0) {
      answeredCount++;
      if (userAns === realAns) correctCount++;
      else wrongCount++;
    }
  });

  const progressPercent = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

  // Work items definitions for grouping
  const workItems = [
    { id: 'sec1', code: '01', title: 'Work item 01: 電腦概論', color: 'blue' },
    { id: 'sec2', code: '02', title: 'Work item 02: 應用軟體使用', color: 'emerald' },
    { id: 'sec3', code: '03', title: 'Work item 03: 系統軟體使用', color: 'amber' },
    { id: 'sec4', code: '04', title: 'Work item 04: 資訊安全', color: 'rose' },
  ];

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 sticky top-6">
      {/* Header & Progress */}
      <div className="mb-4">
        <div className="flex items-center justify-between text-sm font-bold text-slate-800 mb-2">
          <span className="flex items-center gap-1.5">
            <Hash className="w-4 h-4 text-blue-600" />
            <span>Tiến độ làm bài</span>
          </span>
          <span className="text-blue-600 font-mono">
            {answeredCount} / {total} ({progressPercent}%)
          </span>
        </div>

        {/* Progress bar */}
        <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-blue-600 transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 gap-2 text-[11px] font-medium text-slate-600 mb-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-blue-500 shrink-0"></span>
          <span>Đã chọn ({answeredCount})</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-slate-100 border border-slate-300 shrink-0"></span>
          <span>Chưa làm ({total - answeredCount})</span>
        </div>
        {isSubmitted && (
          <>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-500 shrink-0"></span>
              <span>Đúng ({correctCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-rose-500 shrink-0"></span>
              <span>Sai ({wrongCount})</span>
            </div>
          </>
        )}
      </div>

      {/* Grid of question buttons */}
      <div className="max-h-[460px] overflow-y-auto pr-1 space-y-4 scrollbar-thin">
        {mode === 'review' ? (
          // In Review Mode: Group strictly by Work item 01, 02, 03, 04, and sub-divide Single vs Multiple
          workItems.map((wi) => {
            const secQuestions = questions.filter((q) => q.sectionId === wi.id);
            if (secQuestions.length === 0) return null;

            const singleQuestions = secQuestions.filter((q) => q.type === 'single');
            const multiQuestions = secQuestions.filter((q) => q.type === 'multiple');

            return (
              <div key={wi.id} className="space-y-2.5 pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                {/* Work Item Header */}
                <div
                  className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1.5 rounded-lg flex items-center justify-between border shadow-2xs ${
                    wi.id === 'sec1'
                      ? 'bg-blue-50 text-blue-900 border-blue-200'
                      : wi.id === 'sec2'
                      ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                      : wi.id === 'sec3'
                      ? 'bg-amber-50 text-amber-900 border-amber-200'
                      : 'bg-rose-50 text-rose-900 border-rose-200'
                  }`}
                >
                  <span className="font-extrabold">Work item {wi.code}</span>
                  <span className="font-mono text-[10px] opacity-80">{secQuestions.length} câu</span>
                </div>

                {/* Sub-group 1: Single choice */}
                {singleQuestions.length > 0 && (
                  <div className="space-y-1 pl-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-500">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        單選題 (Chọn 1)
                      </span>
                      <span className="font-mono text-slate-400">{singleQuestions.length} câu</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {singleQuestions.map((q) => {
                        const globalIdx = questions.findIndex((item) => item.id === q.id);
                        const isAnswered = (userAnswers[q.id] || []).length > 0;

                        let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

                        if (isSubmitted) {
                          const userAns = (userAnswers[q.id] || []).sort().join('');
                          const realAns = [...q.answers].sort().join('');
                          if (userAns.length > 0) {
                            if (userAns === realAns) {
                              btnClass = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                            } else {
                              btnClass = 'bg-rose-500 text-white border-rose-600 font-bold';
                            }
                          } else {
                            btnClass = 'bg-slate-100 text-slate-400 border-slate-200 line-through';
                          }
                        } else {
                          if (isAnswered) {
                            btnClass = 'bg-blue-600 text-white border-blue-700 font-bold shadow-xs';
                          }
                        }

                        return (
                          <button
                            key={q.id}
                            onClick={() => onScrollToQuestion(q.id)}
                            className={`relative aspect-square rounded-lg border text-xs font-semibold flex items-center justify-center transition active:scale-95 cursor-pointer ${btnClass}`}
                            title={`Câu ${globalIdx + 1} (單選 #${q.number}): ${q.sectionName}`}
                          >
                            <span>{globalIdx + 1}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Sub-group 2: Multiple choice (Phức chọn) */}
                {multiQuestions.length > 0 && (
                  <div className="space-y-1 pl-1 pt-1">
                    <div className="flex items-center justify-between text-[10px] font-bold text-amber-800 bg-amber-50/80 px-1.5 py-0.5 rounded border border-amber-200">
                      <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                        複選題 (Chọn nhiều)
                      </span>
                      <span className="font-mono">{multiQuestions.length} câu</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {multiQuestions.map((q) => {
                        const globalIdx = questions.findIndex((item) => item.id === q.id);
                        const isAnswered = (userAnswers[q.id] || []).length > 0;

                        let btnClass = 'bg-amber-50/50 border-amber-300 text-amber-900 hover:bg-amber-100 font-medium';

                        if (isSubmitted) {
                          const userAns = (userAnswers[q.id] || []).sort().join('');
                          const realAns = [...q.answers].sort().join('');
                          if (userAns.length > 0) {
                            if (userAns === realAns) {
                              btnClass = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                            } else {
                              btnClass = 'bg-rose-500 text-white border-rose-600 font-bold';
                            }
                          } else {
                            btnClass = 'bg-slate-100 text-slate-400 border-slate-200 line-through';
                          }
                        } else {
                          if (isAnswered) {
                            btnClass = 'bg-amber-600 text-white border-amber-700 font-bold shadow-xs';
                          }
                        }

                        return (
                          <button
                            key={q.id}
                            onClick={() => onScrollToQuestion(q.id)}
                            className={`relative aspect-square rounded-lg border text-xs font-semibold flex items-center justify-center transition active:scale-95 cursor-pointer ${btnClass}`}
                            title={`Câu ${globalIdx + 1} (複選 #${q.number}): ${q.sectionName}`}
                          >
                            <span>{globalIdx + 1}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          // In Exam Mode: Group by Single / Multi (Phần 1 / Phần 2)
          <>
            {/* Single Choice Section (if any) */}
            {questions.some((q) => q.type === 'single') && (
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-1 rounded-md mb-2 flex items-center justify-between border border-blue-200">
                  <span>Phần 1: 單選題 (Chọn 1)</span>
                  <span className="text-blue-900 font-mono">
                    {questions.filter((q) => q.type === 'single').length} câu
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {questions.map((q, idx) => {
                    if (q.type !== 'single') return null;
                    const isAnswered = (userAnswers[q.id] || []).length > 0;

                    let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

                    if (isSubmitted) {
                      const userAns = (userAnswers[q.id] || []).sort().join('');
                      const realAns = [...q.answers].sort().join('');
                      if (userAns.length > 0) {
                        if (userAns === realAns) {
                          btnClass = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                        } else {
                          btnClass = 'bg-rose-500 text-white border-rose-600 font-bold';
                        }
                      } else {
                        btnClass = 'bg-slate-100 text-slate-400 border-slate-200 line-through';
                      }
                    } else {
                      if (isAnswered) {
                        btnClass = 'bg-blue-600 text-white border-blue-700 font-bold shadow-xs';
                      }
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => onScrollToQuestion(q.id)}
                        className={`relative aspect-square rounded-lg border text-xs font-semibold flex items-center justify-center transition active:scale-95 cursor-pointer ${btnClass}`}
                        title={`Câu ${idx + 1}: [單選] ${q.sectionName}`}
                      >
                        <span>{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Multiple Choice Section (if any) */}
            {questions.some((q) => q.type === 'multiple') && (
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-50 px-2 py-1 rounded-md mb-2 flex items-center justify-between border border-amber-200">
                  <span>Phần 2: 複選題 (Chọn nhiều)</span>
                  <span className="text-amber-900 font-mono">
                    {questions.filter((q) => q.type === 'multiple').length} câu
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {questions.map((q, idx) => {
                    if (q.type !== 'multiple') return null;
                    const isAnswered = (userAnswers[q.id] || []).length > 0;

                    let btnClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

                    if (isSubmitted) {
                      const userAns = (userAnswers[q.id] || []).sort().join('');
                      const realAns = [...q.answers].sort().join('');
                      if (userAns.length > 0) {
                        if (userAns === realAns) {
                          btnClass = 'bg-emerald-500 text-white border-emerald-600 font-bold';
                        } else {
                          btnClass = 'bg-rose-500 text-white border-rose-600 font-bold';
                        }
                      } else {
                        btnClass = 'bg-slate-100 text-slate-400 border-slate-200 line-through';
                      }
                    } else {
                      if (isAnswered) {
                        btnClass = 'bg-amber-600 text-white border-amber-700 font-bold shadow-xs';
                      }
                    }

                    return (
                      <button
                        key={q.id}
                        onClick={() => onScrollToQuestion(q.id)}
                        className={`relative aspect-square rounded-lg border text-xs font-semibold flex items-center justify-center transition active:scale-95 cursor-pointer ${btnClass}`}
                        title={`Câu ${idx + 1}: [複選] ${q.sectionName}`}
                      >
                        <span>{idx + 1}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
