import React from 'react';
import { Target, Search, Layers, CheckSquare, CircleDot } from 'lucide-react';
import { AppMode, QuestionType } from '../types';

interface ModeSelectorProps {
  currentMode: AppMode;
  selectedSection?: 'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4';
  selectedType?: 'all' | QuestionType;
  counts?: {
    total: number;
    single: number;
    multiple: number;
  };
  onSelectMode: (mode: AppMode) => void;
  onStartStandardMock: () => void;
  onSelectSection?: (secId: 'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4') => void;
  onSelectType?: (type: 'all' | QuestionType) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  selectedSection = 'all',
  selectedType = 'all',
  counts = { total: 776, single: 610, multiple: 166 },
  onSelectMode,
  onStartStandardMock,
  onSelectSection,
  onSelectType,
}) => {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-5 shadow-sm border border-slate-200 space-y-3 w-full max-w-full overflow-hidden">
      {/* Top Mode Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin max-w-full">
        <button
          onClick={() => onSelectMode('review')}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
            currentMode === 'review'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Toàn Bộ 776 Câu (Ôn Tập)</span>
        </button>

        <button
          onClick={onStartStandardMock}
          className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer shrink-0 ${
            currentMode === 'exam'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Thi Thử Chuẩn (80 Câu)</span>
        </button>
      </div>

      {/* Work item selection tabs for Review Mode */}
      {currentMode === 'review' && onSelectSection && (
        <div className="pt-3 border-t border-slate-100 space-y-2.5">
          {/* Row 1: Work Item Category */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin max-w-full">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 shrink-0 mr-1">
              <Layers className="w-3.5 h-3.5 text-purple-600" />
              <span>Phân mục:</span>
            </div>

            <button
              onClick={() => onSelectSection('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                selectedSection === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
              }`}
            >
              Toàn bộ 776 câu
            </button>

            <button
              onClick={() => onSelectSection('sec1')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                selectedSection === 'sec1'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-blue-50 text-blue-900 hover:bg-blue-100 border border-blue-200/80'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              <span>工作項目01：電腦概論 (228 câu)</span>
            </button>

            <button
              onClick={() => onSelectSection('sec2')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                selectedSection === 'sec2'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100 border border-emerald-200/80'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              <span>工作項目02：應用軟體使用 (238 câu)</span>
            </button>

            <button
              onClick={() => onSelectSection('sec3')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                selectedSection === 'sec3'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'bg-amber-50 text-amber-950 hover:bg-amber-100 border border-amber-200/80'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-amber-500"></span>
              <span>工作項目03：系統軟體使用 (228 câu)</span>
            </button>

            <button
              onClick={() => onSelectSection('sec4')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                selectedSection === 'sec4'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'bg-rose-50 text-rose-900 hover:bg-rose-100 border border-rose-200/80'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              <span>工作項目04：資訊安全 (82 câu)</span>
            </button>
          </div>

          {/* Row 2: Question Type (Single vs Multiple Choice) */}
          {onSelectType && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin max-w-full">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 shrink-0 mr-1">
                <CheckSquare className="w-3.5 h-3.5 text-amber-600" />
                <span>Loại:</span>
              </div>

              <button
                onClick={() => onSelectType('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer shrink-0 ${
                  selectedType === 'all'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                Tất cả ({counts.total})
              </button>

              <button
                onClick={() => onSelectType('single')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  selectedType === 'single'
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-blue-50 text-blue-800 hover:bg-blue-100 border border-blue-200/70'
                }`}
              >
                <CircleDot className="w-3.5 h-3.5 text-blue-600" />
                <span>單選題 · Chọn 1 ({counts.single})</span>
              </button>

              <button
                onClick={() => onSelectType('multiple')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1.5 shrink-0 ${
                  selectedType === 'multiple'
                    ? 'bg-amber-600 text-white shadow-xs'
                    : 'bg-amber-50 text-amber-900 hover:bg-amber-100 border border-amber-300'
                }`}
              >
                <CheckSquare className="w-3.5 h-3.5 text-amber-700" />
                <span>複選題 · Chọn nhiều ({counts.multiple})</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
