import React from 'react';
import { Target, BookOpen, AlertTriangle, Bookmark, Search, Layers } from 'lucide-react';
import { AppMode } from '../types';
import { SECTIONS } from '../data';

interface ModeSelectorProps {
  currentMode: AppMode;
  currentSection: 'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4';
  mistakesCount: number;
  bookmarksCount: number;
  onSelectMode: (mode: AppMode) => void;
  onSelectSection: (secId: 'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4') => void;
  onStartStandardMock: () => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({
  currentMode,
  currentSection,
  mistakesCount,
  bookmarksCount,
  onSelectMode,
  onSelectSection,
  onStartStandardMock,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200">
      {/* Top Mode Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-thin border-b border-slate-100 mb-4">
        <button
          onClick={onStartStandardMock}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'exam'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Thi Thử Chuẩn (80 Câu)</span>
        </button>

        <button
          onClick={() => onSelectMode('practice')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'practice'
              ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Luyện Tập Chuyên Đề</span>
        </button>

        <button
          onClick={() => onSelectMode('mistakes')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'mistakes'
              ? 'bg-rose-600 text-white shadow-md shadow-rose-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Sổ Câu Sai</span>
          <span className="px-1.5 py-0.5 text-xs rounded-full bg-rose-100 text-rose-800 font-bold">
            {mistakesCount}
          </span>
        </button>

        <button
          onClick={() => onSelectMode('bookmarks')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'bookmarks'
              ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Đã Đánh Dấu</span>
          <span className="px-1.5 py-0.5 text-xs rounded-full bg-amber-100 text-amber-800 font-bold">
            {bookmarksCount}
          </span>
        </button>

        <button
          onClick={() => onSelectMode('review')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition cursor-pointer ${
            currentMode === 'review'
              ? 'bg-purple-600 text-white shadow-md shadow-purple-500/20'
              : 'bg-slate-100 hover:bg-slate-200/80 text-slate-700'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Toàn Bộ 776 Câu Tra Cứu</span>
        </button>
      </div>

      {/* Section Quick Filter Pills (Shown in Practice / Review mode) */}
      {(currentMode === 'practice' || currentMode === 'review') && (
        <div>
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5" />
            <span>Chọn Chuyên Mục Ôn Luyện:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            <button
              onClick={() => onSelectSection('all')}
              className={`p-2.5 text-left rounded-xl border text-xs font-medium transition cursor-pointer ${
                currentSection === 'all'
                  ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-sm'
                  : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 text-slate-700'
              }`}
            >
              <div className="flex justify-between items-center mb-0.5">
                <span className="font-semibold">Tất cả 4 Phần</span>
                <span className="px-1.5 py-0.2 bg-blue-100 text-blue-800 rounded font-bold">776</span>
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-1">Toàn bộ ngân hàng câu hỏi</p>
            </button>

            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() => onSelectSection(sec.id)}
                className={`p-2.5 text-left rounded-xl border text-xs font-medium transition cursor-pointer ${
                  currentSection === sec.id
                    ? 'border-blue-600 bg-blue-50/70 text-blue-900 font-bold shadow-sm'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50/50 text-slate-700'
                }`}
              >
                <div className="flex justify-between items-center mb-0.5">
                  <span className="font-semibold">{sec.title.split('：')[1]}</span>
                  <span className="px-1.5 py-0.2 bg-slate-200/80 text-slate-800 rounded font-bold">
                    {sec.totalQuestions}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 line-clamp-1">{sec.titleVi}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
