'use client';

import React, { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from 'react';
import {
  LanguageMode,
  LearningState,
  MockTestRecord,
  ThemeMode,
} from '@/types/physics';

const STORAGE_KEY = 'neet-physics-hub-v1';
const STORAGE_EVENT = 'neet-physics-hub-change';

const DEFAULT_STATE: LearningState = {
  theme: 'light',
  language: 'both',
  learnedFormulas: [],
  completedChapters: [],
  bookmarkedFormulas: [],
  bookmarkedQuestions: [],
  recentChapters: [],
  questionAttempts: {},
  mockTestHistory: [],
};

let cachedRaw: string | null | undefined = undefined;
let cachedSnapshot: LearningState = DEFAULT_STATE;

function parseSnapshot(raw: string | null): LearningState {
  if (!raw) return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<LearningState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      learnedFormulas: Array.isArray(parsed.learnedFormulas) ? parsed.learnedFormulas : [],
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      bookmarkedFormulas: Array.isArray(parsed.bookmarkedFormulas) ? parsed.bookmarkedFormulas : [],
      bookmarkedQuestions: Array.isArray(parsed.bookmarkedQuestions) ? parsed.bookmarkedQuestions : [],
      recentChapters: Array.isArray(parsed.recentChapters) ? parsed.recentChapters : [],
      questionAttempts:
        parsed.questionAttempts && typeof parsed.questionAttempts === 'object'
          ? parsed.questionAttempts
          : {},
      mockTestHistory: Array.isArray(parsed.mockTestHistory) ? parsed.mockTestHistory : [],
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function getClientSnapshot(): LearningState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      if (raw === null) {
        const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
        cachedSnapshot = prefersDark
          ? { ...DEFAULT_STATE, theme: 'dark' }
          : DEFAULT_STATE;
      } else {
        cachedSnapshot = parseSnapshot(raw);
      }
    }
    return cachedSnapshot;
  } catch {
    return DEFAULT_STATE;
  }
}

function getServerSnapshot(): LearningState {
  return DEFAULT_STATE;
}

function subscribeToStore(callback: () => void): () => void {
  const handleStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === STORAGE_KEY) {
      cachedRaw = undefined;
      callback();
    }
  };
  const handleCustom = () => callback();

  window.addEventListener('storage', handleStorage);
  window.addEventListener(STORAGE_EVENT, handleCustom);
  return () => {
    window.removeEventListener('storage', handleStorage);
    window.removeEventListener(STORAGE_EVENT, handleCustom);
  };
}

function writeSnapshot(updater: (prev: LearningState) => LearningState) {
  const prev = getClientSnapshot();
  const next = updater(prev);
  try {
    const serialized = JSON.stringify(next);
    cachedRaw = serialized;
    cachedSnapshot = next;
    window.localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(STORAGE_EVENT));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

const emptySubscribe = () => () => {};

interface LearningContextValue {
  state: LearningState;
  isHydrated: boolean;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLanguage: (lang: LanguageMode) => void;
  toggleFormulaBookmark: (formulaId: string) => void;
  toggleQuestionBookmark: (questionId: string) => void;
  toggleFormulaLearned: (formulaId: string) => void;
  toggleChapterCompleted: (chapterId: string) => void;
  markChapterVisited: (chapterId: string) => void;
  recordQuestionAttempt: (
    questionId: string,
    selectedOption: number,
    isCorrect: boolean,
    mode?: 'practice' | 'mock'
  ) => void;
  clearQuestionAttempt: (questionId: string) => void;
  saveMockTestRecord: (record: MockTestRecord) => void;
  resetAllProgress: () => void;
}

const LearningContext = createContext<LearningContextValue | undefined>(undefined);

export function LearningProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribeToStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  // Sync HTML dark class with external DOM
  useEffect(() => {
    if (!isHydrated) return;
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme, isHydrated]);

  const setTheme = useCallback((theme: ThemeMode) => {
    writeSnapshot((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    writeSnapshot((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  }, []);

  const setLanguage = useCallback((language: LanguageMode) => {
    writeSnapshot((prev) => ({ ...prev, language }));
  }, []);

  const toggleFormulaBookmark = useCallback((formulaId: string) => {
    writeSnapshot((prev) => {
      const exists = prev.bookmarkedFormulas.includes(formulaId);
      return {
        ...prev,
        bookmarkedFormulas: exists
          ? prev.bookmarkedFormulas.filter((id) => id !== formulaId)
          : [formulaId, ...prev.bookmarkedFormulas],
      };
    });
  }, []);

  const toggleQuestionBookmark = useCallback((questionId: string) => {
    writeSnapshot((prev) => {
      const exists = prev.bookmarkedQuestions.includes(questionId);
      return {
        ...prev,
        bookmarkedQuestions: exists
          ? prev.bookmarkedQuestions.filter((id) => id !== questionId)
          : [questionId, ...prev.bookmarkedQuestions],
      };
    });
  }, []);

  const toggleFormulaLearned = useCallback((formulaId: string) => {
    writeSnapshot((prev) => {
      const exists = prev.learnedFormulas.includes(formulaId);
      return {
        ...prev,
        learnedFormulas: exists
          ? prev.learnedFormulas.filter((id) => id !== formulaId)
          : [...prev.learnedFormulas, formulaId],
      };
    });
  }, []);

  const toggleChapterCompleted = useCallback((chapterId: string) => {
    writeSnapshot((prev) => {
      const exists = prev.completedChapters.includes(chapterId);
      return {
        ...prev,
        completedChapters: exists
          ? prev.completedChapters.filter((id) => id !== chapterId)
          : [...prev.completedChapters, chapterId],
      };
    });
  }, []);

  const markChapterVisited = useCallback((chapterId: string) => {
    writeSnapshot((prev) => {
      if (prev.recentChapters[0]?.chapterId === chapterId) {
        return prev;
      }
      const filtered = prev.recentChapters.filter((entry) => entry.chapterId !== chapterId);
      return {
        ...prev,
        recentChapters: [{ chapterId, visitedAt: Date.now() }, ...filtered].slice(0, 6),
      };
    });
  }, []);

  const recordQuestionAttempt = useCallback(
    (
      questionId: string,
      selectedOption: number,
      isCorrect: boolean,
      mode: 'practice' | 'mock' = 'practice'
    ) => {
      writeSnapshot((prev) => ({
        ...prev,
        questionAttempts: {
          ...prev.questionAttempts,
          [questionId]: {
            selectedOption,
            isCorrect,
            timestamp: Date.now(),
            mode,
          },
        },
      }));
    },
    []
  );

  const clearQuestionAttempt = useCallback((questionId: string) => {
    writeSnapshot((prev) => {
      const next = { ...prev.questionAttempts };
      delete next[questionId];
      return { ...prev, questionAttempts: next };
    });
  }, []);

  const saveMockTestRecord = useCallback((record: MockTestRecord) => {
    writeSnapshot((prev) => ({
      ...prev,
      mockTestHistory: [record, ...prev.mockTestHistory].slice(0, 20),
    }));
  }, []);

  const resetAllProgress = useCallback(() => {
    writeSnapshot((prev) => ({
      ...DEFAULT_STATE,
      theme: prev.theme,
      language: prev.language,
    }));
  }, []);

  return (
    <LearningContext.Provider
      value={{
        state,
        isHydrated,
        setTheme,
        toggleTheme,
        setLanguage,
        toggleFormulaBookmark,
        toggleQuestionBookmark,
        toggleFormulaLearned,
        toggleChapterCompleted,
        markChapterVisited,
        recordQuestionAttempt,
        clearQuestionAttempt,
        saveMockTestRecord,
        resetAllProgress,
      }}
    >
      {children}
    </LearningContext.Provider>
  );
}

export function useLearning() {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning must be used inside LearningProvider');
  }
  return ctx;
}
