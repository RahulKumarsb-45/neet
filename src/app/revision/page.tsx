'use client';

import React, { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Printer, Search, Zap } from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { ALL_FORMULAS, formulaMatchesQuery } from '@/data/formulas';
import { useLearning } from '@/context/LearningContext';
import { QuickFormulaRow } from '@/components/QuickFormulaRow';
import { PhysicsConstantsPanel } from '@/components/PhysicsConstantsPanel';
import { pickText } from '@/lib/i18n';
import { Formula } from '@/types/physics';

/**
 * PART 2: QUICK FORMULA REVISION
 * Single source of truth: ALL_FORMULAS.
 * Interface shows ONLY Formula name + Mathematical equation, grouped chapter-wise and topic-wise.
 */
function QuickRevisionInner({ initialChapter }: { initialChapter: string }) {
  const { state } = useLearning();
  const lang = state.language;

  const [selectedChapter, setSelectedChapter] = useState<string>(initialChapter);
  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const visibleChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      if (selectedChapter !== 'all' && ch.id !== selectedChapter) return false;
      if (classFilter !== 'all' && ch.classLevel !== classFilter) return false;

      if (!q) return true;
      const chapterMatches =
        ch.title.en.toLowerCase().includes(q) ||
        ch.title.hi.toLowerCase().includes(q) ||
        `unit ${ch.unitNumber}`.includes(q);
      const hasMatchingFormula = ALL_FORMULAS.some(
        (f) => f.chapterId === ch.id && formulaMatchesQuery(f, q)
      );
      return chapterMatches || hasMatchingFormula;
    });
  }, [selectedChapter, classFilter, searchQuery]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="no-print flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            <Zap className="w-3.5 h-3.5" />
            Section 02 · Pure Formula Sheet ({ALL_FORMULAS.length} Formulas)
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {lang === 'hi' ? 'त्वरित सूत्र पुनरावृत्ति' : 'Quick Formula Revision'}
          </h1>
        </div>

        <button
          type="button"
          onClick={handlePrint}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-xs self-start md:self-auto transition-colors"
        >
          <Printer className="w-4 h-4" />
          Print Formula Sheet (PDF)
        </button>
      </div>

      <div className="hidden print-only border-b border-slate-300 pb-2 mb-4">
        <h1 className="text-lg font-bold text-slate-900">
          NEET PHYSICS – Quick Formula Revision Sheet
        </h1>
      </div>

      <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter chapters, topics, or formula names..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:border-indigo-500"
          />
        </div>

        <select
          value={selectedChapter}
          onChange={(e) => setSelectedChapter(e.target.value)}
          aria-label="Filter by chapter"
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
        >
          <option value="all">All 20 Chapters Together</option>
          {CHAPTERS.map((ch) => (
            <option key={ch.id} value={ch.id}>
              Unit {ch.unitNumber}: {pickText(ch.title, lang)}
            </option>
          ))}
        </select>

        <div className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 self-start">
          {(['all', 11, 12] as const).map((lvl) => (
            <button
              key={String(lvl)}
              type="button"
              onClick={() => setClassFilter(lvl)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                classFilter === lvl
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              {lvl === 'all' ? 'All' : `Class ${lvl}`}
            </button>
          ))}
        </div>
      </div>

      {visibleChapters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
          No matching chapters or formulas found.
        </div>
      ) : (
        <div className="space-y-10">
          <PhysicsConstantsPanel />
          {visibleChapters.map((chapter) => {
            const q = searchQuery.trim().toLowerCase();
            const chapterFormulas = ALL_FORMULAS.filter((f) => {
              if (f.chapterId !== chapter.id) return false;
              if (!q) return true;
              const chapterDirectMatch =
                chapter.title.en.toLowerCase().includes(q) ||
                chapter.title.hi.toLowerCase().includes(q) ||
                `unit ${chapter.unitNumber}`.includes(q);
              if (chapterDirectMatch) return true;
              return formulaMatchesQuery(f, q);
            });

            if (chapterFormulas.length === 0) return null;

            // Group formulas topic-wise inside the chapter
            const topicGroups: Array<{ topicLabel: string; items: Formula[] }> = [];
            const topicIndex = new Map<string, number>();
            for (const f of chapterFormulas) {
              const key = f.topic.en;
              if (!topicIndex.has(key)) {
                topicIndex.set(key, topicGroups.length);
                topicGroups.push({
                  topicLabel: pickText(f.topic, lang),
                  items: [],
                });
              }
              topicGroups[topicIndex.get(key)!].items.push(f);
            }

            return (
              <section key={chapter.id} className="print-chapter-block space-y-5">
                <div className="flex items-center justify-between border-b-2 border-blue-600/20 dark:border-blue-500/30 pb-2">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    Unit {chapter.unitNumber}: {pickText(chapter.title, lang)}
                  </h2>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {chapterFormulas.length} Formulas
                  </span>
                </div>

                <div className="space-y-5">
                  {topicGroups.map((group) => (
                    <div key={group.topicLabel} className="space-y-2.5">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                        {group.topicLabel}
                      </h3>
                      <div className="print-formula-grid grid grid-cols-1 gap-3.5">
                        {group.items.map((formula) => (
                          <QuickFormulaRow key={formula.id} formula={formula} />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function QuickRevisionWrapper() {
  const searchParams = useSearchParams();
  const initialChapter = searchParams.get('chapter') || 'all';
  return <QuickRevisionInner key={initialChapter} initialChapter={initialChapter} />;
}

export default function QuickRevisionPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-4">
          <div className="h-8 w-56 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        </div>
      }
    >
      <QuickRevisionWrapper />
    </Suspense>
  );
}
