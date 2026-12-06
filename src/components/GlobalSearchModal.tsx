'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { BookOpen, FileCheck2, Search, Sparkles, X } from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '@/data/chapters';
import { ALL_FORMULAS, formulaMatchesQuery } from '@/data/formulas';
import { ALL_QUESTIONS } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { pickText } from '@/lib/i18n';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
}

function SearchDialogInner({ onClose }: { onClose: () => void }) {
  const { state } = useLearning();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        chapters: CHAPTERS.slice(0, 5),
        formulas: ALL_FORMULAS.slice(0, 4),
        questions: [],
      };
    }

    const chapters = CHAPTERS.filter(
      (c) =>
        c.title.en.toLowerCase().includes(q) ||
        c.title.hi.toLowerCase().includes(q) ||
        `unit ${c.unitNumber}`.includes(q) ||
        c.syllabusTopics.some(
          (t) => t.en.toLowerCase().includes(q) || t.hi.toLowerCase().includes(q)
        )
    ).slice(0, 6);

    const formulas = ALL_FORMULAS.filter((f) => formulaMatchesQuery(f, q)).slice(0, 6);

    const questions = ALL_QUESTIONS.filter(
      (qn) =>
        qn.question.en.toLowerCase().includes(q) ||
        qn.question.hi.toLowerCase().includes(q) ||
        qn.topic.en.toLowerCase().includes(q) ||
        (qn.examYear && qn.examYear.toLowerCase().includes(q))
    ).slice(0, 5);

    return { chapters, formulas, questions };
  }, [query]);

  const hasAny =
    results.chapters.length > 0 ||
    results.formulas.length > 0 ||
    results.questions.length > 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/50 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              state.language === 'hi'
                ? 'अध्याय, सूत्र, विषय या NEET वर्ष खोजें (जैसे Newton, Lens, 2024)...'
                : 'Search chapters, formulas, topics, or PYQ years (e.g. Prism, LCR, 2024)...'
            }
            className="w-full bg-transparent text-sm sm:text-base text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            aria-label="Close search"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-3 space-y-4">
          {!hasAny && (
            <div className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
              {state.language === 'hi'
                ? `"${query}" से मिलता कोई अध्याय, सूत्र या प्रश्न नहीं मिला।`
                : `No chapters, formulas, or questions matched "${query}".`}
            </div>
          )}

          {results.chapters.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {query ? 'Chapters' : 'Quick Jump to Chapters'}
              </p>
              <div className="space-y-1">
                {results.chapters.map((chapter) => (
                  <Link
                    key={chapter.id}
                    href={`/chapters/${chapter.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-blue-50 dark:hover:bg-slate-800/80 transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      <div className="truncate">
                        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 mr-1.5">
                          Unit {chapter.unitNumber}
                        </span>
                        <span className="text-sm font-medium text-slate-800 dark:text-slate-100">
                          {pickText(chapter.title, state.language)}
                        </span>
                      </div>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">
                      Class {chapter.classLevel}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {results.formulas.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                {query ? 'Formulas' : 'Popular Formulas'}
              </p>
              <div className="space-y-1">
                {results.formulas.map((formula) => {
                  const ch = CHAPTER_MAP[formula.chapterId];
                  return (
                    <Link
                      key={formula.id}
                      href={`/explorer?chapter=${formula.chapterId}&formula=${formula.id}`}
                      onClick={onClose}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate">
                            {pickText(formula.name, state.language)}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 font-mono truncate">
                            {formula.plainText}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 shrink-0">
                        Unit {ch?.unitNumber}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {results.questions.length > 0 && (
            <div>
              <p className="px-2 pb-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                PYQs &amp; Practice Questions
              </p>
              <div className="space-y-1">
                {results.questions.map((qn) => {
                  const ch = CHAPTER_MAP[qn.chapterId];
                  return (
                    <Link
                      key={qn.id}
                      href={`/pyq?chapter=${qn.chapterId}&q=${qn.id}`}
                      onClick={onClose}
                      className="flex items-center justify-between gap-3 px-3 py-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-slate-800 dark:text-slate-100 truncate">
                            {pickText(qn.question, state.language).replace(/\$/g, '')}
                          </div>
                          <div className="text-[11px] text-slate-400">
                            {qn.examYear ?? 'NEET-Style Practice'} · Unit {ch?.unitNumber}
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function GlobalSearchModal({ open, onClose }: GlobalSearchModalProps) {
  if (!open) return null;
  return <SearchDialogInner onClose={onClose} />;
}
