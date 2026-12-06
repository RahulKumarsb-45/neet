'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  BarChart3,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Timer,
  Trophy,
} from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { ALL_FORMULAS, getFormulasByChapter } from '@/data/formulas';
import { ALL_QUESTIONS, getQuestionsByChapter } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { UI_COPY, pickText } from '@/lib/i18n';

export default function ProgressDashboardPage() {
  const { state, isHydrated, resetAllProgress } = useLearning();
  const lang = state.language;
  const [confirmReset, setConfirmReset] = useState(false);

  const overallStats = useMemo(() => {
    const attempts = Object.values(state.questionAttempts);
    const totalAttempts = attempts.length;
    const correctAttempts = attempts.filter((a) => a.isCorrect).length;
    const accuracy =
      totalAttempts > 0 ? Math.round((correctAttempts / totalAttempts) * 100) : 0;

    const formulaPct = Math.round(
      (state.learnedFormulas.length / ALL_FORMULAS.length) * 100
    );

    const avgMockPct =
      state.mockTestHistory.length > 0
        ? Math.round(
            state.mockTestHistory.reduce(
              (acc, rec) => acc + (rec.maxScore > 0 ? (rec.score / rec.maxScore) * 100 : 0),
              0
            ) / state.mockTestHistory.length
          )
        : 0;

    return {
      totalAttempts,
      correctAttempts,
      accuracy,
      formulaPct,
      avgMockPct,
    };
  }, [state.questionAttempts, state.learnedFormulas.length, state.mockTestHistory]);

  if (!isHydrated) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-4">
        <div className="h-9 w-64 rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-44 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <BarChart3 className="w-3.5 h-3.5" />
            Performance &amp; Mastery Analytics
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {pickText(UI_COPY.nav.progress, lang)} Dashboard
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Track chapter-wise formula completion, MCQ accuracy, and timed mock test trends across all 20 NMC units.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setConfirmReset(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold hover:bg-rose-50 dark:hover:bg-rose-950/50 self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Progress
        </button>
      </div>

      {/* Top KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Formulas Learned</span>
            <BookOpen className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.learnedFormulas.length}/{ALL_FORMULAS.length}
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full"
              style={{ width: `${overallStats.formulaPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Chapters Completed</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.completedChapters.length}/{CHAPTERS.length}
          </div>
          <p className="text-[11px] text-slate-500">
            {Math.round((state.completedChapters.length / CHAPTERS.length) * 100)}% of official units
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>MCQ Accuracy</span>
            <HelpCircle className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {overallStats.accuracy}%
          </div>
          <p className="text-[11px] text-slate-500">
            {overallStats.correctAttempts} correct out of {overallStats.totalAttempts} attempted ({ALL_QUESTIONS.length} total)
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>Mock Tests Taken</span>
            <Trophy className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {state.mockTestHistory.length}
          </div>
          <p className="text-[11px] text-slate-500">
            Avg Score: {overallStats.avgMockPct}%
          </p>
        </div>
      </div>

      {/* Chapter-Wise Performance Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
        <div className="p-5 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Chapter-Wise Mastery &amp; Accuracy (Units 1–20)
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950 text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200 dark:border-slate-800">
                <th className="py-3 px-4">Unit</th>
                <th className="py-3 px-4">Class</th>
                <th className="py-3 px-4">Formulas Learned</th>
                <th className="py-3 px-4">MCQs Solved</th>
                <th className="py-3 px-4">Accuracy</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {CHAPTERS.map((ch) => {
                const chFormulas = getFormulasByChapter(ch.id);
                const learned = chFormulas.filter((f) =>
                  state.learnedFormulas.includes(f.id)
                ).length;
                const fPct =
                  chFormulas.length > 0 ? Math.round((learned / chFormulas.length) * 100) : 0;

                const chQuestions = getQuestionsByChapter(ch.id);
                const attempted = chQuestions.filter((q) => state.questionAttempts[q.id]);
                const correct = attempted.filter(
                  (q) => state.questionAttempts[q.id]?.isCorrect
                ).length;
                const qAcc =
                  attempted.length > 0 ? Math.round((correct / attempted.length) * 100) : null;

                return (
                  <tr
                    key={ch.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">
                      <span className="text-blue-600 dark:text-blue-400 mr-1.5">
                        #{ch.unitNumber}
                      </span>
                      {pickText(ch.title, lang)}
                    </td>
                    <td className="py-3 px-4 text-slate-500">Class {ch.classLevel}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                          <div
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${fPct}%` }}
                          />
                        </div>
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                          {learned}/{chFormulas.length}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-slate-600 dark:text-slate-300">
                      {attempted.length}/{chQuestions.length}
                    </td>
                    <td className="py-3 px-4">
                      {qAcc === null ? (
                        <span className="text-slate-400">—</span>
                      ) : (
                        <span
                          className={`font-bold ${
                            qAcc >= 75
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : qAcc >= 50
                              ? 'text-amber-600 dark:text-amber-400'
                              : 'text-rose-600 dark:text-rose-400'
                          }`}
                        >
                          {qAcc}%
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        href={`/chapters/${ch.slug}`}
                        className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        Study →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Mock Test History */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Timer className="w-4 h-4 text-indigo-600" />
            Recent Mock Test Attempts
          </h2>
          <Link
            href="/mock-test"
            className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            New Mock Test →
          </Link>
        </div>

        {state.mockTestHistory.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No mock tests recorded yet. Launch a timed test to benchmark your speed and accuracy!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {state.mockTestHistory.map((rec) => {
              const acc =
                rec.attempted > 0 ? Math.round((rec.correct / rec.attempted) * 100) : 0;
              return (
                <div
                  key={rec.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 flex items-center justify-between gap-4"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="text-sm font-bold text-slate-900 dark:text-white truncate">
                      {rec.title}
                    </div>
                    <div className="text-xs text-slate-500">
                      {new Date(rec.date).toLocaleDateString()} · {rec.correct}✓ / {rec.incorrect}✗ · {acc}% accuracy
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="text-lg font-extrabold text-blue-600 dark:text-blue-400">
                      {rec.score}/{rec.maxScore}
                    </div>
                    <div className="text-[11px] text-slate-400 font-mono">
                      {Math.floor(rec.durationSeconds / 60)}m {rec.durationSeconds % 60}s
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4">
          <div className="max-w-sm w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Reset All Learning Progress?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              This will clear learned formulas, completed chapters, bookmarks, MCQ attempts, and mock test history from local storage.
            </p>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllProgress();
                  setConfirmReset(false);
                }}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
