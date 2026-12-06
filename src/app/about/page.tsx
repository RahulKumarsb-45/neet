'use client';

import React from 'react';
import Link from 'next/link';
import {
  Atom,
  Award,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  Timer,
  Zap,
} from 'lucide-react';
import { CHAPTERS } from '@/data/chapters';
import { ALL_FORMULAS } from '@/data/formulas';
import { ALL_QUESTIONS } from '@/data/questions';
import { useLearning } from '@/context/LearningContext';
import { pickText } from '@/lib/i18n';

const EXCLUDED_DELETED_TOPICS = [
  { unit: 'Unit 1 · Physics & Measurement', omitted: 'Scope and excitement of physics; nature of physical laws; physics, technology and society.' },
  { unit: 'Unit 7 · Properties of Solids & Liquids', omitted: 'Reynolds number, Poisson’s ratio, and Newton’s law of cooling.' },
  { unit: 'Unit 8 · Thermodynamics', omitted: 'Carnot heat engine, refrigerator, and heat pump efficiency calculations.' },
  { unit: 'Unit 10 · Oscillations & Waves', omitted: 'Doppler effect in sound, damped and forced oscillations.' },
  { unit: 'Unit 12 · Current Electricity', omitted: 'Potentiometer (EMF comparison & internal resistance) and carbon resistor colour codes.' },
  { unit: 'Unit 13 · Magnetic Effects & Magnetism', omitted: 'Cyclotron and Earth’s magnetic field elements (dip angle, declination).' },
  { unit: 'Unit 16 · Optics', omitted: 'Resolving power of microscopes and astronomical telescopes.' },
  { unit: 'Unit 17 · Dual Nature', omitted: 'Davisson-Germer experimental setup details (wave-nature conclusion retained).' },
  { unit: 'Unit 18 · Atoms & Nuclei', omitted: 'Radioactive decay law (half-life & α/β/γ decay rate equations).' },
  { unit: 'Unit 19 · Electronic Devices', omitted: 'Junction transistors, transistor amplifiers, switches, and oscillators.' },
];

export default function AboutPage() {
  const { state } = useLearning();
  const lang = state.language;

  const pyqCount = ALL_QUESTIONS.filter((q) => q.category === 'pyq').length;

  const chapterChecklist = CHAPTERS.map((ch) => {
    const formulas = ALL_FORMULAS.filter((f) => f.chapterId === ch.id);
    const questions = ALL_QUESTIONS.filter((q) => q.chapterId === ch.id);
    const pyqs = questions.filter((q) => q.category === 'pyq');
    const practice = questions.filter((q) => q.category === 'practice');
    const completeExplanations = formulas.filter(
      (f) =>
        Boolean(f.explanation.en && f.explanation.hi) &&
        Boolean(f.conditionsOfApplicability?.en && f.conditionsOfApplicability?.hi)
    ).length;
    const easy = questions.filter((q) => q.difficulty === 'easy').length;
    const medium = questions.filter((q) => q.difficulty === 'medium').length;
    const hard = questions.filter((q) => q.difficulty === 'hard').length;
    const isComplete =
      formulas.length > 0 &&
      completeExplanations === formulas.length &&
      pyqs.length > 0 &&
      practice.length > 0;

    return {
      chapter: ch,
      topicsCount: ch.syllabusTopics.length,
      formulasCount: formulas.length,
      explanationsCount: completeExplanations,
      pyqsCount: pyqs.length,
      practiceCount: practice.length,
      easy,
      medium,
      hard,
      isComplete,
    };
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Intro Hero */}
      <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold">
          <Atom className="w-4 h-4" />
          About This Learning Platform
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
          NEET PHYSICS – Ultimate Learning Hub
        </h1>

        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Built exclusively for NEET-UG medical aspirants, this platform brings together deep bilingual conceptual formula mastery (Hindi &amp; English), distraction-free formula revision sheets, verified previous year questions, and timed NTA CBT mock exams under one roof.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-xl font-extrabold text-blue-600 dark:text-blue-400">
              {CHAPTERS.length} Units
            </div>
            <div className="text-xs text-slate-500">100% Official NMC Syllabus</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">
              {ALL_FORMULAS.length} Formulas
            </div>
            <div className="text-xs text-slate-500">Single-Source Synced Database</div>
          </div>
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
            <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {pyqCount} Verified PYQs
            </div>
            <div className="text-xs text-slate-500">+ {ALL_QUESTIONS.length - pyqCount} Pattern Practice MCQs</div>
          </div>
        </div>
      </section>

      {/* Content Integrity Policy */}
      <section className="rounded-2xl border border-indigo-200 dark:border-indigo-900/60 bg-indigo-50/60 dark:bg-indigo-950/20 p-6 space-y-3">
        <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 font-bold text-base">
          <ShieldCheck className="w-5 h-5" />
          PYQ &amp; Syllabus Integrity Policy
        </div>
        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
          <li>
            <strong>Strict PYQ Verification:</strong> Only authentic NEET-UG questions (2019–2024) are tagged as <span className="font-semibold">Verified PYQ</span> with their exact exam year. Additional chapter coverage MCQs are explicitly marked <span className="font-semibold">Original NEET-Pattern Practice Question</span>.
          </li>
          <li>
            <strong>Zero Deleted Syllabus Bloat:</strong> Every topic is mapped directly to the official 20-unit NMC NEET-UG Physics curriculum, omitting deleted sub-topics so you never waste study hours on unexamined material.
          </li>
          <li>
            <strong>1:1 Formula Consistency:</strong> Quick Formula Revision reads directly from the exact same Formula Explorer database, enforcing zero theory/tips clutter in rapid revision mode.
          </li>
        </ul>
      </section>

      {/* Recommended Study Loop */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            step: 'Step 1',
            title: 'Formula Explorer',
            desc: 'Understand formulas in Hindi & English with variables, examples, and common mistakes.',
            href: '/explorer',
            icon: BookOpen,
          },
          {
            step: 'Step 2',
            title: 'Quick Revision',
            desc: 'Scan and print pure formula-only sheets before tests without distracting explanations.',
            href: '/revision',
            icon: Zap,
          },
          {
            step: 'Step 3',
            title: 'PYQ Practice',
            desc: 'Solve Easy, Medium & Hard MCQs filtered by chapter, topic, and PYQ source.',
            href: '/pyq',
            icon: HelpCircle,
          },
          {
            step: 'Step 4',
            title: 'Timed Mock Test',
            desc: 'Benchmark speed (+4/-1) and review chapter-wise accuracy on Progress Dashboard.',
            href: '/mock-test',
            icon: Timer,
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.step}
              href={item.href}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 hover:border-blue-400 transition-colors space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {item.step}
                </span>
                <Icon className="w-4 h-4 text-slate-400" />
              </div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">{item.title}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{item.desc}</p>
            </Link>
          );
        })}
      </section>

      {/* Rationalized Deleted Topics Excluded */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-base">
          <Award className="w-5 h-5 text-blue-600" />
          Excluded Deleted Topics (Per NMC Rationalized Syllabus)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {EXCLUDED_DELETED_TOPICS.map((item) => (
            <div
              key={item.unit}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-100 dark:border-slate-800 text-xs space-y-1"
            >
              <div className="font-bold text-slate-800 dark:text-slate-100">{item.unit}</div>
              <div className="text-slate-500 dark:text-slate-400">Excluded: {item.omitted}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete 20-Unit Content Completeness Checklist */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            Chapter-Wise Content Completeness Checklist (All 20 NMC Units)
          </h2>
          <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-200 dark:border-emerald-800">
            {chapterChecklist.filter((c) => c.isComplete).length} / {CHAPTERS.length} Units Verified
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-3 font-semibold">Unit &amp; Chapter</th>
                <th className="py-2.5 px-2 font-semibold text-center">Topics</th>
                <th className="py-2.5 px-2 font-semibold text-center">Formulas (12-Field)</th>
                <th className="py-2.5 px-2 font-semibold text-center">Quick Rev</th>
                <th className="py-2.5 px-2 font-semibold text-center">Verified PYQs</th>
                <th className="py-2.5 px-2 font-semibold text-center">Practice MCQs</th>
                <th className="py-2.5 px-2 font-semibold text-center">E / M / H</th>
                <th className="py-2.5 pl-2 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {chapterChecklist.map((row) => (
                <tr key={row.chapter.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                  <td className="py-2.5 pr-3">
                    <Link
                      href={`/chapters/${row.chapter.slug}`}
                      className="font-semibold text-slate-800 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400"
                    >
                      Unit {row.chapter.unitNumber}: {pickText(row.chapter.title, lang)}
                    </Link>
                  </td>
                  <td className="py-2.5 px-2 text-center text-slate-600 dark:text-slate-300">
                    {row.topicsCount}
                  </td>
                  <td className="py-2.5 px-2 text-center font-medium text-indigo-700 dark:text-indigo-300">
                    {row.explanationsCount}/{row.formulasCount}
                  </td>
                  <td className="py-2.5 px-2 text-center text-emerald-600 dark:text-emerald-400 font-semibold">
                    1:1 Sync
                  </td>
                  <td className="py-2.5 px-2 text-center font-semibold text-blue-600 dark:text-blue-400">
                    {row.pyqsCount}
                  </td>
                  <td className="py-2.5 px-2 text-center text-slate-700 dark:text-slate-300">
                    {row.practiceCount}
                  </td>
                  <td className="py-2.5 px-2 text-center text-slate-500 dark:text-slate-400 font-mono">
                    {row.easy}/{row.medium}/{row.hard}
                  </td>
                  <td className="py-2.5 pl-2 text-right">
                    <span
                      className={
                        row.isComplete
                          ? 'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }
                    >
                      {row.isComplete ? 'Complete' : 'Partial'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-2.5 text-xs md:hidden">
          {chapterChecklist.map((row) => (
            <Link
              key={row.chapter.id}
              href={`/chapters/${row.chapter.slug}`}
              className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-blue-400 transition-colors space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  Unit {row.chapter.unitNumber}: {pickText(row.chapter.title, lang)}
                </span>
                <span className="shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  {row.isComplete ? 'Complete' : 'Partial'}
                </span>
              </div>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400">
                <span>{row.formulasCount} Formulas (EN/HI)</span>
                <span>{row.pyqsCount} PYQs</span>
                <span>{row.practiceCount} Practice</span>
                <span>E/M/H: {row.easy}/{row.medium}/{row.hard}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
