import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Plus, Save } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { localDateKey } from "../../lib/dates";
import {
  EXAM_NAME_LIMIT,
  examFromDraft,
  newExamId,
  validateExam,
  type Exam,
  type ExamDraft,
  type ExamErrorCode,
  type ExamErrors,
  type ExamField,
} from "../../lib/exams";
import { tx, type Copy } from "../../lib/text";
import { focusRing } from "./focusRing";
import { cn } from "../../lib/utils";

const errorText: Record<ExamErrorCode, Copy> = {
  nameRequired: { en: "Enter the exam name.", od: "ପରୀକ୍ଷାର ନାମ ଲେଖନ୍ତୁ।" },
  nameLong: { en: `Keep the name under ${EXAM_NAME_LIMIT} characters.`, od: `ନାମ ${EXAM_NAME_LIMIT} ଅକ୍ଷରରୁ କମ୍ ରଖନ୍ତୁ।` },
  dateRequired: { en: "Choose the exam date.", od: "ପରୀକ୍ଷାର ତାରିଖ ବାଛନ୍ତୁ।" },
  datePast: { en: "This date has passed. Choose today or a later date.", od: "ଏହି ତାରିଖ ଚାଲିଯାଇଛି। ଆଜି କିମ୍ବା ପରର ତାରିଖ ବାଛନ୍ତୁ।" },
  dateFar: { en: "Check the year. It is more than 10 years away.", od: "ବର୍ଷ ଯାଞ୍ଚ କରନ୍ତୁ। ଏହା 10 ବର୍ଷରୁ ଅଧିକ ଦୂରରେ ଅଛି।" },
  timeInvalid: { en: "Enter a valid time, or leave it empty.", od: "ଠିକ୍ ସମୟ ଲେଖନ୍ତୁ, କିମ୍ବା ଖାଲି ରଖନ୍ତୁ।" },
  timePast: { en: "This time has already passed today.", od: "ଆଜି ଏହି ସମୟ ଚାଲିଯାଇଛି।" },
  duplicate: { en: "You have already added this exam.", od: "ଆପଣ ଏହି ପରୀକ୍ଷା ପୂର୍ବରୁ ଯୋଡ଼ିଛନ୍ତି।" },
};

// Names only. Dates change every year, so the student always enters the official one.
const suggestions = ["CHSE +2 Science", "JEE Main", "JEE Advanced", "NEET UG"];
const fieldOrder: ExamField[] = ["name", "date", "time"];
const emptyDraft: ExamDraft = { name: "", date: "", time: "" };

function Row({ id, label, required, hint, error, children }: { id: string; label: string; required?: boolean; hint?: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-navy-800">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <div className="mt-1">{children}</div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-xs text-navy-600">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-rose-700">
          {error}
        </p>
      )}
    </div>
  );
}

/** Give this a new `key` when `editing` changes, so the fields start from that exam. */
export function ExamForm({
  exams,
  editing,
  onSave,
  onCancel,
}: {
  exams: Exam[];
  editing?: Exam;
  onSave: (exam: Exam) => void;
  onCancel: () => void;
}) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const uid = useId();
  const form = useRef<HTMLFormElement>(null);
  const [draft, setDraft] = useState<ExamDraft>(() => (editing ? { name: editing.name, date: editing.date, time: editing.time ?? "" } : emptyDraft));
  const [errors, setErrors] = useState<ExamErrors>({});
  const [attempted, setAttempted] = useState(false);

  const update = (name: ExamField, value: string) => {
    const next = { ...draft, [name]: value };
    setDraft(next);
    if (attempted) setErrors(validateExam(next, exams, editing, new Date()));
  };

  const focusField = (name: ExamField) => (form.current?.elements.namedItem(name) as HTMLElement | null)?.focus();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateExam(draft, exams, editing, new Date());
    // A half-typed date or time reaches React as "", so the browser has to be asked about it.
    const timeInput = form.current?.elements.namedItem("time") as HTMLInputElement | null;
    if (timeInput?.validity.badInput) found.time = "timeInvalid";
    setAttempted(true);
    setErrors(found);
    const firstInvalid = fieldOrder.find((name) => found[name]);
    if (firstInvalid) {
      focusField(firstInvalid);
      return;
    }
    onSave(examFromDraft(editing?.id ?? newExamId(), draft));
    setDraft(emptyDraft);
    setErrors({});
    setAttempted(false);
  };

  const inputProps = (name: ExamField, hint?: boolean) => {
    const id = `${uid}-${name}`;
    const described = [hint && `${id}-hint`, errors[name] && `${id}-error`].filter(Boolean).join(" ");
    return {
      id,
      name,
      value: draft[name],
      onChange: (event: { target: { value: string } }) => update(name, event.target.value),
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": described || undefined,
      className: "field",
    };
  };
  const errorFor = (name: ExamField) => {
    const code = errors[name];
    return code && t(errorText[code]);
  };

  return (
    <form ref={form} onSubmit={submit} noValidate aria-labelledby={`${uid}-title`} className="card p-5 sm:p-6">
      <h2 id={`${uid}-title`} className="text-xl font-bold text-navy-950">
        {editing ? t({ en: "Edit exam", od: "ପରୀକ୍ଷା ସମ୍ପାଦନା କରନ୍ତୁ" }) : t({ en: "Add an exam", od: "ପରୀକ୍ଷା ଯୋଡ଼ନ୍ତୁ" })}
      </h2>
      <div className="mt-4 space-y-4">
        <div>
          <Row id={`${uid}-name`} label={t({ en: "Exam name", od: "ପରୀକ୍ଷାର ନାମ" })} required error={errorFor("name")}>
            <input type="text" autoComplete="off" aria-required="true" {...inputProps("name")} />
          </Row>
          <div role="group" aria-label={t({ en: "Use a common exam name", od: "ସାଧାରଣ ପରୀକ୍ଷା ନାମ ବ୍ୟବହାର କରନ୍ତୁ" })} className="mt-2 flex flex-wrap gap-1.5">
            {suggestions.map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => {
                  update("name", name);
                  focusField("date");
                }}
                className={cn("h-8 px-3 rounded-full bg-navy-50 border border-slate-200 text-xs font-semibold text-navy-800 hover:border-navy-400 cursor-pointer", focusRing)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
        <Row
          id={`${uid}-date`}
          label={t({ en: "Exam date", od: "ପରୀକ୍ଷା ତାରିଖ" })}
          required
          hint={t({ en: "Use the date from your official timetable or admit card.", od: "ସରକାରୀ ସମୟସାରଣୀ କିମ୍ବା ଆଡମିଟ୍ କାର୍ଡରେ ଥିବା ତାରିଖ ଦିଅନ୍ତୁ।" })}
          error={errorFor("date")}
        >
          <input type="date" min={localDateKey()} max="9999-12-31" aria-required="true" {...inputProps("date", true)} />
        </Row>
        <Row
          id={`${uid}-time`}
          label={t({ en: "Start time (optional)", od: "ଆରମ୍ଭ ସମୟ (ଇଚ୍ଛାଧୀନ)" })}
          hint={t({ en: "Without a time, we count down to the start of the exam day.", od: "ସମୟ ନ ଦେଲେ, ପରୀକ୍ଷା ଦିନ ଆରମ୍ଭ ପର୍ଯ୍ୟନ୍ତ ଗଣାଯିବ।" })}
          error={errorFor("time")}
        >
          <input type="time" {...inputProps("time", true)} />
        </Row>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" className={cn("flex-1 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-gold-500 text-navy-950 font-semibold hover:bg-gold-400 cursor-pointer", focusRing)}>
          {editing ? <Save className="w-4 h-4" aria-hidden="true" /> : <Plus className="w-5 h-5" aria-hidden="true" />}
          {editing ? t({ en: "Save changes", od: "ପରିବର୍ତ୍ତନ ସଞ୍ଚୟ କରନ୍ତୁ" }) : t({ en: "Add exam", od: "ପରୀକ୍ଷା ଯୋଡ଼ନ୍ତୁ" })}
        </button>
        {editing && (
          <button type="button" onClick={onCancel} className={cn("inline-flex items-center justify-center h-12 px-5 rounded-full border border-slate-300 bg-white font-semibold text-navy-900 hover:border-navy-400 cursor-pointer", focusRing)}>
            {t({ en: "Cancel", od: "ବାତିଲ୍ କରନ୍ତୁ" })}
          </button>
        )}
      </div>
    </form>
  );
}
