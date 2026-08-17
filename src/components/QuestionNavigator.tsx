import React from 'react';
import { CheckCircle, AlertCircle, HelpCircle, Star, Hash } from 'lucide-react';
import { Question } from '../types';

interface QuestionNavigatorProps {
  questions: Question[];
  userAnswers: Record<string, string[]>;
  bookmarks: Record<string, boolean>;
  isSubmitted: boolean;
  onScrollToQuestion: (qId: string) => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  questions,
  userAnswers,
  bookmarks,
  isSubmitted,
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

  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 sticky top-20">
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
      <div className="max-h-[420px] overflow-y-auto pr-1 space-y-4 scrollbar-thin">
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
                const isBookmarked = !!bookmarks[q.id];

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
                    {isBookmarked && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-white" />
                    )}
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
                const isBookmarked = !!bookmarks[q.id];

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
                    {isBookmarked && (
                      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-400 rounded-full border border-white" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
