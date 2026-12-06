'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  Sparkles,
  Timer,
  Trophy,
  XCircle,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '@/data/chapters';
import { ALL_QUESTIONS } from '@/data/questions';
import { Difficulty, MockTestRecord, Question, QuestionCategory } from '@/types/physics';
import { useLearning } from '@/context/LearningContext';
import { RichMathText } from '@/components/MathRenderer';
import { pickText } from '@/lib/i18n';

type TestStage = 'setup' | 'running' | 'result';

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function MockTestPage() {
  const { state, saveMockTestRecord, recordQuestionAttempt } = useLearning();
  const lang = state.language;

  const [stage, setStage] = useState<TestStage>('setup');

  // Setup config
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | Difficulty>('all');
  const [sourceFilter, setSourceFilter] = useState<'all' | QuestionCategory>('all');
  const [questionLimit, setQuestionLimit] = useState<number>(20);
  const [durationMinutes, setDurationMinutes] = useState<number>(25);
  const [testTitle, setTestTitle] = useState<string>('NEET Physics Timed Mock');

  // Active exam state
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [markedReview, setMarkedReview] = useState<Record<string, boolean>>({});
  const [visited, setVisited] = useState<Record<string, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(0);
  const [initialDuration, setInitialDuration] = useState(0);
  const [confirmSubmit, setConfirmSubmit] = useState(false);

  // Result state
  const [latestResult, setLatestResult] = useState<MockTestRecord | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'correct' | 'incorrect' | 'unattempted'>('all');

  const availablePool = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (chapterFilter !== 'all' && q.chapterId !== chapterFilter) return false;
      if (difficultyFilter !== 'all' && q.difficulty !== difficultyFilter) return false;
      if (sourceFilter !== 'all' && q.category !== sourceFilter) return false;
      return true;
    });
  }, [chapterFilter, difficultyFilter, sourceFilter]);

  const startTest = (
    customTitle: string,
    pool: Question[],
    count: number,
    minutes: number
  ) => {
    const picked = shuffleArray(pool).slice(0, Math.min(count, pool.length));
    if (picked.length === 0) return;
    setTestTitle(customTitle);
    setExamQuestions(picked);
    setCurrentIndex(0);
    setAnswers({});
    setMarkedReview({});
    setVisited({ [picked[0].id]: true });
    const secs = minutes * 60;
    setInitialDuration(secs);
    setTimeLeft(secs);
    setConfirmSubmit(false);
    setLatestResult(null);
    setStage('running');
  };

  const finishTest = useCallback(() => {
    if (stage !== 'running') return;
    let attempted = 0;
    let correct = 0;
    let incorrect = 0;
    const chapterBreakdown: Record<string, { correct: number; attempted: number; total: number }> = {};

    for (const q of examQuestions) {
      if (!chapterBreakdown[q.chapterId]) {
        chapterBreakdown[q.chapterId] = { correct: 0, attempted: 0, total: 0 };
      }
      chapterBreakdown[q.chapterId].total += 1;

      const ans = answers[q.id];
      if (typeof ans === 'number') {
        attempted += 1;
        chapterBreakdown[q.chapterId].attempted += 1;
        const isRight = ans === q.correctIndex;
        if (isRight) {
          correct += 1;
          chapterBreakdown[q.chapterId].correct += 1;
        } else {
          incorrect += 1;
        }
        recordQuestionAttempt(q.id, ans, isRight, 'mock');
      }
    }

    const score = correct * 4 - incorrect;
    const maxScore = examQuestions.length * 4;
    const usedSeconds = Math.max(1, initialDuration - timeLeft);

    const record: MockTestRecord = {
      id: `mock-${Date.now()}`,
      date: Date.now(),
      title: testTitle,
      totalQuestions: examQuestions.length,
      attempted,
      correct,
      incorrect,
      score,
      maxScore,
      durationSeconds: usedSeconds,
      chapterBreakdown,
    };

    saveMockTestRecord(record);
    setLatestResult(record);
    setConfirmSubmit(false);
    setStage('result');
  }, [
    stage,
    examQuestions,
    answers,
    initialDuration,
    timeLeft,
    testTitle,
    recordQuestionAttempt,
    saveMockTestRecord,
  ]);

  // Countdown tick (calls finishTest via async interval callback when reaching 0)
  const finishTestRef = React.useRef(finishTest);
  useEffect(() => {
    finishTestRef.current = finishTest;
  }, [finishTest]);

  useEffect(() => {
    if (stage !== 'running') return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setTimeout(() => finishTestRef.current(), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [stage]);

  const goToQuestion = (idx: number) => {
    if (idx < 0 || idx >= examQuestions.length) return;
    setCurrentIndex(idx);
    const qId = examQuestions[idx].id;
    setVisited((prev) => ({ ...prev, [qId]: true }));
  };

  // ==================== STAGE 1: SETUP ====================
  if (stage === 'setup') {
    const pyqsOnly = ALL_QUESTIONS.filter((q) => q.category === 'pyq');
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Timer className="w-3.5 h-3.5" />
            Timed Examination Simulator (+4 / -1)
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            NEET Physics Mock Test
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Simulate the NTA exam interface with a live countdown timer, question palette, mark-for-review, and chapter-wise analytics.
          </p>
        </div>

        {/* Quick Launch Presets */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-2xl border border-blue-200 dark:border-blue-900/60 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="space-y-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-[11px] font-bold">
                Full NEET Physics Pattern
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                45-Question Full Mock
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                45 MCQs · 60 Minutes · 180 Marks across all 20 NMC Physics units.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startTest('Full NEET Physics Mock (45 Qs)', ALL_QUESTIONS, 45, 60)
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
            >
              <Play className="w-3.5 h-3.5" /> Start Full Simulation
            </button>
          </div>

          <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="space-y-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-[11px] font-bold">
                Authentic Exam Paper Mix
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Verified PYQs Timed Test
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {Math.min(30, pyqsOnly.length)} Verified NEET PYQs · 40 Minutes · Official 2019–2024 questions only.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startTest(
                  'Verified NEET PYQs Mock',
                  pyqsOnly,
                  Math.min(30, pyqsOnly.length),
                  40
                )
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors"
            >
              <Award className="w-3.5 h-3.5" /> Start Verified PYQ Test
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-4 shadow-xs">
            <div className="space-y-1.5">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-[11px] font-bold">
                Speed Builder
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                20-Question Rapid Sprint
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                20 MCQs · 25 Minutes · Fast daily accuracy check across mixed difficulty.
              </p>
            </div>
            <button
              type="button"
              onClick={() => startTest('Rapid Physics Sprint (20 Qs)', ALL_QUESTIONS, 20, 25)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-500 hover:opacity-90 text-white text-xs font-bold transition-opacity"
            >
              <Sparkles className="w-3.5 h-3.5" /> Start 25-Min Sprint
            </button>
          </div>
        </div>

        {/* Custom Test Builder */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Custom Mock Test Builder
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Tailor chapter scope, difficulty level, question source, and time duration.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">Chapter</label>
              <select
                value={chapterFilter}
                onChange={(e) => setChapterFilter(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              >
                <option value="all">All 20 Chapters</option>
                {CHAPTERS.map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    Unit {ch.unitNumber}: {pickText(ch.title, lang)}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">Difficulty</label>
              <select
                value={difficultyFilter}
                onChange={(e) => setDifficultyFilter(e.target.value as 'all' | Difficulty)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              >
                <option value="all">All Levels</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">Source Type</label>
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as 'all' | QuestionCategory)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              >
                <option value="all">PYQs + Practice</option>
                <option value="pyq">Verified PYQs Only</option>
                <option value="practice">NEET-Style Practice Only</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">
                Questions (Avail: {availablePool.length})
              </label>
              <input
                type="number"
                min={1}
                max={Math.max(1, availablePool.length)}
                value={questionLimit}
                onChange={(e) => setQuestionLimit(Math.max(1, Number(e.target.value) || 1))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-semibold text-slate-500">Duration (Minutes)</label>
              <input
                type="number"
                min={1}
                max={180}
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(Math.max(1, Number(e.target.value) || 5))}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-500">
              {availablePool.length === 0
                ? 'No questions match these criteria.'
                : `${Math.min(questionLimit, availablePool.length)} questions will be selected randomly.`}
            </span>
            <button
              type="button"
              disabled={availablePool.length === 0}
              onClick={() =>
                startTest(
                  chapterFilter === 'all'
                    ? 'Custom Physics Mock Test'
                    : `Unit ${CHAPTER_MAP[chapterFilter]?.unitNumber} Mock Test`,
                  availablePool,
                  questionLimit,
                  durationMinutes
                )
              }
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white text-xs font-bold transition-colors"
            >
              <Play className="w-3.5 h-3.5" /> Launch Custom Mock
            </button>
          </div>
        </section>
      </div>
    );
  }

  // ==================== STAGE 2: RUNNING CBT EXAM ====================
  if (stage === 'running') {
    const q = examQuestions[currentIndex];
    const selectedOption = answers[q.id];
    const chapter = CHAPTER_MAP[q.chapterId];
    const answeredCount = Object.keys(answers).length;
    const reviewCount = Object.values(markedReview).filter(Boolean).length;
    const optionLetters = ['A', 'B', 'C', 'D'] as const;

    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Top Exam Status Bar */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
              {testTitle}
            </h1>
            <p className="text-xs text-slate-500">
              Question {currentIndex + 1} of {examQuestions.length} · Marking: +4 / -1
            </p>
          </div>

          <div className="flex items-center justify-between w-full sm:w-auto gap-2 sm:gap-3">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-sm font-bold border ${
                timeLeft < 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:border-rose-800 dark:text-rose-300'
                  : 'border-blue-200 bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:border-blue-800 dark:text-blue-300'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatSeconds(timeLeft)}</span>
            </div>

            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
            >
              Submit Test
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Active Question Panel */}
          <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-slate-900 dark:text-white">
                  Q.{currentIndex + 1}
                </span>
                {q.category === 'pyq' ? (
                  <span className="px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-semibold">
                    {q.examYear} (Verified PYQ)
                  </span>
                ) : (
                  <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold">
                    NEET-Style Practice
                  </span>
                )}
                {chapter && (
                  <span className="text-slate-500 dark:text-slate-400">
                    Unit {chapter.unitNumber}: {pickText(chapter.title, lang)}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setMarkedReview((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                }
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border text-xs font-semibold ${
                  markedReview[q.id]
                    ? 'bg-purple-50 border-purple-300 text-purple-700 dark:bg-purple-950/60 dark:border-purple-700 dark:text-purple-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {markedReview[q.id] ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <div className="space-y-2 text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              {lang !== 'hi' && (
                <p>
                  <RichMathText text={q.question.en} />
                </p>
              )}
              {lang !== 'en' && (
                <p className={`font-hindi ${lang === 'both' ? 'text-sm text-slate-600 dark:text-slate-300' : ''}`}>
                  <RichMathText text={q.question.hi} />
                </p>
              )}
            </div>

            <div className="space-y-2.5">
              {optionLetters.map((letter, idx) => {
                const chosen = selectedOption === idx;
                return (
                  <button
                    key={letter}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                    className={`w-full flex items-start gap-3 p-3.5 rounded-xl border text-left text-sm transition-all ${
                      chosen
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 ring-1 ring-blue-600'
                        : 'border-slate-200 dark:border-slate-700 hover:border-blue-400 bg-slate-50/50 dark:bg-slate-950/50'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                        chosen
                          ? 'bg-blue-600 text-white'
                          : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <div className="min-w-0 flex-1">
                      {lang !== 'hi' && <RichMathText text={q.options.en[idx]} />}
                      {lang !== 'en' && (
                        <span className="block font-hindi text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          <RichMathText text={q.options.hi[idx]} />
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => goToQuestion(currentIndex - 1)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => {
                      const next = { ...prev };
                      delete next[q.id];
                      return next;
                    })
                  }
                  className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  Clear Response
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (currentIndex < examQuestions.length - 1) {
                    goToQuestion(currentIndex + 1);
                  } else {
                    setConfirmSubmit(true);
                  }
                }}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                {currentIndex < examQuestions.length - 1 ? 'Save & Next →' : 'Review & Submit'}
              </button>
            </div>
          </div>

          {/* Right Question Palette */}
          <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Question Palette
            </h2>

            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
              {examQuestions.map((item, idx) => {
                const isAns = typeof answers[item.id] === 'number';
                const isRev = Boolean(markedReview[item.id]);
                const isVis = Boolean(visited[item.id]);
                const isCurr = idx === currentIndex;

                let cls =
                  'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
                if (isRev) {
                  cls = 'bg-purple-600 text-white border-purple-600';
                } else if (isAns) {
                  cls = 'bg-emerald-600 text-white border-emerald-600';
                } else if (isVis) {
                  cls = 'bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-200 dark:border-rose-800';
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToQuestion(idx)}
                    className={`h-9 rounded-lg border text-xs font-bold transition-all ${cls} ${
                      isCurr ? 'ring-2 ring-blue-500 ring-offset-1 dark:ring-offset-slate-900' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-emerald-600 inline-block" />
                Answered ({answeredCount})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-purple-600 inline-block" />
                Marked ({reviewCount})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-rose-200 dark:bg-rose-900 inline-block" />
                Unanswered ({Object.keys(visited).length - answeredCount > 0 ? Math.max(0, Object.keys(visited).length - answeredCount) : 0})
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-slate-200 dark:bg-slate-700 inline-block" />
                Not Visited ({examQuestions.length - Object.keys(visited).length})
              </div>
            </div>
          </aside>
        </div>

        {/* Submit Confirmation Modal */}
        {confirmSubmit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
            <div className="max-w-md w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-2xl">
              <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold">
                <AlertCircle className="w-5 h-5 text-blue-600" />
                Submit Mock Test?
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                You have answered <strong>{answeredCount}</strong> out of{' '}
                <strong>{examQuestions.length}</strong> questions with{' '}
                <strong>{formatSeconds(timeLeft)}</strong> remaining.
              </p>
              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
                >
                  Continue Test
                </button>
                <button
                  type="button"
                  onClick={finishTest}
                  className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                >
                  Confirm Submit
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==================== STAGE 3: RESULT ANALYTICS ====================
  if (!latestResult) return null;

  const accuracy =
    latestResult.attempted > 0
      ? Math.round((latestResult.correct / latestResult.attempted) * 100)
      : 0;

  const reviewedQuestions = examQuestions.filter((q) => {
    const ans = answers[q.id];
    if (reviewFilter === 'correct') return ans === q.correctIndex;
    if (reviewFilter === 'incorrect') return typeof ans === 'number' && ans !== q.correctIndex;
    if (reviewFilter === 'unattempted') return typeof ans !== 'number';
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Score Summary Header */}
      <div className="rounded-3xl border border-blue-200 dark:border-blue-900/60 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Mock Test Completed
              </span>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {latestResult.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Take Another Mock
            </button>
            <Link
              href="/progress"
              className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold hover:border-blue-400"
            >
              View Progress
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/50 border border-blue-200 dark:border-blue-900">
            <span className="text-xs text-blue-700 dark:text-blue-300 font-semibold">Total Score</span>
            <div className="text-2xl font-extrabold text-blue-800 dark:text-blue-200">
              {latestResult.score}/{latestResult.maxScore}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
            <span className="text-xs text-emerald-700 dark:text-emerald-300 font-semibold">Correct (+4)</span>
            <div className="text-2xl font-extrabold text-emerald-700 dark:text-emerald-300">
              {latestResult.correct}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900">
            <span className="text-xs text-rose-700 dark:text-rose-300 font-semibold">Incorrect (-1)</span>
            <div className="text-2xl font-extrabold text-rose-700 dark:text-rose-300">
              {latestResult.incorrect}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-semibold">Accuracy</span>
            <div className="text-2xl font-extrabold text-slate-900 dark:text-white">{accuracy}%</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <span className="text-xs text-slate-500 font-semibold">Time Taken</span>
            <div className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white">
              {formatSeconds(latestResult.durationSeconds)}
            </div>
          </div>
        </div>

        {/* Chapter-Wise Performance Breakdown */}
        <div className="space-y-2.5 pt-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Chapter-Wise Breakdown
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {Object.entries(latestResult.chapterBreakdown).map(([chId, stat]) => {
              const ch = CHAPTER_MAP[chId];
              const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
              return (
                <div
                  key={chId}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800 dark:text-slate-100 truncate pr-2">
                      Unit {ch?.unitNumber}: {ch ? pickText(ch.title, lang) : chId}
                    </span>
                    <span className="font-bold text-blue-600 dark:text-blue-400 shrink-0">
                      {stat.correct}/{stat.total}
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-600"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Question-by-Question Review */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-slate-900 dark:text-white">
            Detailed Solution Review
          </h2>
          <div className="flex items-center gap-1.5">
            {(['all', 'correct', 'incorrect', 'unattempted'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setReviewFilter(f)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize border ${
                  reviewFilter === f
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {reviewedQuestions.map((q, idx) => {
            const userAns = answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            const isUnattempted = typeof userAns !== 'number';

            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-slate-400">#{idx + 1}</span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-semibold">
                      {q.examYear ?? 'NEET-Style Practice'}
                    </span>
                  </div>

                  {isUnattempted ? (
                    <span className="font-bold text-slate-500">Unattempted (0)</span>
                  ) : isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" /> Correct (+4)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-rose-600">
                      <XCircle className="w-4 h-4" /> Incorrect (-1)
                    </span>
                  )}
                </div>

                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  <RichMathText text={q.question.en} />
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900">
                    <strong>Correct Answer:</strong>{' '}
                    <RichMathText text={q.options.en[q.correctIndex]} />
                  </div>
                  {!isUnattempted && (
                    <div
                      className={`p-2.5 rounded-xl border ${
                        isCorrect
                          ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-900'
                          : 'bg-rose-50 dark:bg-rose-950/40 border-rose-200 dark:border-rose-900'
                      }`}
                    >
                      <strong>Your Answer:</strong>{' '}
                      <RichMathText text={q.options.en[userAns]} />
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950/70 text-xs text-slate-700 dark:text-slate-300 space-y-1">
                  <p>
                    <strong className="text-blue-600 dark:text-blue-400">Solution: </strong>
                    <RichMathText text={q.solution.en} />
                  </p>
                  {lang !== 'en' && (
                    <p className="font-hindi text-slate-600 dark:text-slate-400">
                      <RichMathText text={q.solution.hi} />
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
