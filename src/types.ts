export type QuestionType = 'single' | 'multiple';

export interface Option {
  id: string; // '1', '2', '3', '4'
  label: string; // 'A', 'B', 'C', 'D' (or ①, ②, ③, ④)
  text: string;
  textVi?: string; // Vietnamese translation
}

export interface Question {
  id: string;
  sectionId: 'sec1' | 'sec2' | 'sec3' | 'sec4';
  sectionName: string;
  number: number;
  type: QuestionType;
  question: string;
  questionVi?: string; // Vietnamese translation
  options: Option[];
  answers: string[]; // e.g. ['3'] or ['1', '3', '4']
  explanation?: string;
  explanationVi?: string; // Vietnamese explanation
  imageUrl?: string;
}

export interface SectionInfo {
  id: 'sec1' | 'sec2' | 'sec3' | 'sec4';
  code: string;
  title: string;
  titleVi: string;
  description: string;
  totalQuestions: number;
  singleCount: number;
  multiCount: number;
  color: string;
}

export type AppMode = 'exam' | 'practice' | 'review' | 'mistakes' | 'bookmarks';

export interface ExamSettings {
  mode: AppMode;
  sectionFilter: 'all' | 'sec1' | 'sec2' | 'sec3' | 'sec4';
  typeFilter: 'all' | 'single' | 'multiple';
  questionCount: number; // 80 for standard exam, or custom
  timeLimitMinutes: number; // 60 or 100 or 0 (unlimited)
  instantFeedback: boolean; // Show answer right after selecting in practice mode
  shuffleQuestions: boolean;
  shuffleOptions: boolean;
}

export interface UserAnswerState {
  selectedOptions: string[]; // array of option ids: ['1'], ['1', '2']
  isBookmarked: boolean;
  isAnswered: boolean;
  isCorrect?: boolean;
}

export interface ExamHistoryItem {
  id: string;
  date: string;
  mode: AppMode;
  totalQuestions: number;
  correctCount: number;
  score: number;
  timeSpentSeconds: number;
  sectionStats: Record<string, { total: number; correct: number }>;
}
