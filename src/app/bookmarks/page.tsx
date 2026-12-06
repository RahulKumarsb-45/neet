'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Bookmark, BookOpen, HelpCircle, Search } from 'lucide-react';
import { FORMULA_MAP } from '@/data/formulas';
import { QUESTION_MAP } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { FormulaCard } from '@/components/FormulaCard';
import { QuestionCard } from '@/components/QuestionCard';
import { UI_COPY, pickText } from '@/lib/i18n';

export default function BookmarksPage() {
  const { state, isHydrated } = useLearning();
  const lang = state.language;

  const [tab, setTab] = useState<'formulas' | 'questions'>('formulas');
  const [searchQuery, setSearchQuery] = useState('');

  const savedFormulas = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.bookmarkedFormulas
      .map((id) => FORMULA_MAP[id])
      .filter(Boolean)
      .filter((f) => {
        if (!q) return true;
        return (
          f.name.en.toLowerCase().includes(q) ||
          f.name.hi.toLowerCase().includes(q) ||
          f.topic.en.toLowerCase().includes(q)
        );
      });
  }, [state.bookmarkedFormulas, searchQuery]);

  const savedQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return state.bookmarkedQuestions
      .map((id) => QUESTION_MAP[id])
      .filter(Boolean)
      .filter((qn) => {
        if (!q) return true;
        return (
          qn.question.en.toLowerCase().includes(q) ||
          qn.topic.en.toLowerCase().includes(q) ||
          (qn.examYear && qn.examYear.toLowerCase().includes(q))
        );
      });
  }, [state.bookmarkedQuestions, searchQuery]);

  if (!isHydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-4">
        <div className="h-9 w-56 rounded-xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        <div className="h-36 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <Bookmark className="w-3.5 h-3.5" />
            Personal Revision Vault
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {pickText(UI_COPY.nav.bookmarks, lang)}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Quick access to your saved high-yield formulas and tricky NEET questions.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 self-start">
          <button
            type="button"
            onClick={() => setTab('formulas')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'formulas'
                ? 'bg-blue-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            Formulas ({state.bookmarkedFormulas.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('questions')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold transition-colors ${
              tab === 'questions'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Questions ({state.bookmarkedQuestions.length})
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search your bookmarks..."
          className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
        />
      </div>

      {tab === 'formulas' ? (
        savedFormulas.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
            <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">
              {state.bookmarkedFormulas.length === 0
                ? 'No Bookmarked Formulas Yet'
                : 'No Bookmarked Formulas Match Your Search'}
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto">
              Tap the bookmark icon on any formula card in Formula Explorer to save it here for final revision.
            </p>
            <Link
              href="/explorer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
            >
              Browse Formula Explorer
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {savedFormulas.map((formula) => (
              <FormulaCard key={formula.id} formula={formula} />
            ))}
          </div>
        )
      ) : savedQuestions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center space-y-3">
          <Bookmark className="w-8 h-8 text-slate-400 mx-auto" />
          <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">
            {state.bookmarkedQuestions.length === 0
              ? 'No Bookmarked Questions Yet'
              : 'No Bookmarked Questions Match Your Search'}
          </h2>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Save challenging NEET PYQs and practice problems while practicing so you can revisit them anytime.
          </p>
          <Link
            href="/pyq"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700"
          >
            Go to PYQ Practice
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {savedQuestions.map((qn, i) => (
            <QuestionCard key={qn.id} question={qn} indexNumber={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
