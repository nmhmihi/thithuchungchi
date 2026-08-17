import React from 'react';
import { Search, Filter, Eye, EyeOff, CheckSquare, Sparkles, Shuffle, Languages } from 'lucide-react';
import { QuestionType } from '../types';

interface FilterBarProps {
  searchQuery: string;
  typeFilter: 'all' | QuestionType;
  statusFilter: 'all' | 'unanswered' | 'answered' | 'bookmarked' | 'wrong' | 'correct';
  instantFeedback: boolean;
  showTranslation: boolean;
  isSubmitted: boolean;
  totalFiltered: number;
  onSearchChange: (q: string) => void;
  onTypeFilterChange: (type: 'all' | QuestionType) => void;
  onStatusFilterChange: (status: 'all' | 'unanswered' | 'answered' | 'bookmarked' | 'wrong' | 'correct') => void;
  onToggleInstantFeedback: () => void;
  onToggleTranslation: () => void;
  onShuffleQuestions: () => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
  searchQuery,
  typeFilter,
  statusFilter,
  instantFeedback,
  showTranslation,
  isSubmitted,
  totalFiltered,
  onSearchChange,
  onTypeFilterChange,
  onStatusFilterChange,
  onToggleInstantFeedback,
  onToggleTranslation,
  onShuffleQuestions,
}) => {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-3">
      {/* Search Input */}
      <div className="relative flex-1 min-w-[240px]">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Tìm kiếm theo từ khóa câu hỏi, khái niệm hoặc đáp án..."
          className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-800 placeholder-slate-400"
        />
        {searchQuery && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 bg-slate-200/80 rounded-full w-4 h-4 flex items-center justify-center cursor-pointer"
          >
            ×
          </button>
        )}
      </div>

      {/* Filter controls */}
      <div className="flex items-center flex-wrap gap-2 text-sm">
        {/* Translation Toggle Button */}
        <button
          onClick={onToggleTranslation}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
            showTranslation
              ? 'bg-blue-50 border-blue-300 text-blue-700 font-bold'
              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
          }`}
          title="Bật/Tắt hiển thị bản dịch nghĩa tiếng Việt dưới phần tiếng Trung"
        >
          <Languages className="w-3.5 h-3.5 text-blue-600" />
          <span>Dịch Tiếng Việt: {showTranslation ? 'BẬT' : 'TẮT'}</span>
        </button>

        {/* Shuffle Button */}
        <button
          onClick={onShuffleQuestions}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition cursor-pointer"
          title="Xáo trộn ngẫu nhiên thứ tự câu hỏi"
        >
          <Shuffle className="w-3.5 h-3.5 text-blue-600" />
          <span>Xáo Ngẫu Nhiên</span>
        </button>

        {/* Type Filter */}
        <div className="flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200">
          <button
            onClick={() => onTypeFilterChange('all')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              typeFilter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Tất cả loại
          </button>
          <button
            onClick={() => onTypeFilterChange('single')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              typeFilter === 'single' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            單選 (Chọn 1)
          </button>
          <button
            onClick={() => onTypeFilterChange('multiple')}
            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
              typeFilter === 'multiple' ? 'bg-white text-amber-700 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            複選 (Chọn nhiều)
          </button>
        </div>

        {/* Status Filter */}
        <select
          value={statusFilter}
          onChange={(e) => onStatusFilterChange(e.target.value as any)}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 cursor-pointer"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="unanswered">Chưa trả lời</option>
          <option value="answered">Đã trả lời</option>
          <option value="bookmarked">Đã đánh dấu (★)</option>
          {isSubmitted && (
            <>
              <option value="wrong">⚠️ Chỉ xem câu SAI</option>
              <option value="correct">✓ Chỉ xem câu ĐÚNG</option>
            </>
          )}
        </select>

        {/* Instant Study Toggle */}
        {!isSubmitted && (
          <button
            onClick={onToggleInstantFeedback}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition cursor-pointer ${
              instantFeedback
                ? 'bg-purple-50 border-purple-300 text-purple-700'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
            title="Hiển thị ngay đáp án đúng và giải thích khi bạn chọn phương án"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hiện đáp án tức thì: {instantFeedback ? 'BẬT' : 'TẮT'}</span>
          </button>
        )}

        {/* Total badge */}
        <span className="text-xs text-slate-500 font-medium ml-1">
          Hiển thị: <strong className="text-slate-800">{totalFiltered}</strong> câu
        </span>
      </div>
    </div>
  );
};
