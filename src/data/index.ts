import { Question, SectionInfo } from '../types';
import sec1Data from './section1.json';
import sec2Data from './section2.json';
import sec3Data from './section3.json';
import sec4Data from './section4.json';

export const SECTION_1_QUESTIONS: Question[] = sec1Data as Question[];
export const SECTION_2_QUESTIONS: Question[] = sec2Data as Question[];
export const SECTION_3_QUESTIONS: Question[] = sec3Data as Question[];
export const SECTION_4_QUESTIONS: Question[] = sec4Data as Question[];

export const ALL_QUESTIONS: Question[] = [
  ...SECTION_1_QUESTIONS,
  ...SECTION_2_QUESTIONS,
  ...SECTION_3_QUESTIONS,
  ...SECTION_4_QUESTIONS,
];

export const SECTIONS: SectionInfo[] = [
  {
    id: 'sec1',
    code: '01',
    title: '工作項目 01：電腦概論',
    titleVi: 'Kiến thức chung về Máy tính & Mạng',
    description: 'Bao gồm phần cứng máy tính, CPU, bộ nhớ, cấu trúc dữ liệu, thuật toán sắp xếp, giao thức mạng OSI & TCP/IP, Big Data, NoSQL, IoT, v.v.',
    totalQuestions: SECTION_1_QUESTIONS.length,
    singleCount: SECTION_1_QUESTIONS.filter((q) => q.type === 'single').length,
    multiCount: SECTION_1_QUESTIONS.filter((q) => q.type === 'multiple').length,
    color: 'blue',
  },
  {
    id: 'sec2',
    code: '02',
    title: '工作項目 02：應用軟體使用',
    titleVi: 'Sử dụng Phần mềm Ứng dụng',
    description: 'Thao tác nâng cao Microsoft Word, Excel (hàm, công thức, lọc dữ liệu), PowerPoint, Access (SQL, quan hệ bảng), Photoshop, v.v.',
    totalQuestions: SECTION_2_QUESTIONS.length,
    singleCount: SECTION_2_QUESTIONS.filter((q) => q.type === 'single').length,
    multiCount: SECTION_2_QUESTIONS.filter((q) => q.type === 'multiple').length,
    color: 'emerald',
  },
  {
    id: 'sec3',
    code: '03',
    title: '工作項目 03：系統軟體使用',
    titleVi: 'Sử dụng Phần mềm Hệ thống',
    description: 'Quản trị hệ điều hành Windows, Windows Server (AD, DNS, DHCP, Hyper-V), Linux/Unix (lệnh, quyền tập tin, cấu hình mạng), quản lý tiến trình, bộ nhớ ảo.',
    totalQuestions: SECTION_3_QUESTIONS.length,
    singleCount: SECTION_3_QUESTIONS.filter((q) => q.type === 'single').length,
    multiCount: SECTION_3_QUESTIONS.filter((q) => q.type === 'multiple').length,
    color: 'amber',
  },
  {
    id: 'sec4',
    code: '04',
    title: '工作項目 04：資訊安全',
    titleVi: 'An Toàn Thông Tin & Pháp Luật',
    description: 'Bảo mật mạng, phòng chống virus/malware, tường lửa Firewall/IDPS, mã hóa đối xứng/bất đối xứng, tấn công SQL Injection, luật sở hữu trí tuệ và bảo vệ dữ liệu cá nhân.',
    totalQuestions: SECTION_4_QUESTIONS.length,
    singleCount: SECTION_4_QUESTIONS.filter((q) => q.type === 'single').length,
    multiCount: SECTION_4_QUESTIONS.filter((q) => q.type === 'multiple').length,
    color: 'rose',
  },
];

/**
 * Helper to sort questions strictly grouped by Work item (01 -> 02 -> 03 -> 04),
 * and within each Work item: Single Choice first, then Multiple Choice.
 */
export function sortQuestionsByWorkItem(questions: Question[]): Question[] {
  const secOrder: Record<string, number> = { sec1: 1, sec2: 2, sec3: 3, sec4: 4 };
  return [...questions].sort((a, b) => {
    const secDiff = (secOrder[a.sectionId] || 0) - (secOrder[b.sectionId] || 0);
    if (secDiff !== 0) return secDiff;
    if (a.type !== b.type) {
      return a.type === 'single' ? -1 : 1;
    }
    return a.number - b.number;
  });
}

/**
 * Helper to separate questions by type: Single Choice (單選題) first, Multiple Choice (複選題) second
 */
export function sortQuestionsByType(questions: Question[]): Question[] {
  const single = questions.filter((q) => q.type === 'single');
  const multi = questions.filter((q) => q.type === 'multiple');
  return [...single, ...multi];
}

/**
 * Generate standard official-style mock exam (e.g. 80 questions: 60 single choice + 20 multi-choice)
 * Note: Single-choice questions appear first (1-60), followed by Multiple-choice questions (61-80),
 * each randomized within its own category.
 */
export function generateMockExam(totalCount = 80, singleRatio = 0.75): Question[] {
  const singlePool = ALL_QUESTIONS.filter((q) => q.type === 'single');
  const multiPool = ALL_QUESTIONS.filter((q) => q.type === 'multiple');

  const targetSingle = Math.min(Math.round(totalCount * singleRatio), singlePool.length);
  const targetMulti = Math.min(totalCount - targetSingle, multiPool.length);

  const shuffledSingle = [...singlePool].sort(() => Math.random() - 0.5);
  const shuffledMulti = [...multiPool].sort(() => Math.random() - 0.5);

  // Keep single choice questions first, followed by multiple choice questions
  return [
    ...shuffledSingle.slice(0, targetSingle),
    ...shuffledMulti.slice(0, targetMulti),
  ];
}
