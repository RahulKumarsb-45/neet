'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Award,
  CheckCircle2,
  Filter,
  HelpCircle,
  Search,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import { CHAPTERS, CHAPTER_MAP } from '@/data/chapters';
import { ALL_QUESTIONS } from '@/data/questions';
import { Difficulty, QuestionCategory } from '@/types/physics';
import { useLearning } from '@/context/LearningContext';
import { QuestionCard } from '@/components/QuestionCard';
import { UI_COPY, pickText } from '@/lib/i18n';

function PyqPracticeInner({
  initialChapter,
  targetQuestion,
}: {
  initialChapter: string;
  targetQuestion: string | null;
}) {
  const { state, isHydrated } = useLearning();
  const lang = state.language;

  const [selectedChapter, setSelectedChapter] = useState<string>(
    initialChapter && CHAPTER_MAP[initialChapter] ? initialChapter : 'all'
  );
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | Difficulty>('all');
  const [selectedCategory, setSelectedCategory] = useState<'all' | QuestionCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (targetQuestion) {
      const el = document.getElementById(targetQuestion);
      if (el) {
        const t = setTimeout(
          () => el.scrollIntoView({ behavior: 'smooth', block: 'center' }),
          150
        );
        return () => clearTimeout(t);
      }
    }
  }, [targetQuestion, selectedChapter]);

  const availableTopics = useMemo(() => {
    const pool =
      selectedChapter === 'all'
        ? ALL_QUESTIONS
        : ALL_QUESTIONS.filter((q) => q.chapterId === selectedChapter);
    const seen = new Set<string>();
    const list: { en: string; hi: string }[] = [];
    for (const qn of pool) {
      if (!seen.has(qn.topic.en)) {
        seen.add(qn.topic.en);
        list.push(qn.topic);
      }
    }
    return list;
  }, [selectedChapter]);

  const filteredQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_QUESTIONS.filter((qn) => {
      if (selectedChapter !== 'all' && qn.chapterId !== selectedChapter) return false;
      if (selectedTopic !== 'all' && qn.topic.en !== selectedTopic) return false;
      if (selectedDifficulty !== 'all' && qn.difficulty !== selectedDifficulty) return false;
      if (selectedCategory !== 'all' && qn.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        qn.question.en.toLowerCase().includes(q) ||
        qn.question.hi.toLowerCase().includes(q) ||
        qn.topic.en.toLowerCase().includes(q) ||
        (qn.examYear && qn.examYear.toLowerCase().includes(q))
      );
    });
  }, [selectedChapter, selectedTopic, selectedDifficulty, selectedCategory, searchQuery]);

  const filteredStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    for (const qn of filteredQuestions) {
      const att = state.questionAttempts[qn.id];
      if (att) {
        attempted += 1;
        if (att.isCorrect) correct += 1;
      }
    }
    const incorrect = attempted - correct;
    const neetScore = correct * 4 - incorrect;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    return { attempted, correct, incorrect, neetScore, accuracy };
  }, [filteredQuestions, state.questionAttempts]);

  const pyqCount = useMemo(() => ALL_QUESTIONS.filter((q) => q.category === 'pyq').length, []);
  const practiceCount = ALL_QUESTIONS.length - pyqCount;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <HelpCircle className="w-3.5 h-3.5" />
            Section 03 · Chapter-Wise MCQ Practice
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {pickText(UI_COPY.nav.pyq, lang)}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            Practice {pyqCount} verified NEET PYQs and {practiceCount} original NEET-pattern MCQs with bilingual Hindi &amp; English solutions.
          </p>
        </div>

        <Link
          href="/mock-test"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold self-start md:self-auto transition-colors"
        >
          <Timer className="w-4 h-4" />
          Switch to Timed Mock Test
        </Link>
      </div>

      <div className="rounded-2xl border border-indigo-200/80 dark:border-indigo-900/60 bg-indigo-50/70 dark:bg-indigo-950/30 px-4 py-3 flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
        <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <p>
          <strong>Content Integrity Guarantee:</strong> Questions tagged{' '}
          <span className="font-semibold text-indigo-700 dark:text-indigo-300">Verified PYQ</span>{' '}
          carry authentic NEET-UG exam years (2019–2024). Additional coverage questions are explicitly labelled{' '}
          <span className="font-semibold">NEET-Style Practice Question</span> so exam history is never fabricated.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500">Showing Questions</span>
          <div className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {filteredQuestions.length}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500">Solved in Filter</span>
          <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400 mt-0.5">
            {isHydrated ? `${filteredStats.attempted}/${filteredQuestions.length}` : '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500">Accuracy</span>
          <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5">
            {isHydrated ? `${filteredStats.accuracy}%` : '—'}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
          <span className="text-xs text-slate-500">NEET Score (+4/-1)</span>
          <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5">
            {isHydrated ? filteredStats.neetScore : '—'}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
          <Filter className="w-3.5 h-3.5" />
          Filter Questions
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question or year (e.g. 2024)..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={selectedChapter}
            onChange={(e) => {
              setSelectedChapter(e.target.value);
              setSelectedTopic('all');
            }}
            aria-label="Filter by chapter"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All 20 Chapters</option>
            {CHAPTERS.map((ch) => (
              <option key={ch.id} value={ch.id}>
                Unit {ch.unitNumber}: {pickText(ch.title, lang)}
              </option>
            ))}
          </select>

          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            aria-label="Filter by topic"
            className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-xs sm:text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Topics</option>
            {availableTopics.map((t) => (
              <option key={t.en} value={t.en}>
                {pickText(t, lang)}
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2">
            {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
              <button
                key={diff}
                type="button"
                onClick={() => setSelectedDifficulty(diff)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold capitalize border transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-500 mr-1">Source Type:</span>
          {(
            [
              { id: 'all', label: `All (${ALL_QUESTIONS.length})`, icon: CheckCircle2 },
              { id: 'pyq', label: `Verified PYQs Only (${pyqCount})`, icon: Award },
              { id: 'practice', label: `NEET-Style Practice (${practiceCount})`, icon: HelpCircle },
            ] as const
          ).map((src) => {
            const Icon = src.icon;
            return (
              <button
                key={src.id}
                type="button"
                onClick={() => setSelectedCategory(src.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                  selectedCategory === src.id
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {src.label}
              </button>
            );
          })}
        </div>
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-12 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            No questions match the selected filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedChapter('all');
              setSelectedTopic('all');
              setSelectedDifficulty('all');
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Reset all filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((qn, idx) => (
            <QuestionCard key={qn.id} question={qn} indexNumber={idx + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function PyqPracticeWrapper() {
  const searchParams = useSearchParams();
  const initialChapter = searchParams.get('chapter') || 'all';
  const targetQuestion = searchParams.get('q');
  return (
    <PyqPracticeInner
      key={initialChapter}
      initialChapter={initialChapter}
      targetQuestion={targetQuestion}
    />
  );
}

export default function PyqPracticePage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-4">
          <div className="h-8 w-56 rounded-lg bg-slate-200 dark:bg-slate-800 animate-pulse" />
          <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
        </div>
      }
    >
      <PyqPracticeWrapper />
    </Suspense>
  );
}
