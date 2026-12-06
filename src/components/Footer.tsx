'use client';

import React from 'react';
import Link from 'next/link';
import { Atom } from 'lucide-react';

export function Footer() {
  return (
    <footer className="no-print border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-sm">
            <Atom className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>NEET PHYSICS – Ultimate Learning Hub</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xl">
            Strictly mapped to the official 20-unit NMC NEET-UG Physics syllabus. Deleted topics
            are excluded, and verified PYQs are explicitly separated from original NEET-style practice MCQs.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-600 dark:text-slate-300">
          <Link href="/explorer" className="hover:text-blue-600 dark:hover:text-blue-400">
            Formula Explorer
          </Link>
          <Link href="/revision" className="hover:text-blue-600 dark:hover:text-blue-400">
            Quick Revision
          </Link>
          <Link href="/pyq" className="hover:text-blue-600 dark:hover:text-blue-400">
            PYQ Practice
          </Link>
          <Link href="/mock-test" className="hover:text-blue-600 dark:hover:text-blue-400">
            Mock Test
          </Link>
          <Link href="/progress" className="hover:text-blue-600 dark:hover:text-blue-400">
            Progress
          </Link>
          <Link href="/about" className="hover:text-blue-600 dark:hover:text-blue-400">
            Syllabus & About
          </Link>
        </div>
      </div>
    </footer>
  );
}
