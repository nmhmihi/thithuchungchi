import React, { useState, useEffect, useMemo, useRef } from 'react';
import { ModeSelector } from './components/ModeSelector';
import { FilterBar } from './components/FilterBar';
import { QuestionCard } from './components/QuestionCard';
import { ResultModal } from './components/ResultModal';
import {
  ALL_QUESTIONS,
  generateMockExam,
  sortQuestionsByWorkItem,
  sortQuestionsByType,
} from './data';
import { AppMode, Question, QuestionType } from './types';
import { Layers, RotateCcw, Award, CheckCircle2, ChevronUp, AlertTriangle, Shuffle, Check, X } from 'lucide-react';

export default function App() {
  // Mode State
  const [mode, setMode] = useState<AppMode>('review');
  const [selectedSection, setSelectedSection] = useState<'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4'>('all');
  const [selectedType, setSelectedType] = useState<'all' | QuestionType>('all');

  // Question Pool State
  const [examQuestions, setExamQuestions] = useState<Question[]>(() => sortQuestionsByWorkItem(ALL_QUESTIONS));

  // User State
  const [userAnswers, setUserAnswers] = useState<Record<string, string[]>>({});

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'answered' | 'wrong' | 'correct'>('all');
  const [instantFeedback, setInstantFeedback] = useState(true);
  const [revealAllAnswers, setRevealAllAnswers] = useState(false);

  // Exam Progress State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(60 * 60); // 60 mins default
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeSpentSeconds, setTimeSpentSeconds] = useState(0);

  // Modals
  const [showResultModal, setShowResultModal] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Timer Tick
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && !isSubmitted && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            setIsTimerRunning(false);
            handleSubmitExam(true);
            return 0;
          }
          return prev - 1;
        });
        setTimeSpentSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, isSubmitted, timerSeconds]);

  // Track scroll position for "Back to top"
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Helper to shuffle questions while strictly keeping single choice first and multi choice second
  const shufflePreservingType = (questions: Question[]) => {
    const single = questions.filter((q) => q.type === 'single').sort(() => Math.random() - 0.5);
    const multi = questions.filter((q) => q.type === 'multiple').sort(() => Math.random() - 0.5);
    return [...single, ...multi];
  };

  // Handle Mode Change
  const handleSelectMode = (newMode: AppMode) => {
    setMode(newMode);
    setUserAnswers({});
    setIsSubmitted(false);
    setStatusFilter('all');
    setSearchQuery('');
    setSelectedSection('all');

    if (newMode === 'exam') {
      setExamQuestions(generateMockExam(80));
      setTimerSeconds(60 * 60);
      setIsTimerRunning(true);
      setTimeSpentSeconds(0);
      setInstantFeedback(false);
      setRevealAllAnswers(false);
      setSelectedType('all');
    } else if (newMode === 'review') {
      setExamQuestions(sortQuestionsByWorkItem(ALL_QUESTIONS));
      setIsTimerRunning(false);
      setInstantFeedback(true);
      setRevealAllAnswers(false);
      setSelectedType('all');
    }
  };

  const handleStartStandardMock = () => {
    handleSelectMode('exam');
  };

  // Toggle Option Selection
  const handleSelectOption = (qId: string, optId: string, isMulti: boolean) => {
    if (isSubmitted) return;

    setUserAnswers((prev) => {
      const current = prev[qId] || [];
      if (isMulti) {
        // Toggle in multi
        if (current.includes(optId)) {
          return { ...prev, [qId]: current.filter((id) => id !== optId) };
        } else {
          return { ...prev, [qId]: [...current, optId] };
        }
      } else {
        // Replace in single
        return { ...prev, [qId]: [optId] };
      }
    });
  };

  // Submit Exam
  const handleSubmitExam = (auto = false) => {
    if (isSubmitted) return;
    if (!auto) {
      const answered = Object.keys(userAnswers).filter((k) => (userAnswers[k] || []).length > 0).length;
      const total = examQuestions.length;
      if (answered < total) {
        const confirmSubmit = window.confirm(
          `Bạn mới làm ${answered}/${total} câu hỏi. Bạn có chắc chắn muốn nộp bài ngay bây giờ?`
        );
        if (!confirmSubmit) return;
      }
    }

    setIsSubmitted(true);
    setIsTimerRunning(false);
    setShowResultModal(true);
  };

  // Reset Exam & randomize questions
  const handleResetExam = () => {
    setUserAnswers({});
    setIsSubmitted(false);
    setStatusFilter('all');
    setTimerSeconds(60 * 60);
    setTimeSpentSeconds(0);
    setIsTimerRunning(mode === 'exam');
    setShowResultModal(false);

    if (mode === 'exam') {
      setExamQuestions(generateMockExam(80));
    } else {
      setExamQuestions((prev) => shufflePreservingType(prev));
    }
  };

  // Shuffle current questions randomly on demand while keeping Single and Multi separated
  const handleShuffleQuestions = () => {
    setExamQuestions((prev) => shufflePreservingType(prev));
    setUserAnswers({});
    setIsSubmitted(false);
    setStatusFilter('all');
  };

  // Correct and Wrong counts
  const examStats = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    examQuestions.forEach((q) => {
      const userAns = (userAnswers[q.id] || []).sort().join('');
      const realAns = [...q.answers].sort().join('');
      if (userAns.length === 0) {
        unanswered++;
      } else if (userAns === realAns) {
        correct++;
      } else {
        wrong++;
      }
    });
    const total = examQuestions.length;
    const score = total > 0 ? ((correct / total) * 100).toFixed(1) : '0';
    return { correct, wrong, unanswered, total, score };
  }, [examQuestions, userAnswers]);

  // Compute category / type counts for the current review section
  const currentSectionQuestions = useMemo(() => {
    if (selectedSection === 'all') return ALL_QUESTIONS;
    return ALL_QUESTIONS.filter((q) => q.sectionId === selectedSection);
  }, [selectedSection]);

  const typeCounts = useMemo(() => {
    const total = currentSectionQuestions.length;
    const single = currentSectionQuestions.filter((q) => q.type === 'single').length;
    const multiple = currentSectionQuestions.filter((q) => q.type === 'multiple').length;
    return { total, single, multiple };
  }, [currentSectionQuestions]);

  // Filter questions according to search, section, type, and submission status
  const filteredQuestions = useMemo(() => {
    return examQuestions.filter((q) => {
      // Work item filter in review mode
      if (mode === 'review' && selectedSection !== 'all' && q.sectionId !== selectedSection) {
        return false;
      }

      // Question type filter in review mode (Single vs Multiple choice)
      if (mode === 'review' && selectedType !== 'all' && q.type !== selectedType) {
        return false;
      }

      // Status Filter (from submission result bar)
      const userAns = (userAnswers[q.id] || []).sort().join('');
      const realAns = [...q.answers].sort().join('');
      const isAnswered = userAns.length > 0;
      const isCorrect = userAns === realAns;

      if (statusFilter === 'unanswered' && isAnswered) return false;
      if (statusFilter === 'answered' && !isAnswered) return false;
      if (statusFilter === 'wrong' && (!isSubmitted || !isAnswered || isCorrect)) return false;
      if (statusFilter === 'correct' && (!isSubmitted || !isCorrect)) return false;

      // Search Query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchQ = q.question.toLowerCase().includes(query);
        const matchOpt = q.options.some((o) => o.text.toLowerCase().includes(query));
        const matchNum = String(q.number) === query;
        if (!matchQ && !matchOpt && !matchNum) return false;
      }

      return true;
    });
  }, [examQuestions, mode, selectedSection, selectedType, statusFilter, searchQuery, userAnswers, isSubmitted]);

  // Answered counter
  const answeredCount = useMemo(() => {
    return examQuestions.filter((q) => (userAnswers[q.id] || []).length > 0).length;
  }, [examQuestions, userAnswers]);

  // Scroll to question
  const scrollToQuestion = (qId: string) => {
    const el = document.getElementById(`qcard_${qId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans w-full max-w-full overflow-x-hidden">
      {/* Main App Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-5 overflow-hidden">
        {/* Mode Selector */}
        <ModeSelector
          currentMode={mode}
          selectedSection={selectedSection}
          selectedType={selectedType}
          counts={typeCounts}
          onSelectMode={handleSelectMode}
          onStartStandardMock={handleStartStandardMock}
          onSelectSection={setSelectedSection}
          onSelectType={setSelectedType}
        />

        {/* Filter Bar */}
        <FilterBar
          searchQuery={searchQuery}
          instantFeedback={instantFeedback}
          isSubmitted={isSubmitted}
          totalFiltered={filteredQuestions.length}
          mode={mode}
          revealAllAnswers={revealAllAnswers}
          onSearchChange={setSearchQuery}
          onToggleInstantFeedback={() => setInstantFeedback((prev) => !prev)}
          onToggleRevealAllAnswers={() => setRevealAllAnswers((prev) => !prev)}
          onShuffleQuestions={handleShuffleQuestions}
        />

        {/* Post-Submission Result Review Summary Box */}
        {isSubmitted && (
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-4 sm:p-6 shadow-xl border border-slate-700 w-full max-w-full overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                <div
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0 ${
                    parseFloat(examStats.score) >= 60
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {parseFloat(examStats.score) >= 60 ? (
                    <Award className="w-7 h-7 sm:w-8 sm:h-8" />
                  ) : (
                    <AlertTriangle className="w-7 h-7 sm:w-8 sm:h-8" />
                  )}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Kết Quả Bài Thi
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 ${
                        parseFloat(examStats.score) >= 60
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      {parseFloat(examStats.score) >= 60 ? 'ĐẠT (合格)' : 'CHƯA ĐẠT (不合格)'}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white mt-0.5 truncate">
                    {examStats.score} <span className="text-sm font-normal text-slate-400">/ 100 Điểm</span>
                    <span className="text-sm sm:text-base font-semibold text-slate-300 ml-2 sm:ml-3">
                      ({examStats.correct}/{examStats.total} câu đúng)
                    </span>
                  </h3>
                </div>
              </div>

              {/* Quick Filter Buttons for Wrong & Correct */}
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setStatusFilter('wrong')}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    statusFilter === 'wrong'
                      ? 'bg-rose-500 text-white ring-2 ring-rose-400'
                      : 'bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-900/50'
                  }`}
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Chỉ Xem {examStats.wrong} Câu Sai</span>
                </button>

                <button
                  onClick={() => setStatusFilter('correct')}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    statusFilter === 'correct'
                      ? 'bg-emerald-500 text-slate-950 ring-2 ring-emerald-400 font-black'
                      : 'bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-900/50'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  <span>Chỉ Xem {examStats.correct} Câu Đúng</span>
                </button>

                <button
                  onClick={() => setStatusFilter('all')}
                  className={`px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-xl text-xs font-semibold transition cursor-pointer shrink-0 ${
                    statusFilter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  Xem Tất Cả ({examStats.total})
                </button>

                <button
                  onClick={handleResetExam}
                  className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/20 shrink-0"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Làm Đề Mới</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Question List */}
        <div className="space-y-4 w-full max-w-full">
          {filteredQuestions.length === 0 ? (
            <div className="bg-white rounded-3xl p-8 sm:p-12 text-center border border-slate-200 shadow-xs w-full max-w-full">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center text-slate-400 mb-3">
                <Layers className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-1">Không có câu hỏi nào phù hợp</h3>
              <p className="text-sm text-slate-500 max-w-md mx-auto">
                Vui lòng điều chỉnh lại bộ lọc tìm kiếm hoặc chọn mục Work item khác.
              </p>
            </div>
          ) : (
              filteredQuestions.map((q, idx) => {
                const prevQ = idx > 0 ? filteredQuestions[idx - 1] : null;
                const isFirstOfSection = !prevQ || prevQ.sectionId !== q.sectionId;
                const isFirstOfType =
                  mode === 'exam'
                    ? !prevQ || prevQ.type !== q.type
                    : !prevQ || prevQ.type !== q.type || isFirstOfSection;

                return (
                  <React.Fragment key={q.id}>
                    {/* Work Item Header (in Review Mode) */}
                    {mode === 'review' && isFirstOfSection && (
                      <div
                        className={`rounded-2xl p-3.5 sm:p-5 shadow-xs border flex flex-wrap items-center justify-between gap-3 w-full max-w-full overflow-hidden break-words ${
                          q.sectionId === 'sec1'
                            ? 'bg-blue-50/90 border-blue-200 text-blue-950 mt-6 first:mt-0'
                            : q.sectionId === 'sec2'
                            ? 'bg-emerald-50/90 border-emerald-200 text-emerald-950 mt-6'
                            : q.sectionId === 'sec3'
                            ? 'bg-amber-50/90 border-amber-200 text-amber-950 mt-6'
                            : 'bg-rose-50/90 border-rose-200 text-rose-950 mt-6'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                          <div
                            className={`px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl font-black text-xs sm:text-sm text-white shadow-xs shrink-0 ${
                              q.sectionId === 'sec1'
                                ? 'bg-blue-600'
                                : q.sectionId === 'sec2'
                                ? 'bg-emerald-600'
                                : q.sectionId === 'sec3'
                                ? 'bg-amber-600'
                                : 'bg-rose-600'
                            }`}
                          >
                            工作項目 {q.sectionId === 'sec1' ? '01' : q.sectionId === 'sec2' ? '02' : q.sectionId === 'sec3' ? '03' : '04'}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="text-sm sm:text-lg font-black tracking-tight text-slate-900 break-words">
                              {q.sectionName}
                            </h3>
                            <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 break-words">
                              {q.sectionId === 'sec1' && 'Bao gồm phần cứng máy tính, CPU, bộ nhớ, cấu trúc dữ liệu, thuật toán sắp xếp, mạng OSI & TCP/IP.'}
                              {q.sectionId === 'sec2' && 'Bao gồm Microsoft Word, Excel (hàm, công thức, lọc dữ liệu), PowerPoint, Access, Photoshop.'}
                              {q.sectionId === 'sec3' && 'Bao gồm hệ điều hành Windows, Windows Server (AD, DNS, DHCP), Linux/Unix (lệnh, quyền tập tin, mạng).'}
                              {q.sectionId === 'sec4' && 'Bao gồm an toàn mạng, phòng chống virus, tường lửa, mã hóa, luật sở hữu trí tuệ và bảo vệ dữ liệu.'}
                            </p>
                          </div>
                        </div>
                        <div className="text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-slate-700 shrink-0">
                          {filteredQuestions.filter((item) => item.sectionId === q.sectionId).length} câu
                        </div>
                      </div>
                    )}

                    {/* Section Header in Exam Mode */}
                    {mode === 'exam' && isFirstOfType && (
                      <div
                        className={`rounded-2xl p-3.5 sm:p-5 shadow-xs border flex flex-wrap items-center justify-between gap-3 w-full max-w-full overflow-hidden break-words ${
                          q.type === 'single'
                            ? 'bg-blue-50/80 border-blue-200 text-blue-950'
                            : 'bg-amber-50/80 border-amber-200 text-amber-950 mt-6'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                          <div
                            className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center font-black text-xs sm:text-sm shrink-0 shadow-xs ${
                              q.type === 'single' ? 'bg-blue-600 text-white' : 'bg-amber-600 text-white'
                            }`}
                          >
                            {q.type === 'single' ? 'PHẦN 1' : 'PHẦN 2'}
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                              <span
                                className={`text-[11px] font-bold uppercase tracking-wider ${
                                  q.type === 'single' ? 'text-blue-700' : 'text-amber-800'
                                }`}
                              >
                                {q.type === 'single' ? '第一部分 · 單選題' : '第二部分 · 複選題'}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold tracking-wide ${
                                  q.type === 'single'
                                    ? 'bg-blue-200/80 text-blue-900'
                                    : 'bg-amber-200/80 text-amber-900'
                                }`}
                              >
                                {q.type === 'single' ? 'CHỌN 1 ĐÁP ÁN' : 'CHỌN NHIỀU ĐÁP ÁN (2-4)'}
                              </span>
                            </div>
                            <h4 className="text-sm sm:text-base font-black tracking-tight text-slate-900 mt-0.5 break-words">
                              {q.type === 'single'
                                ? 'CÂU HỎI ĐƠN CHỌN (單選題)'
                                : 'CÂU HỎI PHỨC CHỌN (複選題)'}
                            </h4>
                            <p className="text-[11px] sm:text-xs text-slate-600 break-words">
                              {q.type === 'single'
                                ? 'Mỗi câu có 4 phương án A/B/C/D, chỉ có DUY NHẤT 1 đáp án đúng.'
                                : 'Mỗi câu có từ 2 đến 4 đáp án đúng. Cần chọn đầy đủ tất cả phương án đúng để có điểm.'}
                            </p>
                          </div>
                        </div>
                        <div className="text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-slate-700 shrink-0">
                          {filteredQuestions.filter((item) => item.type === q.type).length} câu
                        </div>
                      </div>
                    )}

                    {/* Single / Multi divider in Review Mode */}
                    {mode === 'review' && isFirstOfType && (
                      <div className="pt-2 pb-1 w-full max-w-full overflow-hidden">
                        {q.type === 'single' ? (
                          <div className="flex items-center gap-2">
                            <span className="px-2.5 sm:px-3 py-1 rounded-lg text-[11px] sm:text-xs font-black uppercase tracking-wider bg-blue-100 text-blue-900 border border-blue-200 flex items-center gap-1.5 shadow-2xs shrink-0">
                              <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                              單選題 · CÂU HỎI CHỌN 1 ĐÁP ÁN
                            </span>
                            <div className="h-px bg-slate-200 flex-1"></div>
                          </div>
                        ) : (
                          <div className="bg-amber-50/90 border-2 border-amber-300 rounded-2xl p-3.5 sm:p-4.5 shadow-xs flex flex-wrap items-center justify-between gap-2.5 text-amber-950 w-full max-w-full break-words">
                            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-500 text-white font-black text-xs flex items-center justify-center shadow-xs shrink-0">
                                複選
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                                  <span className="text-xs font-black uppercase tracking-wider text-amber-900">
                                    複選題 · CÂU HỎI CHỌN NHIỀU ĐÁP ÁN
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-amber-200/90 text-amber-950 border border-amber-300 shrink-0">
                                    2 - 4 ĐÁP ÁN ĐÚNG
                                  </span>
                                </div>
                                <p className="text-[11px] sm:text-xs text-amber-800/90 mt-0.5 font-medium break-words">
                                  ⚠️ Thí sinh phải chọn đúng toàn bộ các phương án chính xác mới được tính điểm.
                                </p>
                              </div>
                            </div>
                            <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-white border border-amber-200 text-amber-900 shrink-0">
                              Phần Phức chọn
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <QuestionCard
                      question={q}
                      index={idx}
                      selectedOptions={userAnswers[q.id] || []}
                      isSubmitted={isSubmitted}
                      instantFeedback={instantFeedback}
                      revealAnswer={mode === 'review' && revealAllAnswers}
                      mode={mode}
                      onSelectOption={(optId) => handleSelectOption(q.id, optId, q.type === 'multiple')}
                    />
                  </React.Fragment>
                );
              })
            )}

            {/* Bottom Submit Banner */}
            {filteredQuestions.length > 0 && !isSubmitted && (
              <div className="bg-white rounded-2xl p-4 sm:p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-3 sm:gap-4 w-full max-w-full">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">Hoàn thành bài làm của bạn</h4>
                  <p className="text-xs text-slate-500">
                    Đã hoàn thành {answeredCount}/{examQuestions.length} câu hỏi. Hãy kiểm tra kỹ trước khi nộp bài.
                  </p>
                </div>
                <button
                  onClick={() => handleSubmitExam(false)}
                  className="px-5 sm:px-6 py-2.5 sm:py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md shadow-emerald-600/20 transition active:scale-95 flex items-center gap-2 cursor-pointer whitespace-nowrap"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Nộp Bài & Chấm Điểm</span>
                </button>
              </div>
            )}
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 p-3 rounded-full bg-slate-900 text-white shadow-xl hover:bg-blue-600 transition active:scale-90 z-30 cursor-pointer"
          title="Lên đầu trang"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* Modals */}
      <ResultModal
        isOpen={showResultModal}
        questions={examQuestions}
        userAnswers={userAnswers}
        timeSpentSeconds={timeSpentSeconds}
        onClose={() => setShowResultModal(false)}
        onRetake={handleResetExam}
        onReviewWrongOnly={() => {
          setShowResultModal(false);
          setStatusFilter('wrong');
        }}
      />
    </div>
  );
}
