import { Question } from '@/types/physics';
import { VERIFIED_PYQS } from './verified-pyqs';
import { PRACTICE_01_TO_10 } from './practice-01-to-10';
import { PRACTICE_11_TO_20 } from './practice-11-to-20';

export const ALL_QUESTIONS: Question[] = [
  ...VERIFIED_PYQS,
  ...PRACTICE_01_TO_10,
  ...PRACTICE_11_TO_20,
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByChapter(chapterId: string): Question[] {
  return ALL_QUESTIONS.filter((q) => q.chapterId === chapterId);
}
