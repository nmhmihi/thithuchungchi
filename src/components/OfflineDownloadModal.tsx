import React from 'react';
import { Download, FileCode, Check, ExternalLink, X, Globe } from 'lucide-react';

interface OfflineDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OfflineDownloadModal: React.FC<OfflineDownloadModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Trigger download of standalone_exam.html
    const link = document.createElement('a');
    link.href = '/standalone_exam.html';
    link.download = 'Thi_Thu_Trac_Nghiem_Tin_Hoc_B_776_Cau.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenNewTab = () => {
    window.open('/standalone_exam.html', '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">File index.html Độc Lập (Offline)</h3>
              <p className="text-xs text-slate-500">Bao gồm toàn bộ HTML + CSS + JS thuần & 776 câu hỏi</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 mb-6 text-xs sm:text-sm text-slate-600">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-start gap-2 text-slate-800 font-medium">
              <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>Chạy 100% offline không cần internet hay cài đặt máy chủ.</span>
            </div>
            <div className="flex items-start gap-2 text-slate-800 font-medium">
              <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>Đầy đủ 776 câu hỏi trích xuất từ 4 chuyên đề chuẩn 11800 乙級.</span>
            </div>
            <div className="flex items-start gap-2 text-slate-800 font-medium">
              <Check className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" />
              <span>Có đồng hồ đếm ngược, tính điểm tự động, hiện đáp án & giải thích.</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5">
          <button
            onClick={handleDownload}
            className="flex-1 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm transition shadow-sm flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Tải Về Máy (.html)</span>
          </button>

          <button
            onClick={handleOpenNewTab}
            className="flex-1 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Mở Trong Tab Mới</span>
          </button>
        </div>
      </div>
    </div>
  );
};
