'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  Info,
  Printer,
  Zap,
} from 'lucide-react';
import { Chapter } from '@/types/physics';
import { CHAPTERS } from '@/data/chapters';
import { getFormulasByChapter } from '@/data/formulas';
import { getQuestionsByChapter } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { FormulaCard } from './FormulaCard';
import { QuickFormulaRow } from './QuickFormulaRow';
import { QuestionCard } from './QuestionCard';
import { pickText } from '@/lib/i18n';

interface ChapterDetailClientProps {
  chapter: Chapter;
}

export function ChapterDetailClient({ chapter }: ChapterDetailClientProps) {
  const { state, markChapterVisited, toggleChapterCompleted } = useLearning();
  const lang = state.language;
  const [activeTab, setActiveTab] = useState<'formulas' | 'revision' | 'questions'>('formulas');

  useEffect(() => {
    markChapterVisited(chapter.id);
  }, [chapter.id, markChapterVisited]);

  const formulas = useMemo(() => getFormulasByChapter(chapter.id), [chapter.id]);
  const questions = useMemo(() => getQuestionsByChapter(chapter.id), [chapter.id]);

  const learnedCount = formulas.filter((f) => state.learnedFormulas.includes(f.id)).length;
  const formulaPct = formulas.length > 0 ? Math.round((learnedCount / formulas.length) * 100) : 0;
  const isCompleted = state.completedChapters.includes(chapter.id);

  const chapterIndex = CHAPTERS.findIndex((c) => c.id === chapter.id);
  const prevChapter = chapterIndex > 0 ? CHAPTERS[chapterIndex - 1] : null;
  const nextChapter = chapterIndex < CHAPTERS.length - 1 ? CHAPTERS[chapterIndex + 1] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Breadcrumb */}
      <div className="no-print flex items-center justify-between gap-2 text-xs">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Dashboard
        </Link>
        <div className="flex items-center gap-2">
          {prevChapter && (
            <Link
              href={`/chapters/${prevChapter.slug}`}
              className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 font-medium"
            >
              ← Unit {prevChapter.unitNumber}
            </Link>
          )}
          {nextChapter && (
            <Link
              href={`/chapters/${nextChapter.slug}`}
              className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 font-medium"
            >
              Unit {nextChapter.unitNumber} →
            </Link>
          )}
        </div>
      </div>

      {/* Chapter Hero Card */}
      <section className="no-print rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-bold">
                Unit {chapter.unitNumber}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">
                Class {chapter.classLevel}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 font-semibold">
                {chapter.weightage} Yield · ~{chapter.estimatedMinutes} min
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {pickText(chapter.title, lang)}
              {lang === 'both' && (
                <span className="block text-base sm:text-lg font-semibold text-indigo-600 dark:text-indigo-400 font-hindi mt-0.5">
                  {chapter.title.hi}
                </span>
              )}
            </h1>

            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
              {pickText(chapter.summary, lang)}
              {lang === 'both' && (
                <span className="block font-hindi text-xs text-slate-500 dark:text-slate-400 mt-1">
                  {chapter.summary.hi}
                </span>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => toggleChapterCompleted(chapter.id)}
            className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold transition-colors ${
              isCompleted
                ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-200 hover:border-emerald-400'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isCompleted ? 'Completed Chapter' : 'Mark Chapter Complete'}
          </button>
        </div>

        {/* Official Prescribed Syllabus Topics */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Prescribed NMC Official Syllabus Topics
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {chapter.syllabusTopics.map((topic, i) => (
              <div
                key={i}
                className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 px-3 py-2 rounded-xl border border-slate-100 dark:border-slate-800"
              >
                <span className="w-4 h-4 rounded-full bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  {lang !== 'hi' && <span>{topic.en}</span>}
                  {lang !== 'en' && (
                    <span className={`block font-hindi ${lang === 'both' ? 'text-slate-500 dark:text-slate-400 mt-0.5' : ''}`}>
                      {topic.hi}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {chapter.excludedNote && (
            <div className="flex items-start gap-2 text-xs text-slate-500 dark:text-slate-400 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/40 px-3.5 py-2.5 rounded-xl">
              <Info className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span>{pickText(chapter.excludedNote, lang)}</span>
                {lang === 'both' && (
                  <span className="block font-hindi mt-0.5">{chapter.excludedNote.hi}</span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div className="pt-2 space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              Chapter Formula Progress
            </span>
            <span className="font-bold text-blue-600 dark:text-blue-400">
              {learnedCount}/{formulas.length} learned ({formulaPct}%)
            </span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${formulaPct}%` }}
            />
          </div>
        </div>
      </section>

      {/* Tabs Switcher */}
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <div className="grid grid-cols-1 sm:inline-grid sm:grid-cols-3 w-full sm:w-auto p-1 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setActiveTab('formulas')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'formulas'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Formula Explorer ({formulas.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('revision')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'revision'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Quick Revision ({formulas.length})
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('questions')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors ${
              activeTab === 'questions'
                ? 'bg-slate-900 dark:bg-blue-500 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            PYQs &amp; Practice ({questions.length})
          </button>
        </div>

        <div className="flex items-center gap-2">
          {activeTab === 'revision' && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-indigo-400"
            >
              <Printer className="w-3.5 h-3.5" />
              Print Sheet
            </button>
          )}
          <Link
            href={`/pyq?chapter=${chapter.id}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:border-blue-400"
          >
            Full PYQ Mode <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Tab Contents */}
      {activeTab === 'formulas' && (
        <div className="space-y-4">
          {formulas.map((f) => (
            <FormulaCard key={f.id} formula={f} />
          ))}
        </div>
      )}

      {activeTab === 'revision' && (
        <div className="space-y-6">
          <div className="hidden print-only mb-4">
            <h1 className="text-lg font-bold">
              NEET PHYSICS – Unit {chapter.unitNumber}: {chapter.title.en} (Formula Sheet)
            </h1>
          </div>
          {Array.from(new Set(formulas.map((f) => f.topic.en))).map((topicEn) => {
            const topicItems = formulas.filter((f) => f.topic.en === topicEn);
            const topicLabel = pickText(topicItems[0].topic, lang);
            return (
              <div key={topicEn} className="space-y-2.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                  {topicLabel}
                </h3>
                <div className="print-formula-grid grid grid-cols-1 gap-3.5">
                  {topicItems.map((f) => (
                    <QuickFormulaRow key={f.id} formula={f} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'questions' && (
        <div className="space-y-4">
          {questions.map((qn, idx) => (
            <QuestionCard key={qn.id} question={qn} indexNumber={idx + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
