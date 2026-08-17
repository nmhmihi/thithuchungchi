import React from 'react';
import { Star, Check, X, HelpCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { Question } from '../types';

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedOptions: string[];
  isBookmarked: boolean;
  isSubmitted: boolean;
  instantFeedback: boolean;
  showTranslation?: boolean;
  onSelectOption: (optionId: string) => void;
  onToggleBookmark: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  selectedOptions,
  isBookmarked,
  isSubmitted,
  instantFeedback,
  showTranslation = true,
  onSelectOption,
  onToggleBookmark,
}) => {
  const isMulti = question.type === 'multiple';
  const showAnswers = isSubmitted || (instantFeedback && selectedOptions.length > 0);

  // Determine correctness if submitted or instant feedback
  const userAnsSorted = [...selectedOptions].sort().join('');
  const realAnsSorted = [...question.answers].sort().join('');
  const isCorrect = userAnsSorted === realAnsSorted;
  const isAnswered = selectedOptions.length > 0;

  return (
    <div
      id={`qcard_${question.id}`}
      className={`bg-white rounded-2xl p-5 sm:p-6 shadow-xs border transition-all duration-200 ${
        showAnswers
          ? isCorrect
            ? 'border-emerald-300 bg-emerald-50/10'
            : isAnswered
            ? 'border-rose-300 bg-rose-50/10'
            : 'border-slate-200'
          : selectedOptions.length > 0
          ? 'border-blue-300 ring-1 ring-blue-100'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      {/* Top Header Row */}
      <div className="flex items-start justify-between gap-3 mb-3.5">
        <div className="flex items-center flex-wrap gap-2">
          {/* Question Index Badge */}
          <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold text-xs tracking-wide">
            Câu {index + 1}
          </span>

          {/* Section ID */}
          <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200">
            {question.sectionName.split('：')[1]} · #{question.number}
          </span>

          {/* Single/Multiple tag */}
          {isMulti ? (
            <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 font-bold text-xs border border-amber-200">
              複選題 (Chọn nhiều đáp án)
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-800 font-bold text-xs border border-blue-200">
              單選題 (Chọn 1 đáp án)
            </span>
          )}

          {/* Status Result Tag if submitted */}
          {showAnswers && isAnswered && (
            <span
              className={`px-2.5 py-1 rounded-lg font-bold text-xs flex items-center gap-1 ${
                isCorrect
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-rose-100 text-rose-800 border border-rose-300'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>CHÍNH XÁC (+1.25)</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>CHƯA ĐÚNG</span>
                </>
              )}
            </span>
          )}
        </div>

        {/* Bookmark star button */}
        <button
          onClick={onToggleBookmark}
          title={isBookmarked ? 'Bỏ đánh dấu câu này' : 'Đánh dấu câu hỏi cần xem lại'}
          className={`p-1.5 rounded-lg border transition active:scale-90 cursor-pointer ${
            isBookmarked
              ? 'bg-amber-50 border-amber-300 text-amber-500 hover:bg-amber-100'
              : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Star className={`w-4 h-4 ${isBookmarked ? 'fill-amber-400' : ''}`} />
        </button>
      </div>

      {/* Question Content */}
      <div className="mb-4 space-y-2">
        {/* Original Chinese Question */}
        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed tracking-tight select-text">
          {question.question}
        </h3>

        {/* Vietnamese translation of question */}
        {showTranslation && question.questionVi && (
          <div className="p-3 rounded-xl bg-blue-50/50 border border-blue-100/80 text-sm text-slate-700 font-normal leading-relaxed flex items-start gap-2">
            <span className="shrink-0 text-xs font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-100 text-blue-800">
              Dịch
            </span>
            <p className="flex-1 text-slate-800">{question.questionVi}</p>
          </div>
        )}
      </div>

      {/* Options List */}
      <div className="space-y-2.5">
        {question.options.map((opt, optIdx) => {
          const optLabels = ['A', 'B', 'C', 'D'];
          const optLabel = optLabels[optIdx] || opt.id;
          const isSelected = selectedOptions.includes(opt.id);
          const isRealAnswer = question.answers.includes(opt.id);

          let optionStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
          let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

          if (!showAnswers) {
            if (isSelected) {
              optionStyle = 'border-blue-600 bg-blue-50/80 text-blue-950 font-semibold shadow-xs';
              badgeStyle = 'bg-blue-600 text-white border-blue-600';
            }
          } else {
            // Show Answers Mode
            if (isRealAnswer) {
              optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-400';
              badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isSelected && !isRealAnswer) {
              optionStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
              badgeStyle = 'bg-rose-600 text-white border-rose-600';
            } else {
              optionStyle = 'border-slate-200 bg-slate-50/50 text-slate-500 opacity-80';
              badgeStyle = 'bg-slate-200 text-slate-600 border-slate-300';
            }
          }

          return (
            <div
              key={opt.id}
              onClick={() => onSelectOption(opt.id)}
              className={`flex items-start gap-3.5 p-3.5 sm:p-4 rounded-xl border-1.5 transition-all duration-150 cursor-pointer ${optionStyle}`}
            >
              {/* Option Key Badge (A, B, C, D) */}
              <div
                className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 border shadow-xs mt-0.5 ${badgeStyle}`}
              >
                {optLabel}
              </div>

              {/* Option Text: Chinese on top, Vietnamese directly underneath */}
              <div className="flex-1 text-sm sm:text-base leading-snug">
                <div className="font-semibold text-slate-900">{opt.text}</div>
                {showTranslation && opt.textVi && opt.textVi !== opt.text && (
                  <div className="text-xs sm:text-sm text-slate-600 font-normal mt-1 flex items-center gap-1.5">
                    <span className="text-[11px] font-bold text-slate-400">↳</span>
                    <span>{opt.textVi}</span>
                  </div>
                )}
              </div>

              {/* Status icon in answer mode */}
              {showAnswers && (
                <div className="shrink-0 mt-0.5">
                  {isRealAnswer ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-xs font-bold shadow-xs">
                      <Check className="w-3 h-3" />
                      <span>Đáp án</span>
                    </span>
                  ) : isSelected ? (
                    <span className="flex items-center gap-1 px-2 py-0.5 rounded-md bg-rose-600 text-white text-xs font-bold shadow-xs">
                      <X className="w-3 h-3" />
                      <span>Đã chọn sai</span>
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Explanation Box (when submitted or instant mode) */}
      {showAnswers && (
        <div className="mt-4 pt-4 border-t border-slate-200/80">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1.5">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Giải thích & Đáp án đúng:</span>
            </div>
            <div className="whitespace-pre-wrap font-medium leading-relaxed text-slate-800">
              {question.explanation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
