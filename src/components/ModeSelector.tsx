import React from 'react';
import { Target, Search } from 'lucide-react';
import { AppMode } from '../types';

interface ModeSelectorProps {
  currentMode: AppMode;
  onSelectMode: (mode: AppMode) => void;
  onStartStandardMock: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  onSelectMode,
  onStartStandardMock,
}) => {
  return (
    <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-sm border border-slate-200">
      {/* Top Mode Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 scrollbar-thin">
        <button
          onClick={onStartStandardMock}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'exam'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Thi Thử Chuẩn (80 Câu)</span>
        </button>

        <button
          onClick={() => onSelectMode('review')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'review'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Toàn Bộ 776 Câu Tra Cứu</span>
        </button>
      </div>
    </div>
  );
};
