import { subjectLabel, subjectNames } from "../data/courses";
import { localDateKey, shiftDateKey } from "./dates";
import { isRecord } from "./storage";
import type { Copy, Lang } from "./text";

export const STUDY_STORAGE_KEY = "gc_study_tasks_v1";
export const TOPIC_LIMIT = 120;
export const SUBJECT_LIMIT = 40;
export const MAX_MINUTES = 600;
export const OTHER_SUBJECT = "other";

export type Priority = "high" | "medium" | "low";

export type StudyTask = {
  id: string;
  /** A key of `subjectNames`, or the student's own subject name. */
  subject: string;
  topic: string;
  /** Local calendar day, YYYY-MM-DD. */
  date: string;
  priority: Priority;
  minutes: number;
  done: boolean;
};

export const priorities: { id: Priority; label: Copy }[] = [
  { id: "high", label: { en: "High", od: "ଉଚ୍ଚ" } },
  { id: "medium", label: { en: "Medium", od: "ମଧ୍ୟମ" } },
  { id: "low", label: { en: "Low", od: "ନିମ୍ନ" } },
];

export function dateFromKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

// Date rolls 31 February over to March, so a real day has to survive the round trip.
const isDateKey = (value: string) => /^\d{4}-\d{2}-\d{2}$/.test(value) && localDateKey(dateFromKey(value)) === value;

const isMinutes = (value: number) => Number.isInteger(value) && value >= 1 && value <= MAX_MINUTES;

export function isStudyTask(value: unknown): value is StudyTask {
  return (
    isRecord(value) &&
    typeof value.id === "string" &&
    typeof value.subject === "string" &&
    value.subject.trim() !== "" &&
    typeof value.topic === "string" &&
    value.topic.trim() !== "" &&
    typeof value.date === "string" &&
    isDateKey(value.date) &&
    priorities.some((item) => item.id === value.priority) &&
    typeof value.minutes === "number" &&
    isMinutes(value.minutes) &&
    typeof value.done === "boolean"
  );
}

export type TaskDraft = { subject: string; customSubject: string; topic: string; date: string; priority: Priority; minutes: string };
export type TaskField = "subject" | "customSubject" | "topic" | "date" | "minutes";
export type TaskErrorCode = "subjectRequired" | "customRequired" | "customLong" | "topicRequired" | "topicLong" | "dateRequired" | "datePast" | "dateFar" | "minutesInvalid";
export type TaskErrors = Partial<Record<TaskField, TaskErrorCode>>;

const clean = (text: string) => text.trim().replace(/\s+/g, " ");

export function validateTask(draft: TaskDraft, editing: StudyTask | undefined, today: string): TaskErrors {
  const errors: TaskErrors = {};
  const topic = clean(draft.topic);
  const custom = clean(draft.customSubject);

  if (!draft.subject) errors.subject = "subjectRequired";
  else if (draft.subject === OTHER_SUBJECT) {
    if (!custom) errors.customSubject = "customRequired";
    else if (custom.length > SUBJECT_LIMIT) errors.customSubject = "customLong";
  }

  if (!topic) errors.topic = "topicRequired";
  else if (topic.length > TOPIC_LIMIT) errors.topic = "topicLong";

  if (!isDateKey(draft.date)) errors.date = "dateRequired";
  // An older task can still be corrected without being forced onto a new day.
  else if (draft.date < today && draft.date !== editing?.date) errors.date = "datePast";
  else if (draft.date > shiftDateKey(today, 366)) errors.date = "dateFar";

  if (!/^\d+$/.test(draft.minutes.trim()) || !isMinutes(Number(draft.minutes))) errors.minutes = "minutesInvalid";
  return errors;
}

export function taskFromDraft(id: string, draft: TaskDraft, done: boolean): StudyTask {
  const custom = clean(draft.customSubject);
  // "physics" typed under Other is stored as the listed Physics, so progress is not split in two.
  const listed = Object.keys(subjectNames).find((name) => name.toLowerCase() === custom.toLowerCase());
  return {
    id,
    subject: draft.subject === OTHER_SUBJECT ? (listed ?? custom) : draft.subject,
    topic: clean(draft.topic),
    date: draft.date,
    priority: draft.priority,
    minutes: Number(draft.minutes),
    done,
  };
}

/** The seven days, Monday to Sunday, around a date. */
export function weekOf(key: string) {
  const monday = shiftDateKey(key, -((dateFromKey(key).getDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, index) => shiftDateKey(monday, index));
}

const rank: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

/** Finished tasks keep their place, so a row does not jump away while it is being ticked. */
export const byPriority = (a: StudyTask, b: StudyTask) => rank[a.priority] - rank[b.priority];

export function progressOf(tasks: StudyTask[]) {
  const finished = tasks.filter((task) => task.done);
  const sum = (list: StudyTask[]) => list.reduce((total, task) => total + task.minutes, 0);
  return {
    total: tasks.length,
    done: finished.length,
    // Rounded down, so 100% only appears when every task is finished.
    percent: tasks.length ? Math.floor((finished.length / tasks.length) * 100) : 0,
    minutes: sum(tasks),
    doneMinutes: sum(finished),
  };
}

export function progressBySubject(tasks: StudyTask[]) {
  const groups = new Map<string, StudyTask[]>();
  for (const task of tasks) {
    const key = task.subject.toLowerCase();
    groups.set(key, [...(groups.get(key) ?? []), task]);
  }
  return [...groups.values()]
    .map((list) => ({ subject: list[0].subject, label: subjectLabel(list[0].subject), ...progressOf(list) }))
    .sort((a, b) => b.minutes - a.minutes);
}

export function durationText(total: number, language: Lang) {
  const hours = Math.floor(total / 60);
  const minutes = total % 60;
  const unit = language === "od" ? { hour: "ଘଣ୍ଟା", minute: "ମିନିଟ୍" } : { hour: "h", minute: "min" };
  const parts = [hours > 0 && `${hours} ${unit.hour}`, (minutes > 0 || hours === 0) && `${minutes} ${unit.minute}`];
  return parts.filter(Boolean).join(" ");
}
