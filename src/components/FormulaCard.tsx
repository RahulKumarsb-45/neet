'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Lightbulb,
  Link2,
  Sparkles,
  Target,
} from 'lucide-react';
import { Formula } from '@/types/physics';
import { CHAPTER_MAP } from '@/data/chapters';
import { getFormulaConstants } from '@/data/constants';
import { FORMULA_MAP } from '@/data/formulas';
import { useLearning } from '@/context/LearningContext';
import { MathBlock, RichMathText } from './MathRenderer';
import { UI_COPY, pickText } from '@/lib/i18n';

interface FormulaCardProps {
  formula: Formula;
  forceExpanded?: boolean | null;
  expandVersion?: number;
  highlight?: boolean;
}

export function FormulaCard({
  formula,
  forceExpanded = null,
  expandVersion = 0,
  highlight = false,
}: FormulaCardProps) {
  const { state, toggleFormulaBookmark, toggleFormulaLearned } = useLearning();
  const prefersReducedMotion = useReducedMotion();
  const lang = state.language;
  const [localOverride, setLocalOverride] = useState<{ version: number; open: boolean } | null>(
    null
  );
  const [copied, setCopied] = useState(false);

  const syllabusBadge = (() => {
    switch (formula.syllabusStatus) {
      case 'supplementary-foundation':
        return {
          label: lang === 'hi' ? 'पूरक आधार' : 'Supplementary Foundation',
          cls: 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800/60',
        };
      case 'outside-syllabus':
        return {
          label: lang === 'hi' ? 'पाठ्यक्रम से बाहर' : 'Outside Current Syllabus',
          cls: 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border border-rose-200/80 dark:border-rose-800/60',
        };
      case 'needs-verification':
        return {
          label: lang === 'hi' ? 'सत्यापन आवश्यक' : 'Needs Verification',
          cls: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700',
        };
      case 'current-neet':
      default:
        return formula.sourceModule
          ? {
              label: lang === 'hi' ? 'वर्तमान NEET पाठ्यक्रम' : 'Current NEET Syllabus',
              cls: 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/60',
            }
          : null;
    }
  })();

  const expanded =
    localOverride && localOverride.version === expandVersion
      ? localOverride.open
      : forceExpanded ?? highlight;

  const isBookmarked = state.bookmarkedFormulas.includes(formula.id);
  const isLearned = state.learnedFormulas.includes(formula.id);
  const chapter = CHAPTER_MAP[formula.chapterId];
  const usedConstants = getFormulaConstants(formula);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${formula.name.en}: ${formula.plainText}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <article
      id={formula.id}
      className={`rounded-2xl border transition-all bg-white dark:bg-slate-900 shadow-xs ${
        highlight
          ? 'border-blue-500 ring-2 ring-blue-500/20'
          : 'border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700'
      }`}
    >
      {/* Header & Equation */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              {chapter && (
                <Link
                  href={`/chapters/${chapter.slug}`}
                  className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 font-semibold hover:underline"
                >
                  Unit {chapter.unitNumber} · {pickText(chapter.title, lang)}
                </Link>
              )}
              <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                {pickText(formula.topic, lang)}
              </span>
              {formula.subtopic && (
                <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-medium">
                  {pickText(formula.subtopic, lang)}
                </span>
              )}
              {syllabusBadge && (
                <span className={`px-2.5 py-0.5 rounded-full font-semibold ${syllabusBadge.cls}`}>
                  {syllabusBadge.label}
                </span>
              )}
            </div>

            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white pt-1">
              {lang === 'both' ? (
                <>
                  <span>{formula.name.en}</span>
                  <span className="block text-sm font-semibold text-indigo-600 dark:text-indigo-400 font-hindi mt-0.5">
                    {formula.name.hi}
                  </span>
                </>
              ) : (
                <span className={lang === 'hi' ? 'font-hindi' : ''}>
                  {pickText(formula.name, lang)}
                </span>
              )}
            </h3>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              title="Copy formula"
              aria-label="Copy formula"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-emerald-600 dark:text-emerald-400">
                    {pickText(UI_COPY.common.copied, lang)}
                  </span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{pickText(UI_COPY.common.copyFormula, lang)}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => toggleFormulaBookmark(formula.id)}
              className={`inline-flex items-center justify-center gap-1 min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                isBookmarked
                  ? 'border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark formula'}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => toggleFormulaLearned(formula.id)}
              className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] min-w-[44px] px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                isLearned
                  ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-700/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                  : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
              aria-label={isLearned ? 'Mark as unlearned' : 'Mark as learned'}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span className="hidden sm:inline">
                {isLearned
                  ? pickText(UI_COPY.common.learned, lang)
                  : pickText(UI_COPY.common.markLearned, lang)}
              </span>
            </button>
          </div>
        </div>

        {/* Equation Display Box */}
        <div className="my-4 px-3 sm:px-4 py-4 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-slate-900 dark:text-slate-100 overflow-x-auto max-w-full">
          <MathBlock latex={formula.latex} displayMode={true} />
        </div>

        {/* Equivalent Forms (if any) */}
        {formula.equivalentForms && formula.equivalentForms.length > 0 && (
          <div className="mb-4 px-3.5 py-2.5 rounded-xl bg-slate-50/70 dark:bg-slate-950/40 border border-slate-200/70 dark:border-slate-800/80">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block mb-1.5">
              {lang === 'hi' ? 'समतुल्य रूप (Equivalent Forms)' : 'Equivalent Forms'}
            </span>
            <div className="flex flex-wrap gap-2 overflow-x-auto max-w-full">
              {formula.equivalentForms.map((eq, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-800 dark:text-slate-200"
                >
                  <MathBlock latex={eq} displayMode={false} />
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Variables & Symbols Always Visible Directly Under Formula */}
        {formula.variables.length > 0 && (
          <div className="mb-4 p-3.5 rounded-xl bg-slate-50/70 dark:bg-slate-950/50 border border-slate-200/70 dark:border-slate-800/80 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {lang === 'hi'
                ? 'सूत्र के प्रतीकों का अर्थ (जहाँ)'
                : lang === 'both'
                  ? 'Where (Symbols in Formula / सूत्र में प्रयुक्त प्रतीक)'
                  : 'Where (Symbols in Formula)'}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2">
              {formula.variables.map((v, i) => (
                <div
                  key={i}
                  className="flex items-start gap-2 p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800"
                >
                  <div className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 font-mono text-xs shrink-0">
                    <MathBlock latex={v.symbol} displayMode={false} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-slate-800 dark:text-slate-100 leading-snug">
                      {lang === 'both' ? (
                        <>
                          <span>{v.meaning.en}</span>
                          <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-hindi">
                            {v.meaning.hi}
                          </span>
                        </>
                      ) : (
                        <span className={lang === 'hi' ? 'font-hindi' : ''}>
                          {pickText(v.meaning, lang)}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">Unit: {v.unit}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Standard Constant Values Used in This Formula */}
        {usedConstants.length > 0 && (
          <div className="mb-4 p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
              {lang === 'hi'
                ? 'इस सूत्र में प्रयुक्त नियतांक मान (Constants)'
                : lang === 'both'
                  ? 'Constant Values Used / प्रयुक्त नियतांक मान'
                  : 'Constant Values Used'}
            </div>
            <div className="flex flex-wrap gap-2">
              {usedConstants.map((c) => (
                <div
                  key={c.id}
                  className="inline-flex flex-wrap items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-200/80 dark:border-amber-800/60 text-xs"
                >
                  <span className="font-semibold text-blue-700 dark:text-blue-300">
                    <MathBlock latex={c.symbolLatex} displayMode={false} />
                  </span>
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    = {c.value}
                  </span>
                  {c.alternateValue && (
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      ({c.alternateValue})
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Metadata Pills (SI Unit + Dimension + Toggle) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              <strong className="font-semibold">SI Unit:</strong> {formula.siUnit}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 font-mono">
              <strong>Dim:</strong> {formula.dimensionalFormula}
            </span>
            {formula.sourceModule && (
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                <strong>Source:</strong> {formula.sourceModule}
                {formula.sourcePdfPage ? ` · PDF p.${formula.sourcePdfPage}` : ''}
                {formula.sourceType ? ` (${formula.sourceType})` : ''}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setLocalOverride({ version: expandVersion, open: !expanded })}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors"
          >
            <span>
              {expanded
                ? pickText(UI_COPY.common.collapseDetails, lang)
                : pickText(UI_COPY.common.expandDetails, lang)}
            </span>
            {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Expandable Detailed Breakdown */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            className="overflow-hidden border-t border-slate-200 dark:border-slate-800"
          >
            <div className="p-5 sm:p-6 space-y-5 bg-slate-50/60 dark:bg-slate-950/40 text-sm">
              {/* Detailed Explanations (EN & HI) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {(lang === 'en' || lang === 'both') && (
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
                      Detailed Explanation (English)
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      <RichMathText text={formula.explanation.en} />
                    </p>
                  </div>
                )}

                {(lang === 'hi' || lang === 'both') && (
                  <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-1.5">
                      विस्तृत व्याख्या (हिंदी)
                    </h4>
                    <p className="text-slate-700 dark:text-slate-300 font-hindi">
                      <RichMathText text={formula.explanation.hi} />
                    </p>
                  </div>
                )}
              </div>

              {/* Conditions of Applicability & Where/When to Use */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200/70 dark:border-indigo-900/60">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Conditions of Applicability</span>
                  </div>
                  {lang !== 'hi' && (
                    <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm">
                      <RichMathText text={formula.conditionsOfApplicability.en} />
                    </p>
                  )}
                  {lang !== 'en' && (
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-hindi mt-1">
                      <RichMathText text={formula.conditionsOfApplicability.hi} />
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/70 dark:border-blue-900/60">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-1.5">
                    <Target className="w-4 h-4" />
                    <span>Where &amp; When to Use</span>
                  </div>
                  {lang !== 'hi' && (
                    <p className="text-slate-700 dark:text-slate-200 text-xs sm:text-sm">
                      <RichMathText text={formula.whenToUse.en} />
                    </p>
                  )}
                  {lang !== 'en' && (
                    <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-hindi mt-1">
                      <RichMathText text={formula.whenToUse.hi} />
                    </p>
                  )}
                </div>
              </div>

              {/* Solved Application Example */}
              <div className="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  <Sparkles className="w-4 h-4" />
                  <span>NEET Application Example</span>
                </div>
                <div className="text-slate-800 dark:text-slate-100 font-medium text-xs sm:text-sm">
                  {lang !== 'hi' && (
                    <p>
                      <RichMathText text={formula.example.problem.en} />
                    </p>
                  )}
                  {lang !== 'en' && (
                    <p className="font-hindi text-slate-700 dark:text-slate-200 mt-1">
                      <RichMathText text={formula.example.problem.hi} />
                    </p>
                  )}
                </div>
                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400 mr-1.5">
                    Solution:
                  </span>
                  {lang !== 'hi' && <RichMathText text={formula.example.solution.en} />}
                  {lang !== 'en' && (
                    <p className="font-hindi mt-1 text-slate-600 dark:text-slate-300">
                      <RichMathText text={formula.example.solution.hi} />
                    </p>
                  )}
                </div>
              </div>

              {/* Shortcuts, Mistakes, Special Cases */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/50">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-2">
                    <Lightbulb className="w-4 h-4" />
                    <span>NEET Shortcuts &amp; Tricks</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {(lang !== 'hi' ? formula.shortcuts.en : []).map((tip, i) => (
                      <li key={`en-${i}`}>
                        <RichMathText text={tip} />
                      </li>
                    ))}
                    {(lang !== 'en' ? formula.shortcuts.hi : []).map((tip, i) => (
                      <li key={`hi-${i}`} className="font-hindi">
                        <RichMathText text={tip} />
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Common Mistakes &amp; Special Cases</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 list-disc pl-4">
                    {(lang !== 'hi' ? formula.commonMistakes.en : []).map((m, i) => (
                      <li key={`men-${i}`}>
                        <RichMathText text={m} />
                      </li>
                    ))}
                    {(lang !== 'en' ? formula.commonMistakes.hi : []).map((m, i) => (
                      <li key={`mhi-${i}`} className="font-hindi">
                        <RichMathText text={m} />
                      </li>
                    ))}
                    {(lang !== 'hi' ? formula.specialCases.en : []).map((s, i) => (
                      <li key={`sen-${i}`} className="text-indigo-700 dark:text-indigo-300">
                        <RichMathText text={s} />
                      </li>
                    ))}
                    {(lang !== 'en' ? formula.specialCases.hi : []).map((s, i) => (
                      <li key={`shi-${i}`} className="font-hindi text-indigo-700 dark:text-indigo-300">
                        <RichMathText text={s} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Related Formulas */}
              {formula.relatedFormulaIds.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <Link2 className="w-3.5 h-3.5" />
                    Related:
                  </span>
                  {formula.relatedFormulaIds.map((rid) => {
                    const rel = FORMULA_MAP[rid];
                    if (!rel) return null;
                    return (
                      <Link
                        key={rid}
                        href={`/explorer?chapter=${rel.chapterId}&formula=${rel.id}`}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-medium text-blue-600 dark:text-blue-400 hover:border-blue-400 transition-colors"
                      >
                        {pickText(rel.name, lang)}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
