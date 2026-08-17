import React from 'react';
import { Award, CheckCircle2, XCircle, Clock, RotateCcw, AlertTriangle, ChevronRight, BarChart3, Layers } from 'lucide-react';
import { Question } from '../types';
import { SECTIONS } from '../data';

interface ResultModalProps {
  isOpen: boolean;
  questions: Question[];
  userAnswers: Record<string, string[]>;
  timeSpentSeconds: number;
  onClose: () => void;
  onRetake: () => void;
  onReviewWrongOnly: () => void;
}

export const ResultModal: React.FC<ResultModalProps> = ({
  isOpen,
  questions,
  userAnswers,
  timeSpentSeconds,
  onClose,
  onRetake,
  onReviewWrongOnly,
}) => {
  if (!isOpen) return null;

  const total = questions.length;
  let correctCount = 0;
  let singleCorrect = 0;
  let singleTotal = 0;
  let multiCorrect = 0;
  let multiTotal = 0;

  // Breakdown by section
  const secStats: Record<string, { total: number; correct: number }> = {};
  SECTIONS.forEach((s) => {
    secStats[s.id] = { total: 0, correct: 0 };
  });

  questions.forEach((q) => {
    if (q.type === 'single') singleTotal++;
    else multiTotal++;

    if (!secStats[q.sectionId]) secStats[q.sectionId] = { total: 0, correct: 0 };
    secStats[q.sectionId].total++;

    const userAns = (userAnswers[q.id] || []).sort().join('');
    const realAns = [...q.answers].sort().join('');
    if (userAns === realAns) {
      correctCount++;
      if (q.type === 'single') singleCorrect++;
      else multiCorrect++;
      secStats[q.sectionId].correct++;
    }
  });

  const rawScore = total > 0 ? (correctCount / total) * 100 : 0;
  const finalScore = parseFloat(rawScore.toFixed(1));
  const isPassed = finalScore >= 60.0;

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m} phút ${s} giây`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 my-8">
        {/* Header Badge & Title */}
        <div className="text-center mb-6">
          <div
            className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-3 shadow-lg ${
              isPassed
                ? 'bg-emerald-100 text-emerald-600 shadow-emerald-500/20'
                : 'bg-rose-100 text-rose-600 shadow-rose-500/20'
            }`}
          >
            {isPassed ? <Award className="w-9 h-9" /> : <AlertTriangle className="w-9 h-9" />}
          </div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            {isPassed ? 'CHÚC MỪNG BẠN ĐÃ ĐẠT!' : 'KẾT QUẢ CHƯA ĐẠT'}
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            {isPassed
              ? 'Bạn đã vượt qua điểm chuẩn (≥ 60 điểm) của kỳ thi 電腦軟體應用 乙級'
              : 'Điểm số chưa đạt 60 điểm. Hãy ôn tập lại các chuyên đề yếu và làm lại bài thi.'}
          </p>
        </div>

        {/* Big Score Card */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 mb-6 text-center">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
            Tổng Điểm Đạt Được
          </div>
          <div className="text-5xl font-black text-blue-600 mb-2 font-mono">
            {finalScore} <span className="text-2xl text-slate-400 font-sans font-medium">/ 100</span>
          </div>

          <div className="flex items-center justify-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase ${
                isPassed ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              {isPassed ? '合格 (ĐẠT)' : '不合格 (CHƯA ĐẠT)'}
            </span>
            <span className="text-slate-300">·</span>
            <span className="text-xs text-slate-600 flex items-center gap-1 font-medium">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {formatTime(timeSpentSeconds)}
            </span>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
          <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
            <div className="text-xs text-slate-500">Số câu đúng</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">
              {correctCount} / {total}
            </div>
            <div className="text-[11px] text-emerald-600 font-semibold mt-0.5">
              {((correctCount / total) * 100).toFixed(0)}% chính xác
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center">
            <div className="text-xs text-slate-500">Đơn chọn (單選)</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">
              {singleCorrect} / {singleTotal}
            </div>
            <div className="text-[11px] text-blue-600 font-semibold mt-0.5">
              {singleTotal > 0 ? ((singleCorrect / singleTotal) * 100).toFixed(0) : 0}%
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white border border-slate-200 text-center col-span-2 sm:col-span-1">
            <div className="text-xs text-slate-500">Phức chọn (複選)</div>
            <div className="text-lg font-bold text-slate-900 mt-0.5">
              {multiCorrect} / {multiTotal}
            </div>
            <div className="text-[11px] text-amber-600 font-semibold mt-0.5">
              {multiTotal > 0 ? ((multiCorrect / multiTotal) * 100).toFixed(0) : 0}%
            </div>
          </div>
        </div>

        {/* Performance by Section */}
        <div className="mb-6">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Kết Quả Theo Chuyên Mục:</span>
          </div>

          <div className="space-y-2">
            {SECTIONS.map((sec) => {
              const stat = secStats[sec.id] || { total: 0, correct: 0 };
              if (stat.total === 0) return null;
              const pct = Math.round((stat.correct / stat.total) * 100);

              return (
                <div key={sec.id} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-slate-800">{sec.title}</span>
                    <span className="font-mono font-bold text-slate-700">
                      {stat.correct}/{stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        pct >= 80 ? 'bg-emerald-500' : pct >= 60 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={onReviewWrongOnly}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Xem Các Câu Sai ({total - correctCount})</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={onRetake}
            className="w-full sm:flex-1 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Làm Lại Bài Thi</span>
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto py-3 px-5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-sm transition cursor-pointer"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
