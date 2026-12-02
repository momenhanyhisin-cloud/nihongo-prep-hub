import type { Level } from '@/data/types';

const NS = 'nihongo-prep-hub:';

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(NS + key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(NS + key, JSON.stringify(value));
  } catch {
    /* 存储不可用时静默降级 */
  }
}

export interface IWrongItem {
  id: string;
  addedAt: number;
  missCount: number;
}

export interface IStats {
  answered: number;
  correct: number;
  byLevel: Record<string, { answered: number; correct: number }>;
}

export function getWrongBook(): IWrongItem[] {
  return read<IWrongItem[]>('wrong-book', []);
}

export function addWrong(id: string): void {
  const book = getWrongBook();
  const found = book.find((w) => w.id === id);
  if (found) {
    found.missCount += 1;
    found.addedAt = Date.now();
  } else {
    book.push({ id, addedAt: Date.now(), missCount: 1 });
  }
  write('wrong-book', book);
}

export function removeWrong(id: string): void {
  write('wrong-book', getWrongBook().filter((w) => w.id !== id));
}

export function getStats(): IStats {
  return read<IStats>('stats', { answered: 0, correct: 0, byLevel: {} });
}

export function recordAnswer(level: Level, correct: boolean): void {
  const s = getStats();
  s.answered += 1;
  if (correct) s.correct += 1;
  const lv = s.byLevel[level] || { answered: 0, correct: 0 };
  lv.answered += 1;
  if (correct) lv.correct += 1;
  s.byLevel[level] = lv;
  write('stats', s);
}