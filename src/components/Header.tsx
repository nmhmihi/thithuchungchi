import React from 'react';
import { Clock, Play, Pause, RotateCcw, CheckCircle2, Download, BookOpen, Award } from 'lucide-react';
import { AppMode } from '../types';

interface HeaderProps {
  mode: AppMode;
  timerSeconds: number;
  isTimerRunning: boolean;
  isSubmitted: boolean;
  answeredCount: number;
  totalCount: number;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onSubmitExam: () => void;
  onResetExam: () => void;
  onOpenDownloadModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  mode,
  timerSeconds,
  isTimerRunning,
  isSubmitted,
  answeredCount,
  totalCount,
  onToggleTimer,
  onResetTimer,
  onSubmitExam,
  onResetExam,
  onOpenDownloadModal,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const isLowTime = timerSeconds <= 300 && timerSeconds > 0; // < 5 mins

  return (
    <header className="sticky top-0 z-40 bg-slate-900 text-white shadow-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-wrap items-center justify-between gap-4">
        {/* Title and Branding */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-2">
                Thi Thử Trắc Nghiệm Tin Học 乙級
              </h1>
              <span className="hidden sm:inline-flex px-2 py-0.5 text-xs font-semibold rounded-full bg-blue-900/80 text-blue-300 border border-blue-700/50">
                11800 電腦軟體應用
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Ngân hàng 776 câu hỏi chuẩn kỳ thi Kỹ thuật viên ứng dụng phần mềm
            </p>
          </div>
        </div>

        {/* Center/Right Actions: Timer, Progress & Buttons */}
        <div className="flex items-center flex-wrap gap-2.5 sm:gap-3 ml-auto">
          {/* Answer Progress Chip */}
          <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-xs font-medium">
            <span className="text-slate-400">Đã làm:</span>
            <span className="text-blue-400 font-bold">{answeredCount}</span>
            <span className="text-slate-500">/</span>
            <span className="text-slate-300">{totalCount}</span>
          </div>

          {/* Countdown Timer */}
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg border font-mono font-bold text-sm sm:text-base ${
              isLowTime
                ? 'bg-rose-950/80 border-rose-600 text-rose-400 animate-pulse'
                : 'bg-slate-950/90 border-slate-700 text-cyan-400'
            }`}
          >
            <Clock className="w-4 h-4 text-slate-400" />
            <span>{formatTime(timerSeconds)}</span>
            {!isSubmitted && (
              <button
                onClick={onToggleTimer}
                title={isTimerRunning ? 'Tạm dừng đồng hồ' : 'Tiếp tục tính giờ'}
                className="text-slate-400 hover:text-white p-0.5 transition"
              >
                {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          {/* Action Buttons */}
          {!isSubmitted ? (
            <button
              onClick={onSubmitExam}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold shadow-sm transition active:scale-95 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Nộp Bài (交卷)</span>
            </button>
          ) : (
            <button
              onClick={onResetExam}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold shadow-sm transition active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Làm Lại Đề</span>
            </button>
          )}

          <button
            onClick={onOpenDownloadModal}
            title="Tải về file HTML đơn offline"
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 transition active:scale-95 cursor-pointer"
          >
            <Download className="w-4 h-4 text-slate-300" />
            <span className="hidden sm:inline">Tải File HTML</span>
          </button>
        </div>
      </div>
    </header>
  );
};
