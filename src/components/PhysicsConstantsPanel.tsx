'use client';

import React, { useState } from 'react';
import { Atom, Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { PHYSICS_CONSTANTS } from '@/data/constants';
import { useLearning } from '@/context/LearningContext';
import { MathBlock } from './MathRenderer';
import { pickText } from '@/lib/i18n';

interface PhysicsConstantsPanelProps {
  defaultOpen?: boolean;
}

export function PhysicsConstantsPanel({ defaultOpen = false }: PhysicsConstantsPanelProps) {
  const { state } = useLearning();
  const lang = state.language;
  const [open, setOpen] = useState(defaultOpen);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="no-print rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
      >
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400">
            <Atom className="w-4 h-4" />
          </span>
          <div>
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              {lang === 'hi'
                ? `महत्वपूर्ण भौतिक नियतांक और उनके मान (${PHYSICS_CONSTANTS.length})`
                : `All Important NEET Physics Constants & Values (${PHYSICS_CONSTANTS.length})`}
            </span>
            <span className="block text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'hi'
                ? 'g, G, R, k_B, N_A, σ, b, ε₀, μ₀, c, h, e, m_e, m_p, m_n, R_∞ के सटीक मान'
                : 'Exact SI & shortcut values for g, G, R, k_B, N_A, σ, b, ε₀, μ₀, c, h, e, m_e, m_p, R_∞'}
            </span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 shrink-0">
          {open ? (lang === 'hi' ? 'बंद करें' : 'Hide') : (lang === 'hi' ? 'देखें' : 'Show Values')}
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {open && (
        <div className="p-4 sm:p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {PHYSICS_CONSTANTS.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 text-xs font-semibold">
                      <MathBlock latex={item.symbolLatex} displayMode={false} />
                    </span>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 font-mono">
                      {item.value}
                    </span>
                  </div>
                  <div className={`text-xs text-slate-700 dark:text-slate-200 font-medium ${lang === 'hi' ? 'font-hindi' : ''}`}>
                    {pickText(item.name, lang)}
                    {lang === 'both' && (
                      <span className="block text-[11px] text-slate-500 dark:text-slate-400 font-hindi">
                        {item.name.hi}
                      </span>
                    )}
                  </div>
                  {item.alternateValue && (
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      {item.alternateValue}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(item.id, `${item.name.en} = ${item.value}`)}
                  className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 shrink-0"
                  title="Copy constant value"
                  aria-label={`Copy ${item.name.en}`}
                >
                  {copiedId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
