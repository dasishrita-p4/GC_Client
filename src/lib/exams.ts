import { localDateKey } from "./dates";
import { isRecord } from "./storage";

export const EXAMS_STORAGE_KEY = "gc_exams_v1";
export const EXAM_NAME_LIMIT = 80;

export type Exam = {
  id: string;
  name: string;
  /** Local calendar day, YYYY-MM-DD. */
  date: string;
  /** Local start time, HH:MM. Left out when the student did not enter one. */
  time?: string;
};

export type ExamDraft = { name: string; date: string; time: string };
export type ExamField = keyof ExamDraft;
export type ExamErrorCode = "nameRequired" | "nameLong" | "dateRequired" | "datePast" | "dateFar" | "timeInvalid" | "timePast" | "duplicate";
export type ExamErrors = Partial<Record<ExamField, ExamErrorCode>>;

const MAX_YEARS_AHEAD = 10;

function isDateKey(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split("-").map(Number);
  // Date rolls 31 February over to March, so a real day has to survive the round trip.
  return localDateKey(new Date(y, m - 1, d)) === value;
}

const isTime = (value: string) => /^([01]\d|2[0-3]):[0-5]\d$/.test(value);

export function isExam(value: unknown): value is Exam {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.name === "string" &&
    value.name.trim() !== "" &&
    typeof value.date === "string" &&
    isDateKey(value.date) &&
    (value.time === undefined || (typeof value.time === "string" && isTime(value.time)))
  );
}

/** The moment the countdown runs to: the start time, or the start of the day when no time was entered. */
export function examStart(exam: Pick<Exam, "date" | "time">) {
  const [y, m, d] = exam.date.split("-").map(Number);
  const [hours, minutes] = (exam.time ?? "00:00").split(":").map(Number);
  return new Date(y, m - 1, d, hours, minutes);
}

/** "today" means exam day with no start time entered, or a start time that has already gone by. */
export type ExamStatus = "upcoming" | "today" | "past";

export function examStatus(exam: Exam, now: Date): ExamStatus {
  if (exam.date < localDateKey(now)) return "past";
  return examStart(exam).getTime() > now.getTime() ? "upcoming" : "today";
}

export function timeLeft(exam: Exam, now: Date) {
  // Rounding up keeps "1 minute" on screen until the exam actually starts.
  const total = Math.max(0, Math.ceil((examStart(exam).getTime() - now.getTime()) / 60_000));
  return { days: Math.floor(total / 1440), hours: Math.floor((total % 1440) / 60), minutes: total % 60 };
}

export function splitExams(exams: Exam[], now: Date) {
  const byStart = (a: Exam, b: Exam) => examStart(a).getTime() - examStart(b).getTime();
  return {
    active: exams.filter((exam) => examStatus(exam, now) !== "past").sort(byStart),
    past: exams.filter((exam) => examStatus(exam, now) === "past").sort((a, b) => byStart(b, a)),
  };
}

const normalName = (name: string) => name.trim().replace(/\s+/g, " ");

export function validateExam(draft: ExamDraft, exams: Exam[], editing: Exam | undefined, now: Date): ExamErrors {
  const errors: ExamErrors = {};
  const name = normalName(draft.name);
  const today = localDateKey(now);
  // A finished exam can still be renamed without being forced onto a new date.
  const sameDate = editing?.date === draft.date;
  const sameStart = sameDate && (editing?.time ?? "") === draft.time;

  if (!name) errors.name = "nameRequired";
  else if (name.length > EXAM_NAME_LIMIT) errors.name = "nameLong";

  if (!isDateKey(draft.date)) errors.date = "dateRequired";
  else if (draft.date < today && !sameDate) errors.date = "datePast";
  else if (Number(draft.date.slice(0, 4)) > now.getFullYear() + MAX_YEARS_AHEAD) errors.date = "dateFar";

  if (draft.time && !isTime(draft.time)) errors.time = "timeInvalid";
  else if (draft.time && !errors.date && draft.date === today && !sameStart && examStart(draft) <= now) errors.time = "timePast";

  if (
    Object.keys(errors).length === 0 &&
    exams.some(
      (exam) =>
        exam.id !== editing?.id &&
        normalName(exam.name).toLowerCase() === name.toLowerCase() &&
        exam.date === draft.date &&
        (exam.time ?? "") === draft.time,
    )
  ) {
    errors.name = "duplicate";
  }
  return errors;
}

export function examFromDraft(id: string, draft: ExamDraft): Exam {
  return { id, name: normalName(draft.name), date: draft.date, ...(draft.time ? { time: draft.time } : {}) };
}

export function newExamId() {
  // randomUUID is missing when the site is opened over plain http on a local network.
  return crypto.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}
