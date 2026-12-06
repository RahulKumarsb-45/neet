'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  Search,
  Sparkles,
  Timer,
  Zap,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '@/data/chapters';
import { ALL_FORMULAS, FORMULA_MAP } from '@/data/formulas';
import { ALL_QUESTIONS } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { ChapterCard } from '@/components/ChapterCard';
import { MathBlock } from '@/components/MathRenderer';
import { UI_COPY, pickText } from '@/lib/i18n';

export default function HomePage() {
  const { state, isHydrated } = useLearning();
  const lang = state.language;

  const [classFilter, setClassFilter] = useState<'all' | 11 | 12>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const pyqCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.category === 'pyq').length,
    []
  );

  const attemptStats = useMemo(() => {
    const entries = Object.values(state.questionAttempts);
    const total = entries.length;
    const correct = entries.filter((e) => e.isCorrect).length;
    const accuracy = total > 0 ? Math.round((correct / total) * 100) : 0;
    return { total, correct, accuracy };
  }, [state.questionAttempts]);

  const formulaProgressPct = Math.round(
    (state.learnedFormulas.length / ALL_FORMULAS.length) * 100
  );

  const filteredChapters = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return CHAPTERS.filter((ch) => {
      if (classFilter !== 'all' && ch.classLevel !== classFilter) return false;
      if (!q) return true;
      return (
        ch.title.en.toLowerCase().includes(q) ||
        ch.title.hi.toLowerCase().includes(q) ||
        `unit ${ch.unitNumber}`.includes(q) ||
        ch.summary.en.toLowerCase().includes(q) ||
        ch.syllabusTopics.some((t) => t.en.toLowerCase().includes(q))
      );
    });
  }, [classFilter, searchTerm]);

  const matchingFormulas = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return [];
    return ALL_FORMULAS.filter(
      (f) =>
        f.name.en.toLowerCase().includes(q) ||
        f.name.hi.toLowerCase().includes(q) ||
        f.topic.en.toLowerCase().includes(q) ||
        f.plainText.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [searchTerm]);

  const bookmarkedPreview = useMemo(
    () =>
      state.bookmarkedFormulas
        .map((id) => FORMULA_MAP[id])
        .filter(Boolean)
        .slice(0, 4),
    [state.bookmarkedFormulas]
  );

  const recentChaptersList = useMemo(
    () =>
      state.recentChapters
        .map((r) => CHAPTER_MAP[r.chapterId])
        .filter(Boolean)
        .slice(0, 4),
    [state.recentChapters]
  );

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-8 sm:space-y-10">
      {/* Hero Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="rounded-2xl sm:rounded-3xl border border-blue-200/80 dark:border-blue-900/60 bg-white dark:bg-slate-900 p-4 sm:p-8 lg:p-10 shadow-xs"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 text-xs font-semibold">
              <Award className="w-3.5 h-3.5" />
              <span>
                {lang === 'hi'
                  ? 'आधिकारिक 20-इकाई NMC NEET-UG पाठ्यक्रम पर आधारित'
                  : 'Official 20-Unit NMC NEET-UG Physics Syllabus'}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              NEET PHYSICS –{' '}
              <span className="text-blue-600 dark:text-blue-400">Ultimate Learning Hub</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              {lang === 'hi'
                ? 'हिंदी और अंग्रेज़ी में विस्तृत सूत्र व्याख्या, त्वरित सूत्र पुनरावृत्ति पत्रक (केवल सूत्र), तथा सत्यापित NEET PYQs व समयबद्ध मॉक टेस्ट के साथ संपूर्ण तैयारी।'
                : 'Master every prescribed NEET-UG Physics formula with bilingual Hindi & English explanations, revise rapidly with formula-only sheets, and practice verified NEET PYQs with timed mock tests.'}
            </p>

            {/* Inline Global Dashboard Search */}
            <div className="relative max-w-xl pt-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 mt-0.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={pickText(UI_COPY.common.searchPlaceholder, lang)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
              />
            </div>

            {matchingFormulas.length > 0 && (
              <div className="max-w-xl rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-2 space-y-1">
                <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Matching Formulas
                </p>
                {matchingFormulas.map((f) => (
                  <Link
                    key={f.id}
                    href={`/explorer?chapter=${f.chapterId}&formula=${f.id}`}
                    className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white dark:hover:bg-slate-900 text-xs transition-colors"
                  >
                    <span className="font-semibold text-slate-800 dark:text-slate-100">
                      {pickText(f.name, lang)}
                    </span>
                    <span className="font-mono text-blue-600 dark:text-blue-400 truncate max-w-[200px]">
                      {f.plainText}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Live Progress Summary Panel */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Syllabus Units</span>
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {CHAPTERS.length}
              </div>
              <div className="text-[11px] text-slate-500">
                {isHydrated ? state.completedChapters.length : 0} marked complete
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Formula Mastery</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {isHydrated ? `${formulaProgressPct}%` : '—'}
              </div>
              <div className="text-[11px] text-slate-500">
                {isHydrated ? `${state.learnedFormulas.length}/${ALL_FORMULAS.length}` : ALL_FORMULAS.length} formulas
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>MCQ Accuracy</span>
                <BarChart3 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {isHydrated ? `${attemptStats.accuracy}%` : '—'}
              </div>
              <div className="text-[11px] text-slate-500">
                {isHydrated ? `${attemptStats.correct}/${attemptStats.total} solved` : `${ALL_QUESTIONS.length} MCQs`}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>Bookmarks</span>
                <Bookmark className="w-4 h-4 text-amber-500" />
              </div>
              <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {isHydrated
                  ? state.bookmarkedFormulas.length + state.bookmarkedQuestions.length
                  : '—'}
              </div>
              <Link
                href="/bookmarks"
                className="inline-block text-[11px] font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                View saved items →
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Three Large Interactive Section Cards */}
      <section aria-label="Core Learning Sections" className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Card 1: Formula Explorer */}
        <Link
          href="/explorer"
          className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-500 hover:shadow-lg transition-all flex flex-col justify-between gap-5"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                Section 01 · Learn Deeply
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {pickText(UI_COPY.nav.explorer, lang)}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'hi'
                ? 'सभी 20 इकाइयों के सूत्र, हिंदी व अंग्रेज़ी व्याख्या, SI मात्रक, विमाएँ, हल किए उदाहरण, शॉर्टकट व सामान्य गलतियाँ।'
                : `Explore ${ALL_FORMULAS.length} high-yield formulas across all 20 units with Hindi & English explanations, SI units, dimensions, examples, shortcuts & common pitfalls.`}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-blue-600 dark:text-blue-400">
            <span>{ALL_FORMULAS.length} Detailed Formulas</span>
            <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Open Explorer <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        {/* Card 2: Quick Formula Revision */}
        <Link
          href="/revision"
          className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-indigo-500 hover:shadow-lg transition-all flex flex-col justify-between gap-5"
        >
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Section 02 · Pure Formulas Only
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {pickText(UI_COPY.nav.revision, lang)}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'hi'
                ? 'बिना किसी थ्योरी या व्याख्या के केवल शुद्ध गणितीय सूत्र — एक-क्लिक कॉपी व प्रिंट-योग्य रिवीजन शीट के साथ।'
                : 'Zero theory, zero clutter—just clean chapter-wise mathematical equations synced 1:1 with the Formula Explorer, plus instant copy & print-ready formula sheets.'}
            </p>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-bold text-indigo-600 dark:text-indigo-400">
            <span>Print-Friendly Sheets</span>
            <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
              Revise Fast <ArrowRight className="w-4 h-4" />
            </span>
          </div>
        </Link>

        {/* Card 3: PYQ Practice & Timed Mock Test */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-blue-500 hover:shadow-lg transition-all flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-900 dark:bg-blue-500 text-white flex items-center justify-center shadow-xs">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Section 03 · Practice &amp; Test
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                {pickText(UI_COPY.nav.pyq, lang)}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lang === 'hi'
                ? `${pyqCount} सत्यापित NEET PYQs व NEET-शैली अभ्यास प्रश्न (आसान, मध्यम, कठिन), हिंदी-अंग्रेज़ी समाधान एवं समयबद्ध मॉक टेस्ट।`
                : `Practice ${pyqCount} verified NEET PYQs & original NEET-style MCQs across Easy, Medium & Hard levels with bilingual solutions and timed CBT mock tests.`}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <Link
              href="/pyq"
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
            >
              Practice MCQs <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/mock-test"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-indigo-500 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
            >
              <Timer className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              Mock Test
            </Link>
          </div>
        </div>
      </section>

      {/* Recently Viewed & Bookmarked Formulas Quick Row */}
      {isHydrated && (recentChaptersList.length > 0 || bookmarkedPreview.length > 0) && (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recently Viewed Chapters */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                Recently Viewed Chapters
              </h3>
              <Link
                href="/progress"
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                Full Progress
              </Link>
            </div>
            {recentChaptersList.length === 0 ? (
              <p className="text-xs text-slate-500 py-4">
                Open any chapter below to track your recent study history here.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {recentChaptersList.map((ch) => (
                  <Link
                    key={ch.id}
                    href={`/chapters/${ch.slug}`}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-blue-400 transition-colors"
                  >
                    <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                      Unit {ch.unitNumber}
                    </span>
                    <div className="text-xs font-semibold text-slate-900 dark:text-white truncate mt-0.5">
                      {pickText(ch.title, lang)}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Bookmarked Formulas */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                Bookmarked Formulas
              </h3>
              <Link
                href="/bookmarks"
                className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
              >
                View All ({state.bookmarkedFormulas.length})
              </Link>
            </div>
            {bookmarkedPreview.length === 0 ? (
              <p className="text-xs text-slate-500 py-4">
                Bookmark high-yield formulas in Formula Explorer for quick one-click revision.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {bookmarkedPreview.map((f) => (
                  <Link
                    key={f.id}
                    href={`/explorer?chapter=${f.chapterId}&formula=${f.id}`}
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 hover:border-amber-400 transition-colors overflow-hidden"
                  >
                    <div className="text-xs font-bold text-slate-900 dark:text-white truncate mb-1">
                      {pickText(f.name, lang)}
                    </div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-300 truncate">
                      <MathBlock latex={f.latex} displayMode={false} />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Chapter-wise Syllabus Navigation (All 20 Units) */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Complete 20-Unit NEET Physics Syllabus
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Select any unit for prescribed syllabus checklist, bilingual formulas, quick revision, and chapter MCQs.
            </p>
          </div>

          <div className="inline-flex items-center p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 self-start">
            {(['all', 11, 12] as const).map((tab) => (
              <button
                key={String(tab)}
                type="button"
                onClick={() => setClassFilter(tab)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  classFilter === tab
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {tab === 'all'
                  ? pickText(UI_COPY.common.allChapters, lang)
                  : tab === 11
                  ? pickText(UI_COPY.common.class11, lang)
                  : pickText(UI_COPY.common.class12, lang)}
              </button>
            ))}
          </div>
        </div>

        {filteredChapters.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center text-sm text-slate-500">
            {pickText(UI_COPY.common.noResults, lang)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredChapters.map((chapter) => (
              <ChapterCard key={chapter.id} chapter={chapter} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
