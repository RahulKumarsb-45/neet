'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Chapter } from '@/types/physics';
import { getFormulasByChapter } from '@/data/formulas';
import { getQuestionsByChapter } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { pickText } from '@/lib/i18n';

interface ChapterCardProps {
  chapter: Chapter;
}

export function ChapterCard({ chapter }: ChapterCardProps) {
  const { state } = useLearning();
  const lang = state.language;
  const formulas = getFormulasByChapter(chapter.id);
  const questions = getQuestionsByChapter(chapter.id);
  const learnedCount = formulas.filter((f) => state.learnedFormulas.includes(f.id)).length;
  const pct = formulas.length > 0 ? Math.round((learnedCount / formulas.length) * 100) : 0;
  const isDone = state.completedChapters.includes(chapter.id) || (formulas.length > 0 && learnedCount === formulas.length);

  return (
    <Link
      href={`/chapters/${chapter.slug}`}
      className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 hover:border-blue-400 dark:hover:border-blue-600 hover:shadow-md transition-all flex flex-col justify-between gap-3"
    >
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="px-2 py-0.5 rounded-md bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 text-[11px] font-bold">
            Unit {chapter.unitNumber} · Class {chapter.classLevel}
          </span>
          {isDone ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Mastered
            </span>
          ) : (
            <span className="text-[11px] font-medium text-slate-400">{chapter.weightage} Yield</span>
          )}
        </div>

        <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {pickText(chapter.title, lang)}
          {lang === 'both' && (
            <span className="block text-xs font-medium text-slate-500 dark:text-slate-400 font-hindi mt-0.5">
              {chapter.title.hi}
            </span>
          )}
        </h3>

        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
          {pickText(chapter.summary, lang)}
        </p>
      </div>

      <div className="space-y-2 pt-1">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-500 dark:text-slate-400">
          <span>
            {formulas.length} Formulas · {questions.length} MCQs
          </span>
          <span className="font-semibold text-blue-600 dark:text-blue-400">{pct}%</span>
        </div>

        <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
          <div
            className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="flex items-center justify-end text-xs font-semibold text-blue-600 dark:text-blue-400 pt-0.5">
          <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
            Open Chapter <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
