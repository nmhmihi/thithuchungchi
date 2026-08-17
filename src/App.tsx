import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Header } from './components/Header';
import { ModeSelector } from './components/ModeSelector';
import { FilterBar } from './components/FilterBar';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ResultModal } from './components/ResultModal';
import { OfflineDownloadModal } from './components/OfflineDownloadModal';
import {
  ALL_QUESTIONS,
  SECTION_1_QUESTIONS,
  SECTION_2_QUESTIONS,
  SECTION_3_QUESTIONS,
  SECTION_4_QUESTIONS,
  SECTIONS,
  generateMockExam,
  sortQuestionsByType,
} from './data';
import { AppMode, Question, QuestionType } from './types';
import { Layers, RotateCcw, Award, CheckCircle2, ChevronUp, AlertTriangle, Shuffle, BarChart2, Check, X } from 'lucide-react';

export default function App() {
  // Mode & Section State
  const [mode, setMode] = useState<AppMode>('exam');
  const [currentSection, setCurrentSection] = useState<'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4'>('all');

  // Question Pool State
  const [examQuestions, setExamQuestions] = useState<Question[]>(() => generateMockExam(80));

  // User State
  const [userAnswers, setUserAnswers] = useState<Record<string, string[]>>({});
  const [bookmarks, setBookmarks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('app_bookmarks_11800');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [mistakes, setMistakes] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('app_mistakes_11800');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | QuestionType>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'unanswered' | 'answered' | 'bookmarked' | 'wrong' | 'correct'>('all');
  const [instantFeedback, setInstantFeedback] = useState(false);
  const [showTranslation, setShowTranslation] = useState(() => {
    try {
      const saved = localStorage.getItem('app_show_translation');
      return saved !== null ? saved === 'true' : true;
    } catch {
      return true;
    }
  });

  // Exam Progress State
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(60 * 60); // 60 mins default
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  const [timeSpentSeconds, setTimeSpentSeconds] = useState(0);

  // Modals
  const [showResultModal, setShowResultModal] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Save Bookmarks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('app_bookmarks_11800', JSON.stringify(bookmarks));
    } catch (e) {
      console.error(e);
    }
  }, [bookmarks]);

  // Save Mistakes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('app_mistakes_11800', JSON.stringify(mistakes));
    } catch (e) {
      console.error(e);
    }
  }, [mistakes]);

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

    if (newMode === 'exam') {
      setExamQuestions(generateMockExam(80));
      setTimerSeconds(60 * 60);
      setIsTimerRunning(true);
      setTimeSpentSeconds(0);
      setInstantFeedback(false);
    } else if (newMode === 'practice') {
      setExamQuestions(sortQuestionsByType(getQuestionsBySection(currentSection)));
      setIsTimerRunning(false);
      setInstantFeedback(true);
    } else if (newMode === 'mistakes') {
      const mistakeList = ALL_QUESTIONS.filter((q) => mistakes[q.id]);
      setExamQuestions(sortQuestionsByType(mistakeList));
      setIsTimerRunning(false);
      setInstantFeedback(true);
    } else if (newMode === 'bookmarks') {
      const bookmarkList = ALL_QUESTIONS.filter((q) => bookmarks[q.id]);
      setExamQuestions(sortQuestionsByType(bookmarkList));
      setIsTimerRunning(false);
      setInstantFeedback(true);
    } else if (newMode === 'review') {
      setExamQuestions(sortQuestionsByType(ALL_QUESTIONS));
      setIsTimerRunning(false);
      setInstantFeedback(true);
    }
  };

  const getQuestionsBySection = (secId: string) => {
    switch (secId) {
      case 'sec1':
        return SECTION_1_QUESTIONS;
      case 'sec2':
        return SECTION_2_QUESTIONS;
      case 'sec3':
        return SECTION_3_QUESTIONS;
      case 'sec4':
        return SECTION_4_QUESTIONS;
      default:
        return ALL_QUESTIONS;
    }
  };

  const handleSelectSection = (secId: 'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4') => {
    setCurrentSection(secId);
    setExamQuestions(sortQuestionsByType(getQuestionsBySection(secId)));
    setUserAnswers({});
    setIsSubmitted(false);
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

  // Toggle Bookmark
  const handleToggleBookmark = (qId: string) => {
    setBookmarks((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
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

    // Record mistakes
    const newMistakes = { ...mistakes };
    examQuestions.forEach((q) => {
      const userAns = (userAnswers[q.id] || []).sort().join('');
      const realAns = [...q.answers].sort().join('');
      if (userAns !== realAns) {
        newMistakes[q.id] = true;
      } else {
        delete newMistakes[q.id];
      }
    });
    setMistakes(newMistakes);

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
      // Shuffle existing questions for practice / mistakes / review while keeping Single and Multi separated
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

  // Filter questions according to search, type, and status
  const filteredQuestions = useMemo(() => {
    return examQuestions.filter((q) => {
      // Type Filter
      if (typeFilter !== 'all' && q.type !== typeFilter) return false;

      // Status Filter
      const userAns = (userAnswers[q.id] || []).sort().join('');
      const realAns = [...q.answers].sort().join('');
      const isAnswered = userAns.length > 0;
      const isCorrect = userAns === realAns;
      const isBookmarked = !!bookmarks[q.id];

      if (statusFilter === 'unanswered' && isAnswered) return false;
      if (statusFilter === 'answered' && !isAnswered) return false;
      if (statusFilter === 'bookmarked' && !isBookmarked) return false;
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
  }, [examQuestions, typeFilter, statusFilter, searchQuery, userAnswers, bookmarks, isSubmitted]);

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
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      {/* Sticky Header */}
      <Header
        mode={mode}
        timerSeconds={timerSeconds}
        isTimerRunning={isTimerRunning}
        isSubmitted={isSubmitted}
        answeredCount={answeredCount}
        totalCount={examQuestions.length}
        onToggleTimer={() => setIsTimerRunning((prev) => !prev)}
        onResetTimer={() => setTimerSeconds(60 * 60)}
        onSubmitExam={() => handleSubmitExam(false)}
        onResetExam={handleResetExam}
        onOpenDownloadModal={() => setShowDownloadModal(true)}
      />

      {/* Main App Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* Mode Selector */}
        <ModeSelector
          currentMode={mode}
          currentSection={currentSection}
          mistakesCount={Object.keys(mistakes).length}
          bookmarksCount={Object.keys(bookmarks).length}
          onSelectMode={handleSelectMode}
          onSelectSection={handleSelectSection}
          onStartStandardMock={handleStartStandardMock}
        />

        {/* Filter Bar */}
        <FilterBar
          searchQuery={searchQuery}
          typeFilter={typeFilter}
          statusFilter={statusFilter}
          instantFeedback={instantFeedback}
          showTranslation={showTranslation}
          isSubmitted={isSubmitted}
          totalFiltered={filteredQuestions.length}
          onSearchChange={setSearchQuery}
          onTypeFilterChange={setTypeFilter}
          onStatusFilterChange={setStatusFilter}
          onToggleInstantFeedback={() => setInstantFeedback((prev) => !prev)}
          onToggleTranslation={() => {
            setShowTranslation((prev) => {
              const next = !prev;
              try {
                localStorage.setItem('app_show_translation', String(next));
              } catch (e) {
                console.error(e);
              }
              return next;
            });
          }}
          onShuffleQuestions={handleShuffleQuestions}
        />

        {/* Post-Submission Result Review Summary Box */}
        {isSubmitted && (
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-5 sm:p-6 shadow-xl border border-slate-700">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div
                  className={`w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-2xl shrink-0 ${
                    parseFloat(examStats.score) >= 60
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {parseFloat(examStats.score) >= 60 ? (
                    <Award className="w-8 h-8" />
                  ) : (
                    <AlertTriangle className="w-8 h-8" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Kết Quả Bài Thi
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                        parseFloat(examStats.score) >= 60
                          ? 'bg-emerald-500 text-slate-950'
                          : 'bg-rose-500 text-white'
                      }`}
                    >
                      {parseFloat(examStats.score) >= 60 ? 'ĐẠT (合格)' : 'CHƯA ĐẠT (不合格)'}
                    </span>
                  </div>
                  <h3 className="text-2xl font-black text-white mt-0.5">
                    {examStats.score} <span className="text-sm font-normal text-slate-400">/ 100 Điểm</span>
                    <span className="text-base font-semibold text-slate-300 ml-3">
                      ({examStats.correct}/{examStats.total} câu đúng)
                    </span>
                  </h3>
                </div>
              </div>

              {/* Quick Filter Buttons for Wrong & Correct */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => setStatusFilter('wrong')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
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
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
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
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                    statusFilter === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                  }`}
                >
                  Xem Tất Cả ({examStats.total})
                </button>

                <button
                  onClick={handleResetExam}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/20"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  <span>Làm Đề Mới (Đổi Thứ Tự Ngẫu Nhiên)</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Question List & Navigator Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
          {/* Main Question Cards Column */}
          <div className="lg:col-span-3 space-y-4">
            {filteredQuestions.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-xs">
                <div className="w-16 h-16 rounded-2xl bg-slate-100 mx-auto flex items-center justify-center text-slate-400 mb-3">
                  <Layers className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">Không có câu hỏi nào phù hợp</h3>
                <p className="text-sm text-slate-500 max-w-md mx-auto">
                  Vui lòng điều chỉnh lại bộ lọc tìm kiếm hoặc chuyển sang chế độ ôn tập khác.
                </p>
              </div>
            ) : (
              filteredQuestions.map((q, idx) => {
                const isFirstOfType = idx === 0 || filteredQuestions[idx - 1].type !== q.type;
                return (
                  <React.Fragment key={q.id}>
                    {isFirstOfType && (
                      <div
                        className={`rounded-2xl p-4 sm:p-5 shadow-xs border flex flex-wrap items-center justify-between gap-3 ${
                          q.type === 'single'
                            ? 'bg-blue-50/80 border-blue-200 text-blue-950'
                            : 'bg-amber-50/80 border-amber-200 text-amber-950 mt-6'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 shadow-xs ${
                              q.type === 'single' ? 'bg-blue-600 text-white' : 'bg-amber-600 text-white'
                            }`}
                          >
                            {q.type === 'single' ? 'PHẦN 1' : 'PHẦN 2'}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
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
                            <h4 className="text-base font-black tracking-tight text-slate-900 mt-0.5">
                              {q.type === 'single'
                                ? 'CÂU HỎI ĐƠN CHỌN (單選題)'
                                : 'CÂU HỎI PHỨC CHỌN (複選題)'}
                            </h4>
                            <p className="text-xs text-slate-600">
                              {q.type === 'single'
                                ? 'Mỗi câu có 4 phương án A/B/C/D, chỉ có DUY NHẤT 1 đáp án đúng.'
                                : 'Mỗi câu có từ 2 đến 4 đáp án đúng. Cần chọn đầy đủ tất cả phương án đúng để có điểm.'}
                            </p>
                          </div>
                        </div>
                        <div className="text-xs font-bold px-3 py-1.5 rounded-xl bg-white border border-slate-200 shadow-2xs text-slate-700">
                          {filteredQuestions.filter((item) => item.type === q.type).length} câu hỏi
                        </div>
                      </div>
                    )}
                    <QuestionCard
                      question={q}
                      index={idx}
                      selectedOptions={userAnswers[q.id] || []}
                      isBookmarked={!!bookmarks[q.id]}
                      isSubmitted={isSubmitted}
                      instantFeedback={instantFeedback}
                      showTranslation={showTranslation}
                      onSelectOption={(optId) => handleSelectOption(q.id, optId, q.type === 'multiple')}
                      onToggleBookmark={() => handleToggleBookmark(q.id)}
                    />
                  </React.Fragment>
                );
              })
            )}

            {/* Bottom Submit Banner */}
            {filteredQuestions.length > 0 && !isSubmitted && (
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Hoàn thành bài làm của bạn</h4>
                  <p className="text-xs text-slate-500">
                    Đã hoàn thành {answeredCount}/{examQuestions.length} câu hỏi. Hãy kiểm tra kỹ trước khi nộp bài.
                  </p>
                </div>
                <button
                  onClick={() => handleSubmitExam(false)}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-md shadow-emerald-600/20 transition active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Nộp Bài & Chấm Điểm (交卷)</span>
                </button>
              </div>
            )}
          </div>

          {/* Sticky Sidebar Navigator */}
          <div className="hidden lg:block lg:col-span-1">
            <QuestionNavigator
              questions={examQuestions}
              userAnswers={userAnswers}
              bookmarks={bookmarks}
              isSubmitted={isSubmitted}
              onScrollToQuestion={scrollToQuestion}
            />
          </div>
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

      <OfflineDownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />
    </div>
  );
}
