import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Plus, Save } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { subjectNames } from "../../data/courses";
import { newExamId as newId } from "../../lib/exams";
import {
  MAX_MINUTES,
  OTHER_SUBJECT,
  SUBJECT_LIMIT,
  TOPIC_LIMIT,
  durationText,
  priorities,
  taskFromDraft,
  validateTask,
  type StudyTask,
  type TaskDraft,
  type TaskErrorCode,
  type TaskErrors,
  type TaskField,
} from "../../lib/studyPlanner";
import { tx, type Copy } from "../../lib/text";
import { cn } from "../../lib/utils";
import { focusRing } from "../exams/focusRing";
import { Segmented } from "../learn/Segmented";

const errorText: Record<TaskErrorCode, Copy> = {
  subjectRequired: { en: "Choose a subject.", od: "ବିଷୟ ବାଛନ୍ତୁ।" },
  customRequired: { en: "Enter the subject name.", od: "ବିଷୟର ନାମ ଲେଖନ୍ତୁ।" },
  customLong: { en: `Keep the subject under ${SUBJECT_LIMIT} characters.`, od: `ବିଷୟର ନାମ ${SUBJECT_LIMIT} ଅକ୍ଷରରୁ କମ୍ ରଖନ୍ତୁ।` },
  topicRequired: { en: "Enter the topic you will study.", od: "ଆପଣ ପଢ଼ିବାକୁ ଥିବା ଅଧ୍ୟାୟ ଲେଖନ୍ତୁ।" },
  topicLong: { en: `Keep the topic under ${TOPIC_LIMIT} characters.`, od: `ଅଧ୍ୟାୟର ନାମ ${TOPIC_LIMIT} ଅକ୍ଷରରୁ କମ୍ ରଖନ୍ତୁ।` },
  dateRequired: { en: "Choose a date.", od: "ତାରିଖ ବାଛନ୍ତୁ।" },
  datePast: { en: "This date has passed. Choose today or a later date.", od: "ଏହି ତାରିଖ ଚାଲିଯାଇଛି। ଆଜି କିମ୍ବା ପରର ତାରିଖ ବାଛନ୍ତୁ।" },
  dateFar: { en: "Choose a date within the next year.", od: "ଆଗାମୀ ଏକ ବର୍ଷ ମଧ୍ୟରେ ତାରିଖ ବାଛନ୍ତୁ।" },
  minutesInvalid: { en: `Enter whole minutes from 1 to ${MAX_MINUTES}.`, od: `1 ରୁ ${MAX_MINUTES} ମଧ୍ୟରେ ପୂର୍ଣ୍ଣ ମିନିଟ୍ ଲେଖନ୍ତୁ।` },
};

const fieldOrder: TaskField[] = ["subject", "customSubject", "topic", "date", "minutes"];
const durations = [30, 45, 60, 90, 120];

function Row({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy-800">
        {label}
        <span aria-hidden="true"> *</span>
      </label>
      <div className="mt-1">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

function draftFrom(task: StudyTask): TaskDraft {
  const listed = Object.hasOwn(subjectNames, task.subject);
  return {
    subject: listed ? task.subject : OTHER_SUBJECT,
    customSubject: listed ? "" : task.subject,
    topic: task.topic,
    date: task.date,
    priority: task.priority,
    minutes: String(task.minutes),
  };
}

/** Give this a new `key` when `editing` changes, so the fields start from that task. */
export function TaskForm({
  editing,
  today,
  defaultDate,
  onSave,
  onCancel,
}: {
  editing?: StudyTask;
  today: string;
  /** Used until the student picks a date, so a new task lands on the day being viewed. */
  defaultDate: string;
  onSave: (task: StudyTask) => void;
  onCancel: () => void;
}) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Omit<TaskDraft, "date"> & { date: string | null }>(() =>
    editing ? draftFrom(editing) : { subject: "", customSubject: "", topic: "", date: null, priority: "medium", minutes: "30" },
  );
  const [errors, setErrors] = useState<TaskErrors>({});
  const [attempted, setAttempted] = useState(false);
  const [added, setAdded] = useState<string | null>(null);

  const resolve = (from: typeof values): TaskDraft => ({ ...from, date: from.date ?? defaultDate });
  const draft = resolve(values);

  const update = (change: Partial<TaskDraft>) => {
    const next = { ...values, ...change };
    setValues(next);
    setAdded(null);
    if (attempted) setErrors(validateTask(resolve(next), editing, today));
  };

  const focusField = (name: TaskField) => (form.current?.elements.namedItem(name) as HTMLElement | null)?.focus();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateTask(draft, editing, today);
    setAttempted(true);
    setErrors(found);
    const firstInvalid = fieldOrder.find((name) => found[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }
    const task = taskFromDraft(editing?.id ?? newId(), draft, editing?.done ?? false);
    onSave(task);
    if (editing) return;
    // Subject, priority and duration stay, because several topics are usually added in one go.
    setValues({ ...values, topic: "", date: null });
    setErrors({});
    setAttempted(false);
    setAdded(task.topic);
    focusField("topic");
  };

  const fieldProps = (name: TaskField) => ({
    id: `${uid}-${name}`,
    name,
    value: draft[name],
    onChange: (event: { target: { value: string } }) => update({ [name]: event.target.value }),
    "aria-required": true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-error` : undefined,
    className: "field",
  });
  const rowProps = (name: TaskField) => {
    const code = errors[name];
    return { id: `${uid}-${name}`, error: code && t(errorText[code]) };
  };

  return (
    <form ref={form} onSubmit={submit} noValidate aria-labelledby={`${uid}-title`} className="card p-5 sm:p-6">
      <h2 id={`${uid}-title`} className="text-xl font-bold text-navy-950">
        {editing ? t({ en: "Edit task", od: "କାର୍ଯ୍ୟ ସମ୍ପାଦନା କରନ୍ତୁ" }) : t({ en: "Add a study task", od: "ଅଧ୍ୟୟନ କାର୍ଯ୍ୟ ଯୋଡ଼ନ୍ତୁ" })}
      </h2>
      <div className="mt-4 space-y-4">
        <Row {...rowProps("subject")} label={t({ en: "Subject", od: "ବିଷୟ" })}>
          <select {...fieldProps("subject")}>
            <option value="">{t({ en: "Choose a subject", od: "ବିଷୟ ବାଛନ୍ତୁ" })}</option>
            {Object.entries(subjectNames).map(([name, label]) => (
              <option key={name} value={name}>
                {t(label)}
              </option>
            ))}
            <option value={OTHER_SUBJECT}>{t({ en: "Other", od: "ଅନ୍ୟ" })}</option>
          </select>
        </Row>
        {draft.subject === OTHER_SUBJECT && (
          <Row {...rowProps("customSubject")} label={t({ en: "Subject name", od: "ବିଷୟର ନାମ" })}>
            <input type="text" autoComplete="off" {...fieldProps("customSubject")} />
          </Row>
        )}
        <Row {...rowProps("topic")} label={t({ en: "Topic", od: "ଅଧ୍ୟାୟ" })}>
          <input type="text" autoComplete="off" placeholder={t({ en: "For example: Quadratic equations", od: "ଯେପରି: ଦ୍ୱିଘାତ ସମୀକରଣ" })} {...fieldProps("topic")} />
        </Row>
        <Row {...rowProps("date")} label={t({ en: "Date", od: "ତାରିଖ" })}>
          <input type="date" min={today} max="9999-12-31" {...fieldProps("date")} />
        </Row>
        <div>
          <p className="mb-1 text-sm font-medium text-navy-800">{t({ en: "Priority", od: "ଗୁରୁତ୍ୱ" })}</p>
          <Segmented
            label={t({ en: "Priority", od: "ଗୁରୁତ୍ୱ" })}
            value={draft.priority}
            onChange={(priority) => update({ priority })}
            options={priorities.map((item) => ({ id: item.id, label: t(item.label) }))}
          />
        </div>
        <div>
          <Row {...rowProps("minutes")} label={t({ en: "Study duration (minutes)", od: "ଅଧ୍ୟୟନ ସମୟ (ମିନିଟ୍)" })}>
            <input type="text" inputMode="numeric" autoComplete="off" {...fieldProps("minutes")} />
          </Row>
          <div role="group" aria-label={t({ en: "Common durations", od: "ସାଧାରଣ ସମୟ" })} className="mt-2 flex flex-wrap gap-1.5">
            {durations.map((minutes) => (
              <button
                key={minutes}
                type="button"
                onClick={() => update({ minutes: String(minutes) })}
                className={cn("h-8 px-3 rounded-full bg-navy-50 border border-slate-200 text-xs font-semibold text-navy-800 hover:border-navy-400 cursor-pointer", focusRing)}
              >
                {durationText(minutes, language)}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className={cn("flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-gold-500 text-navy-950 font-semibold hover:bg-gold-400 cursor-pointer", focusRing)}>
          {editing ? <Save className="w-4 h-4" aria-hidden="true" /> : <Plus className="w-5 h-5" aria-hidden="true" />}
          {editing ? t({ en: "Save changes", od: "ପରିବର୍ତ୍ତନ ସଞ୍ଚୟ କରନ୍ତୁ" }) : t({ en: "Add task", od: "କାର୍ଯ୍ୟ ଯୋଡ଼ନ୍ତୁ" })}
        </button>
        {editing && (
          <button type="button" onClick={onCancel} className={cn("inline-flex items-center justify-center h-12 px-5 rounded-full border border-slate-300 bg-white font-semibold text-navy-900 hover:border-navy-400 cursor-pointer", focusRing)}>
            {t({ en: "Cancel", od: "ବାତିଲ୍ କରନ୍ତୁ" })}
          </button>
        )}
      </div>
      <p role="status" className={cn("text-sm font-medium text-emerald-700 break-words", added && "mt-3")}>
        {added && t({ en: `Added: ${added}`, od: `ଯୋଡ଼ାଗଲା: ${added}` })}
      </p>
    </form>
  );
}
