'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Formula } from '@/types/physics';
import { getFormulaConstants } from '@/data/constants';
import { useLearning } from '@/context/LearningContext';
import { MathBlock } from './MathRenderer';
import { pickText } from '@/lib/i18n';

interface QuickFormulaRowProps {
  formula: Formula;
}

/**
 * QUICK REVISION CARD:
 * Displays Formula name, clean full-width equation (no horizontal scroll),
 * and concise "Where" variable symbol key directly below — no theory/tips/examples.
 */
export function QuickFormulaRow({ formula }: QuickFormulaRowProps) {
  const { state } = useLearning();
  const [copied, setCopied] = useState(false);
  const lang = state.language;
  const usedConstants = getFormulaConstants(formula);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${formula.name.en}: ${formula.plainText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="print-sheet rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-1.5 mb-1">
            {formula.subtopic && (
              <span className="px-2 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 text-[11px] font-medium">
                {pickText(formula.subtopic, lang)}
              </span>
            )}
            {formula.sourceModule && (
              <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-[11px] font-medium">
                {formula.sourceModule}
                {formula.sourcePdfPage ? ` · p.${formula.sourcePdfPage}` : ''}
              </span>
            )}
          </div>
          <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
            {pickText(formula.name, lang)}
          </h3>
          {lang === 'both' && (
            <span className="block text-xs font-medium text-indigo-600 dark:text-indigo-400 font-hindi mt-0.5">
              {formula.name.hi}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="no-print shrink-0 inline-flex items-center justify-center min-h-[44px] min-w-[44px] p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          title="Copy formula"
          aria-label="Copy formula"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-600" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </button>
      </div>

      <div className="px-3 sm:px-4 py-3 rounded-lg bg-slate-50 dark:bg-slate-950/80 border border-slate-100 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-x-auto max-w-full">
        <MathBlock latex={formula.latex} displayMode={true} />
      </div>

      {/* Concise symbol legend ("a, b kya hai") */}
      {formula.variables.length > 0 && (
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-0.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 shrink-0">
            {lang === 'hi' ? 'जहाँ:' : 'Where:'}
          </span>
          {formula.variables.map((v, i) => (
            <span key={i} className="inline-flex items-baseline gap-1.5">
              <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-medium">
                <MathBlock latex={v.symbol} displayMode={false} />
              </span>
              <span className={lang === 'hi' ? 'font-hindi' : ''}>
                = {pickText(v.meaning, lang)}
              </span>
            </span>
          ))}
        </div>
      )}

      {/* Inline Constant Values Used */}
      {usedConstants.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-amber-800 dark:text-amber-300 pt-0.5">
          <span className="font-bold uppercase tracking-wider text-amber-700 dark:text-amber-400 shrink-0">
            {lang === 'hi' ? 'नियतांक:' : 'Constants:'}
          </span>
          {usedConstants.map((c) => (
            <span
              key={c.id}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-200/70 dark:border-amber-800/50"
            >
              <MathBlock latex={c.symbolLatex} displayMode={false} />
              <span className="font-mono font-semibold text-slate-800 dark:text-slate-100">
                = {c.value}
              </span>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
