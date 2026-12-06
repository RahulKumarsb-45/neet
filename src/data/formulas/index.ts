import { Formula } from '@/types/physics';
import { FORMULAS_01_TO_05 } from './unit-01-to-05';
import { FORMULAS_06_TO_10 } from './unit-06-to-10';
import { FORMULAS_11_TO_15 } from './unit-11-to-15';
import { FORMULAS_16_TO_20 } from './unit-16-to-20';
import { PDF_BANK_M1_TO_M3 } from './pdf-bank-m1-to-m3';

export const ALL_FORMULAS: Formula[] = [
  ...FORMULAS_01_TO_05,
  ...FORMULAS_06_TO_10,
  ...FORMULAS_11_TO_15,
  ...FORMULAS_16_TO_20,
  ...PDF_BANK_M1_TO_M3,
];

export const FORMULA_MAP: Record<string, Formula> = Object.fromEntries(
  ALL_FORMULAS.map((f) => [f.id, f])
);

export function getFormulasByChapter(chapterId: string): Formula[] {
  return ALL_FORMULAS.filter((f) => f.chapterId === chapterId);
}

/**
 * Shared search predicate matching formula name, topic, subtopic, plain text,
 * LaTeX expression, bilingual explanations, and source module/chapter metadata.
 */
export function formulaMatchesQuery(f: Formula, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  return (
    f.name.en.toLowerCase().includes(q) ||
    f.name.hi.toLowerCase().includes(q) ||
    f.topic.en.toLowerCase().includes(q) ||
    f.topic.hi.toLowerCase().includes(q) ||
    (f.subtopic?.en.toLowerCase().includes(q) ?? false) ||
    (f.subtopic?.hi.toLowerCase().includes(q) ?? false) ||
    f.plainText.toLowerCase().includes(q) ||
    f.latex.toLowerCase().includes(q) ||
    f.explanation.en.toLowerCase().includes(q) ||
    f.explanation.hi.toLowerCase().includes(q) ||
    (f.sourceChapter?.toLowerCase().includes(q) ?? false) ||
    (f.sourceModule?.toLowerCase().includes(q) ?? false)
  );
}
