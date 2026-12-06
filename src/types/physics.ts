export type LanguageMode = 'en' | 'hi' | 'both';
export type ThemeMode = 'light' | 'dark';
export type Difficulty = 'easy' | 'medium' | 'hard';
export type QuestionCategory = 'pyq' | 'practice';

export interface BilingualText {
  en: string;
  hi: string;
}

export interface VariableInfo {
  symbol: string;
  meaning: BilingualText;
  unit: string;
}

export interface FormulaExample {
  problem: BilingualText;
  solution: BilingualText;
}

export type FormulaSourceType =
  | 'theory'
  | 'derived'
  | 'special-case'
  | 'experiment'
  | 'example';

export type VerificationStatus = 'verified' | 'needs-verification';

export type SyllabusStatus =
  | 'current-neet'
  | 'supplementary-foundation'
  | 'outside-syllabus'
  | 'needs-verification';

export interface Formula {
  id: string;
  chapterId: string;
  topic: BilingualText;
  subtopic?: BilingualText;
  name: BilingualText;
  latex: string;
  plainText: string;
  equivalentForms?: string[];
  explanation: BilingualText;
  variables: VariableInfo[];
  siUnit: string;
  dimensionalFormula: string;
  conditionsOfApplicability: BilingualText;
  whenToUse: BilingualText;
  example: FormulaExample;
  shortcuts: {
    en: string[];
    hi: string[];
  };
  commonMistakes: {
    en: string[];
    hi: string[];
  };
  specialCases: {
    en: string[];
    hi: string[];
  };
  relatedFormulaIds: string[];
  sourceModule?: string;
  sourcePdfPage?: number;
  sourceChapter?: string;
  sourceType?: FormulaSourceType;
  verificationStatus?: VerificationStatus;
  syllabusStatus?: SyllabusStatus;
}

export interface Chapter {
  id: string;
  unitNumber: number;
  slug: string;
  title: BilingualText;
  classLevel: 11 | 12;
  summary: BilingualText;
  syllabusTopics: BilingualText[];
  excludedNote?: BilingualText;
  weightage: 'High' | 'Medium' | 'Core';
  estimatedMinutes: number;
  iconName: string;
}

export interface Question {
  id: string;
  chapterId: string;
  topic: BilingualText;
  difficulty: Difficulty;
  category: QuestionCategory;
  examYear?: string; // ONLY populated for verified NEET/AIPMT PYQs
  sourceAttribution: string;
  answerStatus?: 'verified' | 'disputed';
  disputedNote?: BilingualText;
  question: BilingualText;
  options: {
    en: [string, string, string, string];
    hi: [string, string, string, string];
  };
  correctIndex: 0 | 1 | 2 | 3;
  solution: BilingualText;
  formulaUsedText: string;
  formulaUsedIds: string[];
}

export interface QuestionAttempt {
  selectedOption: number;
  isCorrect: boolean;
  timestamp: number;
  mode: 'practice' | 'mock';
}

export interface RecentChapterEntry {
  chapterId: string;
  visitedAt: number;
}

export interface MockTestRecord {
  id: string;
  date: number;
  title: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  score: number;
  maxScore: number;
  durationSeconds: number;
  chapterBreakdown: Record<string, { correct: number; attempted: number; total: number }>;
}

export interface LearningState {
  theme: ThemeMode;
  language: LanguageMode;
  learnedFormulas: string[];
  completedChapters: string[];
  bookmarkedFormulas: string[];
  bookmarkedQuestions: string[];
  recentChapters: RecentChapterEntry[];
  questionAttempts: Record<string, QuestionAttempt>;
  mockTestHistory: MockTestRecord[];
}
