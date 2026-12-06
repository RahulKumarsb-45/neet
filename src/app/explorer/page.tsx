'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  BookOpen,
  CheckCircle2,
  ChevronsDownUp,
  ChevronsUpDown,
  Search,
  Zap,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '@/data/chapters';
import { ALL_FORMULAS, formulaMatchesQuery } from '@/data/formulas';
import { useLearning } from '@/context/LearningContext';
import { FormulaCard } from '@/components/FormulaCard';
import { PhysicsConstantsPanel } from '@/components/PhysicsConstantsPanel';
import { UI_COPY, pickText } from '@/lib/i18n';

function ExplorerInner({
  initialChapter,
  targetFormula,
}: {
  initialChapter: string;
  targetFormula: string | null;
}) {
  const { state, toggleChapterCompleted, markChapterVisited } = useLearning();
  const lang = state.language;

  const [selectedChapter, setSelectedChapter] = useState<string>(
    initialChapter && CHAPTER_MAP[initialChapter] ? initialChapter : 'all'
  );
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedSyllabus, setSelectedSyllabus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [forceExpanded, setForceExpanded] = useState<boolean | null>(null);
  const [expandVersion, setExpandVersion] = useState(0);

  useEffect(() => {
    if (initialChapter && initialChapter !== 'all' && CHAPTER_MAP[initialChapter]) {
      markChapterVisited(initialChapter);
    }
  }, [initialChapter, markChapterVisited]);

  useEffect(() => {
    if (targetFormula) {
      const el = document.getElementById(targetFormula);
      if (el) {
        const t = setTimeout(
          () => el.scrollIntoView({ behavior: 'smooth', block: 'center' }),
          150
        );
        return () => clearTimeout(t);
      }
    }
  }, [targetFormula, selectedChapter]);

  const chapterTopics = useMemo(() => {
    const base =
      selectedChapter === 'all'
        ? ALL_FORMULAS
        : ALL_FORMULAS.filter((f) => f.chapterId === selectedChapter);
    const seen = new Set<string>();
    const list: { en: string; hi: string }[] = [];
    for (const f of base) {
      if (!seen.has(f.topic.en)) {
        seen.add(f.topic.en);
        list.push(f.topic);
      }
    }
    return list;
  }, [selectedChapter]);

  const filteredFormulas = useMemo(() => {
    return ALL_FORMULAS.filter((f) => {
      if (selectedChapter !== 'all' && f.chapterId !== selectedChapter) return false;
      if (selectedTopic !== 'all' && f.topic.en !== selectedTopic) return false;
      if (selectedSyllabus !== 'all') {
        const status = f.syllabusStatus ?? 'current-neet';
        if (status !== selectedSyllabus) return false;
      }
      return formulaMatchesQuery(f, searchQuery);
    });
  }, [selectedChapter, selectedTopic, selectedSyllabus, searchQuery]);

  const activeChapterObj = selectedChapter !== 'all' ? CHAPTER_MAP[selectedChapter] : null;
  const activeChapterLearnedCount = useMemo(() => {
    const pool = activeChapterObj
      ? ALL_FORMULAS.filter((f) => f.chapterId === activeChapterObj.id)
      : ALL_FORMULAS;
    const learned = pool.filter((f) => state.learnedFormulas.includes(f.id)).length;
    return {
      learned,
      total: pool.length,
      pct: pool.length > 0 ? Math.round((learned / pool.length) * 100) : 0,
    };
  }, [activeChapterObj, state.learnedFormulas]);

  const handleSelectChapter = (chapterId: string) => {
    setSelectedChapter(chapterId);
    setSelectedTopic('all');
    if (chapterId !== 'all') {
      markChapterVisited(chapterId);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Section 01 · Comprehensive Bilingual Study
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {pickText(UI_COPY.nav.explorer, lang)}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Detailed Hindi &amp; English formula explanations, SI units, dimensions, examples, NEET shortcuts, and common mistakes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setForceExpanded(true);
              setExpandVersion((v) => v + 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-400"
          >
            <ChevronsUpDown className="w-3.5 h-3.5" />
            {pickText(UI_COPY.common.expandAll, lang)}
          </button>
          <button
            type="button"
            onClick={() => {
              setForceExpanded(false);
              setExpandVersion((v) => v + 1);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-blue-400"
          >
            <ChevronsDownUp className="w-3.5 h-3.5" />
            {pickText(UI_COPY.common.collapseAll, lang)}
          </button>
          <Link
            href={selectedChapter !== 'all' ? `/revision?chapter=${selectedChapter}` : '/revision'}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold"
          >
            <Zap className="w-3.5 h-3.5" />
            Quick Revision Sheet
          </Link>
        </div>
      </div>

      <div className="mb-6">
        <PhysicsConstantsPanel />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Chapter Navigation Sidebar */}
        <aside className="lg:col-span-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 lg:sticky lg:top-20">
          <div className="px-2 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
            Chapters (20 Units)
          </div>
          <div className="max-h-[42vh] lg:max-h-[70vh] overflow-y-auto space-y-1 pr-1">
            <button
              type="button"
              onClick={() => handleSelectChapter('all')}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                selectedChapter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>All 20 Units</span>
              <span className="opacity-75">{ALL_FORMULAS.length}</span>
            </button>

            {CHAPTERS.map((ch) => {
              const count = ALL_FORMULAS.filter((f) => f.chapterId === ch.id).length;
              const isSelected = selectedChapter === ch.id;
              const isCompleted = state.completedChapters.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(ch.id)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs transition-colors flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-blue-600 text-white font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <span className="truncate">
                    <strong className="mr-1">{ch.unitNumber}.</strong>
                    {pickText(ch.title, lang)}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 text-[11px] opacity-80">
                    {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Formula Area */}
        <div className="lg:col-span-9 space-y-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search formula name, symbol, topic, or explanation..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                />
              </div>

              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                aria-label="Filter by topic"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Topics</option>
                {chapterTopics.map((t) => (
                  <option key={t.en} value={t.en}>
                    {pickText(t, lang)}
                  </option>
                ))}
              </select>

              <select
                value={selectedSyllabus}
                onChange={(e) => setSelectedSyllabus(e.target.value)}
                aria-label="Filter by syllabus status"
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-blue-500"
              >
                <option value="all">All Syllabus Tags</option>
                <option value="current-neet">Current NEET Syllabus</option>
                <option value="supplementary-foundation">Supplementary Foundation</option>
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">
                      {activeChapterObj
                        ? `Unit ${activeChapterObj.unitNumber}: ${pickText(activeChapterObj.title, lang)}`
                        : 'Overall Formula Progress'}
                    </span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">
                      {activeChapterLearnedCount.learned}/{activeChapterLearnedCount.total} learned ({activeChapterLearnedCount.pct}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{ width: `${activeChapterLearnedCount.pct}%` }}
                    />
                  </div>
                </div>
              </div>

              {activeChapterObj && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleChapterCompleted(activeChapterObj.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                      state.completedChapters.includes(activeChapterObj.id)
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-700 dark:text-emerald-300'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {state.completedChapters.includes(activeChapterObj.id)
                      ? 'Chapter Completed'
                      : 'Mark Chapter Complete'}
                  </button>
                  <Link
                    href={`/chapters/${activeChapterObj.slug}`}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800"
                  >
                    Chapter Hub
                  </Link>
                </div>
              )}
            </div>
          </div>

          {filteredFormulas.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                No formulas match your filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTopic('all');
                }}
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Reset search &amp; topic filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFormulas.map((formula) => (
                <FormulaCard
                  key={formula.id}
                  formula={formula}
                  forceExpanded={forceExpanded}
                  expandVersion={expandVersion}
                  highlight={targetFormula === formula.id}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ExplorerWrapper() {
  const searchParams = useSearchParams();
  const initialChapter = searchParams.get('chapter') || 'all';
  const targetFormula = searchParams.get('formula');
  return (
    <ExplorerInner
      key={initialChapter}
      initialChapter={initialChapter}
      targetFormula={targetFormula}
    />
  );
}

export default function FormulaExplorerPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-4">
          <div className="h-8 w-64 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        </div>
      }
    >
      <ExplorerWrapper />
    </Suspense>
  );
}
