import { mathQuestions, type MathQuestion } from "../data/mathQuestions";
import type { Difficulty } from "../data/learning";
import { dayNumber, shiftDateKey } from "./dates";
import { isRecord } from "./storage";

export const DAILY_STORAGE_KEY = "gc_daily_challenge_v1";

export type DailyAttempt = { questionId: string; picked: number; correct: boolean };
export type DailyStore = { attempts: Record<string, DailyAttempt> };

export const emptyDailyStore: DailyStore = { attempts: {} };

export function isDailyStore(value: unknown): value is DailyStore {
  if (!isRecord(value) || !isRecord(value.attempts)) return false;
  return Object.values(value.attempts).every(
    (attempt) =>
      isRecord(attempt) &&
      typeof attempt.questionId === "string" &&
      typeof attempt.picked === "number" &&
      typeof attempt.correct === "boolean",
  );
}

const offsets: Record<Difficulty, number> = { easy: 0, medium: 5, hard: 9 };

export function attemptKey(date: string, difficulty: Difficulty) {
  return `${date}|${difficulty}`;
}

export function dailyQuestion(date: string, difficulty: Difficulty): MathQuestion {
  const pool = mathQuestions.filter((question) => question.difficulty === difficulty);
  const index = (((dayNumber(date) + offsets[difficulty]) % pool.length) + pool.length) % pool.length;
  return pool[index];
}

export function completedDates(store: DailyStore): Set<string> {
  return new Set(Object.keys(store.attempts).map((key) => key.split("|")[0]));
}

export function currentStreak(store: DailyStore, today: string) {
  const dates = completedDates(store);
  let cursor = dates.has(today) ? today : shiftDateKey(today, -1);
  let streak = 0;
  while (dates.has(cursor)) {
    streak += 1;
    cursor = shiftDateKey(cursor, -1);
  }
  return streak;
}

export function bestStreak(store: DailyStore) {
  const days = [...completedDates(store)].map(dayNumber).sort((a, b) => a - b);
  let best = 0;
  let run = 0;
  let prev: number | null = null;
  for (const day of days) {
    run = prev !== null && day === prev + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    prev = day;
  }
  return best;
}

export function totals(store: DailyStore) {
  const attempts = Object.values(store.attempts);
  return { attempted: attempts.length, correct: attempts.filter((attempt) => attempt.correct).length };
}
