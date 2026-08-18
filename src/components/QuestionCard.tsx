import React, { useState } from 'react';
import { Check, X, HelpCircle, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { Question, AppMode } from '../types';

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedOptions: string[];
  isSubmitted: boolean;
  instantFeedback: boolean;
  showTranslation?: boolean;
  revealAnswer?: boolean;
  mode?: AppMode;
  onSelectOption: (optionId: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  index,
  selectedOptions,
  isSubmitted,
  instantFeedback,
  showTranslation = true,
  revealAnswer = false,
  mode,
  onSelectOption,
}) => {
  const [localReveal, setLocalReveal] = useState(false);
  const isMulti = question.type === 'multiple';

  // Answers are shown if exam is submitted, or instant feedback triggered by selection, or global/local reveal is active
  const showAnswers = isSubmitted || revealAnswer || localReveal || (instantFeedback && selectedOptions.length > 0);

  // Determine correctness if submitted or answered with feedback
  const userAnsSorted = [...selectedOptions].sort().join('');
  const realAnsSorted = [...question.answers].sort().join('');
  const isCorrect = userAnsSorted === realAnsSorted;
  const isAnswered = selectedOptions.length > 0;

  // Format real answer labels for display (e.g. "1, 2" or "A, B")
  const answerDisplay = question.answers.join(', ');

  return (
    <div
      id={`qcard_${question.id}`}
      className={`bg-white rounded-2xl p-5 sm:p-6 shadow-xs border transition-all duration-200 ${
        showAnswers
          ? isAnswered
            ? isCorrect
              ? 'border-emerald-300 bg-emerald-50/10'
              : 'border-rose-300 bg-rose-50/10'
            : 'border-emerald-200/80 bg-white'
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

          {/* Status Result Tag if submitted and answered */}
          {isSubmitted && isAnswered && (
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

          {/* Answer badge when revealed without exam submission */}
          {!isSubmitted && showAnswers && (
            <span className="px-2.5 py-1 rounded-lg font-bold text-xs bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1">
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              <span>Đáp án đúng: [{answerDisplay}]</span>
            </span>
          )}
        </div>

        {/* Quick toggle answer per card in Review mode or when not submitted */}
        {!isSubmitted && mode === 'review' && (
          <button
            type="button"
            onClick={() => setLocalReveal((prev) => !prev)}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1 transition cursor-pointer shrink-0 ${
              showAnswers
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
            title={showAnswers ? 'Ẩn đáp án câu này' : 'Hiện đáp án câu này'}
          >
            {showAnswers ? <EyeOff className="w-3.5 h-3.5 text-emerald-600" /> : <Eye className="w-3.5 h-3.5 text-slate-500" />}
            <span className="hidden sm:inline">{showAnswers ? 'Ẩn đáp án' : 'Hiện đáp án'}</span>
          </button>
        )}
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
              optionStyle = 'border-slate-200 bg-slate-50/40 text-slate-700';
              badgeStyle = 'bg-slate-100 text-slate-600 border-slate-200';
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
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-xs">
                      <Check className="w-3 h-3" />
                      <span>Đáp án đúng</span>
                    </span>
                  ) : isSelected ? (
                    <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold shadow-xs">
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

      {/* Explanation Box (when submitted, revealed, or instant mode) */}
      {showAnswers && (
        <div className="mt-4 pt-4 border-t border-slate-200/80">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1.5">
              <HelpCircle className="w-4 h-4 text-blue-600" />
              <span>Giải thích & Đáp án đúng: [{answerDisplay}]</span>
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
