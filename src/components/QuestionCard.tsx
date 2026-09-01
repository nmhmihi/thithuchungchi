import React, { useState } from 'react';
import {
  Check,
  X,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Square,
  CheckSquare,
  Circle,
  RotateCcw,
} from 'lucide-react';
import { Question, AppMode } from '../types';

interface QuestionCardProps {
  question: Question;
  index: number;
  selectedOptions: string[];
  isSubmitted: boolean;
  instantFeedback: boolean;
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
  revealAnswer = false,
  mode,
  onSelectOption,
}) => {
  const [localReveal, setLocalReveal] = useState(false);
  const isMulti = question.type === 'multiple';

  // Determine correctness
  const userAnsSorted = [...selectedOptions].sort().join('');
  const realAnsSorted = [...question.answers].sort().join('');
  const isFullyCorrect = userAnsSorted.length > 0 && userAnsSorted === realAnsSorted;
  const isCorrect = isFullyCorrect;
  const hasWrongOption = selectedOptions.some((opt) => !question.answers.includes(opt));
  const isAnswered = selectedOptions.length > 0;

  // For single-choice: instantFeedback triggers immediately when 1 option is selected.
  // For multiple-choice (複選題):
  // - If the user selects ANY wrong option -> immediately reveal so they see their mistake!
  // - If the user completes ALL correct options -> immediately reveal as correct!
  // - If they have only selected partial correct options (and no wrong options) -> keep letting them select without spoiling!
  const isMultiAutoRevealed = isMulti && instantFeedback && (hasWrongOption || isFullyCorrect);
  const isSingleAutoRevealed = !isMulti && instantFeedback && isAnswered;

  const showAnswers =
    isSubmitted ||
    revealAnswer ||
    localReveal ||
    isSingleAutoRevealed ||
    isMultiAutoRevealed;

  // Format real answer labels for display (e.g. "1, 2" or "A, B")
  const answerDisplay = question.answers.join(', ');

  const handleOptionClick = (optId: string) => {
    if (isSubmitted) return;
    onSelectOption(optId);
  };

  const handleResetQuestion = () => {
    setLocalReveal(false);
    selectedOptions.forEach((optId) => {
      onSelectOption(optId);
    });
  };

  return (
    <div
      id={`qcard_${question.id}`}
      className={`bg-white rounded-2xl p-4 sm:p-6 shadow-xs border transition-all duration-200 w-full max-w-full overflow-hidden break-words ${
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
      <div className="flex items-start justify-between gap-2 sm:gap-3 mb-3 w-full">
        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 min-w-0 flex-1">
          {/* Question Index Badge */}
          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-slate-900 text-white font-bold text-xs tracking-wide shrink-0">
            Câu {index + 1}
          </span>

          {/* Section ID */}
          <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-200 shrink-0">
            {question.sectionName.split('：')[1]} · #{question.number}
          </span>

          {/* Single/Multiple tag */}
          {isMulti ? (
            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-amber-100 text-amber-950 font-black text-xs border border-amber-300 flex items-center gap-1.5 shadow-2xs shrink-0">
              <span className="w-2 h-2 rounded-sm bg-amber-600"></span>
              <span>複選題 (Chọn nhiều)</span>
            </span>
          ) : (
            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-blue-50 text-blue-800 font-bold text-xs border border-blue-200 flex items-center gap-1 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span>單選題 (Chọn 1)</span>
            </span>
          )}

          {/* Status Result Tag if submitted and answered */}
          {isSubmitted && isAnswered && (
            <span
              className={`px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg font-bold text-xs flex items-center gap-1 shrink-0 ${
                isCorrect
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-rose-100 text-rose-800 border border-rose-300'
              }`}
            >
              {isCorrect ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>ĐÚNG (+1.25)</span>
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
            <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg font-bold text-xs bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1 shrink-0">
              <Check className="w-3.5 h-3.5 text-emerald-700" />
              <span>Đáp án: [{answerDisplay}]</span>
            </span>
          )}
        </div>

        {/* Quick toggle answer per card in Review mode or when not submitted */}
        {!isSubmitted && (
          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            {isAnswered && (
              <button
                type="button"
                onClick={handleResetQuestion}
                className="px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold border bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 flex items-center gap-1 transition cursor-pointer shrink-0"
                title="Làm lại câu hỏi này"
              >
                <RotateCcw className="w-3 h-3 text-slate-500" />
                <span className="hidden sm:inline">Làm lại</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setLocalReveal((prev) => !prev)}
              className={`px-2 sm:px-2.5 py-1 rounded-lg text-xs font-semibold border flex items-center gap-1 transition cursor-pointer shrink-0 ${
                showAnswers
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
              title={showAnswers ? 'Ẩn đáp án câu này' : 'Hiện đáp án câu này'}
            >
              {showAnswers ? <EyeOff className="w-3.5 h-3.5 text-emerald-600" /> : <Eye className="w-3.5 h-3.5 text-slate-500" />}
              <span className="hidden sm:inline">{showAnswers ? 'Ẩn đáp án' : 'Hiện đáp án'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Question Content */}
      <div className="mb-3.5 space-y-2">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed tracking-tight select-text break-words">
          {question.question}
        </h3>
      </div>

      {/* Options List */}
      <div className="space-y-2 sm:space-y-2.5">
        {question.options.map((opt, optIdx) => {
          const optLabels = ['A', 'B', 'C', 'D'];
          const optLabel = optLabels[optIdx] || opt.id;
          const isSelected = selectedOptions.includes(opt.id);
          const isRealAnswer = question.answers.includes(opt.id);

          let optionStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700';
          let badgeStyle = 'bg-slate-100 text-slate-700 border-slate-200';

          if (!showAnswers) {
            if (isSelected) {
              optionStyle = isMulti
                ? 'border-amber-500 bg-amber-50/80 text-amber-950 font-semibold shadow-xs ring-1 ring-amber-300'
                : 'border-blue-600 bg-blue-50/80 text-blue-950 font-semibold shadow-xs';
              badgeStyle = isMulti
                ? 'bg-amber-500 text-white border-amber-500'
                : 'bg-blue-600 text-white border-blue-600';
            }
          } else {
            // Show Answers Mode
            if (isRealAnswer && isSelected) {
              optionStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold ring-1 ring-emerald-400';
              badgeStyle = 'bg-emerald-600 text-white border-emerald-600';
            } else if (isRealAnswer && !isSelected) {
              optionStyle = 'border-emerald-400 border-dashed bg-emerald-50/50 text-emerald-950 font-semibold';
              badgeStyle = 'bg-emerald-100 text-emerald-800 border-emerald-300';
            } else if (isSelected && !isRealAnswer) {
              optionStyle = 'border-rose-500 bg-rose-50 text-rose-950 font-semibold';
              badgeStyle = 'bg-rose-600 text-white border-rose-600';
            } else {
              optionStyle = 'border-slate-200 bg-slate-50/40 text-slate-500';
              badgeStyle = 'bg-slate-100 text-slate-600 border-slate-200';
            }
          }

          return (
            <div
              key={opt.id}
              onClick={() => handleOptionClick(opt.id)}
              className={`flex items-start gap-2.5 sm:gap-3.5 p-3 sm:p-4 rounded-xl border-1.5 transition-all duration-150 cursor-pointer w-full max-w-full ${optionStyle}`}
            >
              {/* Checkbox / Radio Icon */}
              <div className="shrink-0 mt-0.5">
                {isMulti ? (
                  isSelected ? (
                    <CheckSquare
                      className={`w-5 h-5 ${
                        showAnswers
                          ? isRealAnswer
                            ? 'text-emerald-600'
                            : 'text-rose-600'
                          : 'text-amber-600'
                      }`}
                    />
                  ) : (
                    <Square
                      className={`w-5 h-5 ${
                        showAnswers && isRealAnswer ? 'text-emerald-500' : 'text-slate-400'
                      }`}
                    />
                  )
                ) : isSelected ? (
                  <CheckCircle2
                    className={`w-5 h-5 ${
                      showAnswers
                        ? isRealAnswer
                          ? 'text-emerald-600'
                          : 'text-rose-600'
                        : 'text-blue-600'
                    }`}
                  />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300" />
                )}
              </div>

              {/* Option Key Badge (A, B, C, D) */}
              <div
                className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center font-bold text-xs sm:text-sm shrink-0 border shadow-xs ${badgeStyle}`}
              >
                {optLabel}
              </div>

              {/* Option Text: Chinese */}
              <div className="flex-1 min-w-0 text-sm sm:text-base leading-snug break-words">
                <div className="font-semibold text-slate-900 break-words">{opt.text}</div>
              </div>

              {/* Status icon in answer mode */}
              {showAnswers && (
                <div className="shrink-0 mt-0.5 ml-1">
                  {isRealAnswer && isSelected ? (
                    <span className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-emerald-600 text-white text-[11px] sm:text-xs font-bold shadow-xs whitespace-nowrap">
                      <Check className="w-3 h-3" />
                      <span className="hidden sm:inline">Đúng (+Chọn)</span>
                      <span className="sm:hidden">Đúng</span>
                    </span>
                  ) : isRealAnswer && !isSelected ? (
                    <span className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-300 text-[11px] sm:text-xs font-bold whitespace-nowrap">
                      <Check className="w-3 h-3 text-emerald-700" />
                      <span className="hidden sm:inline">Đáp án đúng</span>
                      <span className="sm:hidden">Đáp án</span>
                    </span>
                  ) : isSelected && !isRealAnswer ? (
                    <span className="flex items-center gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-lg bg-rose-600 text-white text-[11px] sm:text-xs font-bold shadow-xs whitespace-nowrap">
                      <X className="w-3 h-3" />
                      <span>Sai</span>
                    </span>
                  ) : null}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Explanation Box (when submitted, revealed, or checked) */}
      {showAnswers && (
        <div className="mt-4 pt-4 border-t border-slate-200/80 w-full overflow-hidden">
          <div className="p-3 sm:p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 break-words">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 mb-1.5 flex-wrap">
              <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Giải thích & Đáp án đúng: [{answerDisplay}]</span>
            </div>
            <div className="whitespace-pre-wrap font-medium leading-relaxed text-slate-800 break-words">
              {question.explanation}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

