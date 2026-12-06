'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import { Question } from '@/types/physics';
import { CHAPTER_MAP } from '@/data/chapters';
import { FORMULA_MAP } from '@/data/formulas';
import { useLearning } from '@/context/LearningContext';
import { RichMathText } from './MathRenderer';
import { UI_COPY, pickText } from '@/lib/i18n';

interface QuestionCardProps {
  question: Question;
  indexNumber?: number;
}

export function QuestionCard({ question, indexNumber }: QuestionCardProps) {
  const {
    state,
    toggleQuestionBookmark,
    recordQuestionAttempt,
    clearQuestionAttempt,
  } = useLearning();

  const savedAttempt = state.questionAttempts[question.id];
  const [draftSelected, setDraftSelected] = useState<number | null>(null);

  const selected = savedAttempt ? savedAttempt.selectedOption : draftSelected;
  const isSubmitted = Boolean(savedAttempt);
  const isBookmarked = state.bookmarkedQuestions.includes(question.id);
  const chapter = CHAPTER_MAP[question.chapterId];
  const lang = state.language;

  const difficultyStyles = {
    easy: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800',
    medium:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800',
    hard: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800',
  }[question.difficulty];

  const handleSubmit = () => {
    if (selected === null) return;
    recordQuestionAttempt(question.id, selected, selected === question.correctIndex, 'practice');
  };

  const handleRetry = () => {
    clearQuestionAttempt(question.id);
    setDraftSelected(null);
  };

  const optionLabels = ['A', 'B', 'C', 'D'] as const;

  return (
    <article
      id={question.id}
      className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4"
    >
      {/* Top Meta Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          {typeof indexNumber === 'number' && (
            <span className="font-mono font-bold text-slate-400">Q{indexNumber}.</span>
          )}

          {question.category === 'pyq' ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-semibold">
              <Award className="w-3 h-3" />
              {question.examYear} (Verified PYQ)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 font-semibold">
              <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-400" />
              {pickText(UI_COPY.common.practiceQuestion, lang)}
            </span>
          )}

          {question.answerStatus === 'disputed' && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 font-semibold">
              Disputed / Revised NTA Key
            </span>
          )}

          <span className={`px-2.5 py-0.5 rounded-full border font-semibold capitalize ${difficultyStyles}`}>
            {pickText(UI_COPY.common[question.difficulty], lang)}
          </span>

          {chapter && (
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium">
              Unit {chapter.unitNumber}: {pickText(question.topic, lang)}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleQuestionBookmark(question.id)}
          className={`p-1.5 rounded-lg border transition-colors ${
            isBookmarked
              ? 'border-amber-300 bg-amber-50 text-amber-600 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300'
              : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
          aria-label="Bookmark question"
        >
          <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Question Text */}
      <div className="space-y-1.5 text-sm sm:text-base text-slate-900 dark:text-slate-100 font-medium leading-relaxed">
        {lang !== 'hi' && (
          <p>
            <RichMathText text={question.question.en} />
          </p>
        )}
        {lang !== 'en' && (
          <p className={`font-hindi ${lang === 'both' ? 'text-slate-600 dark:text-slate-300 text-sm' : ''}`}>
            <RichMathText text={question.question.hi} />
          </p>
        )}
      </div>

      {/* 4 Options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {optionLabels.map((lbl, idx) => {
          const isChosen = selected === idx;
          const isCorrectOption = idx === question.correctIndex;

          let optionStyle =
            'border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-950/50 hover:border-blue-400 dark:hover:border-blue-600 text-slate-800 dark:text-slate-200';

          if (!isSubmitted && isChosen) {
            optionStyle =
              'border-blue-600 bg-blue-50 dark:bg-blue-950/70 text-blue-900 dark:text-blue-100 ring-1 ring-blue-600';
          } else if (isSubmitted) {
            if (isCorrectOption) {
              optionStyle =
                'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-100';
            } else if (isChosen && !isCorrectOption) {
              optionStyle =
                'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-100';
            } else {
              optionStyle =
                'border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-950/30 opacity-65';
            }
          }

          return (
            <button
              key={lbl}
              type="button"
              disabled={isSubmitted}
              onClick={() => setDraftSelected(idx)}
              className={`flex items-start gap-3 p-3.5 rounded-xl border text-left text-sm transition-all ${optionStyle}`}
            >
              <span
                className={`w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold shrink-0 ${
                  isSubmitted && isCorrectOption
                    ? 'bg-emerald-600 text-white'
                    : isSubmitted && isChosen && !isCorrectOption
                    ? 'bg-rose-600 text-white'
                    : isChosen
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {lbl}
              </span>
              <div className="min-w-0 flex-1">
                {lang !== 'hi' && (
                  <span className="block">
                    <RichMathText text={question.options.en[idx]} />
                  </span>
                )}
                {lang !== 'en' && (
                  <span
                    className={`block font-hindi ${
                      lang === 'both' ? 'text-xs text-slate-500 dark:text-slate-400 mt-0.5' : ''
                    }`}
                  >
                    <RichMathText text={question.options.hi[idx]} />
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Submit / Result Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="text-[11px] text-slate-400">
          Source: <strong className="text-slate-600 dark:text-slate-300">{question.sourceAttribution}</strong>
        </span>

        {!isSubmitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={selected === null}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold transition-colors"
          >
            {pickText(UI_COPY.common.submitAnswer, lang)}
          </button>
        ) : (
          <div className="flex items-center gap-3">
            {savedAttempt.isCorrect ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" />
                {pickText(UI_COPY.common.correct, lang)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 dark:text-rose-400">
                <XCircle className="w-4 h-4" />
                {pickText(UI_COPY.common.incorrect, lang)}
              </span>
            )}
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3 h-3" />
              Retry
            </button>
          </div>
        )}
      </div>

      {/* Detailed Bilingual Solution */}
      {isSubmitted && (
        <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-4 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-bold text-blue-700 dark:text-blue-400 uppercase tracking-wider text-xs">
              Detailed Solution
            </span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300">
              Formula: {question.formulaUsedText}
            </span>
          </div>

          {lang !== 'hi' && (
            <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
              <RichMathText text={question.solution.en} />
            </p>
          )}
          {lang !== 'en' && (
            <p className="font-hindi text-slate-600 dark:text-slate-300">
              <RichMathText text={question.solution.hi} />
            </p>
          )}

          {question.disputedNote && (
            <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs space-y-1">
              <strong className="block uppercase tracking-wider text-[11px]">
                Answer Key Verification Note:
              </strong>
              {lang !== 'hi' && <p>{question.disputedNote.en}</p>}
              {lang !== 'en' && <p className="font-hindi">{question.disputedNote.hi}</p>}
            </div>
          )}

          {question.formulaUsedIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-xs text-slate-500 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> Review Formula:
              </span>
              {question.formulaUsedIds.map((fid) => {
                const f = FORMULA_MAP[fid];
                if (!f) return null;
                return (
                  <Link
                    key={fid}
                    href={`/explorer?chapter=${f.chapterId}&formula=${f.id}`}
                    className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {pickText(f.name, lang)}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
