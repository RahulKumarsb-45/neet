'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Atom,
  BarChart3,
  Bookmark,
  BookOpen,
  ClipboardList,
  HelpCircle,
  Home,
  Info,
  Languages,
  Menu,
  Moon,
  Search,
  Sun,
  Timer,
  X,
  Zap,
} from 'lucide-react';
import { useLearning } from '@/context/LearningContext';
import { GlobalSearchModal } from './GlobalSearchModal';
import { LanguageMode } from '@/types/physics';
import { UI_COPY, pickText } from '@/lib/i18n';

const NAV_LINKS = [
  { href: '/', key: 'home' as const, icon: Home },
  { href: '/explorer', key: 'explorer' as const, icon: BookOpen },
  { href: '/revision', key: 'revision' as const, icon: Zap },
  { href: '/pyq', key: 'pyq' as const, icon: HelpCircle },
  { href: '/mock-test', key: 'mockTest' as const, icon: Timer },
  { href: '/bookmarks', key: 'bookmarks' as const, icon: Bookmark },
  { href: '/progress', key: 'progress' as const, icon: BarChart3 },
  { href: '/about', key: 'about' as const, icon: Info },
];

export function Navbar() {
  const pathname = usePathname();
  const { state, toggleTheme, setLanguage } = useLearning();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const cycleLanguage = () => {
    const order: LanguageMode[] = ['both', 'en', 'hi'];
    const next = order[(order.indexOf(state.language) + 1) % order.length];
    setLanguage(next);
  };

  const langBadgeLabel =
    state.language === 'both' ? 'EN+हिं' : state.language === 'hi' ? 'हिंदी' : 'ENG';

  return (
    <>
      <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-xs group-hover:bg-indigo-600 transition-colors">
              <Atom className="w-5 h-5" />
            </div>
            <div className="leading-tight">
              <span className="navbar-brand-name block text-xs sm:text-base font-bold tracking-tight text-slate-900 dark:text-white">
                {pickText(UI_COPY.brandTitle, state.language)}
              </span>
              <span className="hidden sm:block text-[11px] font-medium text-blue-600 dark:text-blue-400">
                {pickText(UI_COPY.brandSubtitle, state.language)}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{pickText(UI_COPY.nav[item.key], state.language)}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 hover:border-blue-400 dark:hover:border-blue-600 transition-colors text-xs"
              aria-label="Search platform"
            >
              <Search className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="hidden md:inline">Search</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={cycleLanguage}
              title="Switch Language: Bilingual (EN+HI) / English / Hindi"
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-indigo-400 transition-colors"
            >
              <Languages className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
              <span className="navbar-language-label">{langBadgeLabel}</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:border-blue-400 transition-colors"
              aria-label="Toggle dark or light mode"
            >
              {state.theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile compact quick bar + drawer */}
        {mobileOpen && (
          <div className="xl:hidden max-h-[70vh] overflow-y-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-3 sm:px-4 py-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NAV_LINKS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300'
                      : 'text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{pickText(UI_COPY.nav[item.key], state.language)}</span>
                </Link>
              );
            })}
            <Link
              href="/chapters/physics-and-measurement"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 col-span-2 sm:col-span-4"
            >
              <ClipboardList className="w-4 h-4 shrink-0 text-blue-600" />
              <span>Browse All 20 Syllabus Chapters</span>
            </Link>
          </div>
        )}
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
