import { useEffect, useRef, useState } from "react";
import { CalendarPlus, Plus, Undo2, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Seo } from "../components/Seo";
import { pageSeo } from "../lib/seo";
import { PageHeader } from "../components/learn/PageHeader";
import { ExamCard } from "../components/exams/ExamCard";
import { ExamForm } from "../components/exams/ExamForm";
import { focusRing } from "../components/exams/focusRing";
import { useExams } from "../hooks/useExams";
import { useMinuteClock } from "../hooks/useMinuteClock";
import { splitExams, type Exam } from "../lib/exams";
import { tx, type Copy } from "../lib/text";
import { cn } from "../lib/utils";

export function ExamCountdownPage() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const now = useMinuteClock();
  const { exams, persists, save, remove } = useExams();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleted, setDeleted] = useState<Exam | null>(null);
  const [notice, setNotice] = useState<Copy | null>(null);
  const formArea = useRef<HTMLDivElement>(null);
  const undoButton = useRef<HTMLButtonElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);

  // Looked up by id, so an exam removed in another tab also leaves the form.
  const editing = exams.find((exam) => exam.id === editingId);
  const { active, past } = splitExams(exams, now);
  const [next, ...later] = active;

  const goToForm = () => {
    formArea.current?.scrollIntoView({ block: "start" });
    formArea.current?.querySelector<HTMLInputElement>('input[name="name"]')?.focus({ preventScroll: true });
  };

  // The button that was pressed is gone after these actions, so focus moves to what comes next.
  useEffect(() => {
    if (editingId) goToForm();
  }, [editingId]);

  useEffect(() => {
    if (deleted) undoButton.current?.focus();
  }, [deleted]);

  const focusEditButton = (id: string) => window.setTimeout(() => document.getElementById(`edit-${id}`)?.focus(), 0);

  const onSave = (exam: Exam) => {
    const wasEditing = Boolean(editing);
    save(exam);
    setDeleted(null);
    setEditingId(null);
    setNotice(wasEditing ? { en: `${exam.name} updated.`, od: `${exam.name} ଅପଡେଟ୍ ହେଲା।` } : { en: `${exam.name} added.`, od: `${exam.name} ଯୋଡ଼ାଗଲା।` });
    focusEditButton(exam.id);
  };

  const onDelete = (exam: Exam) => {
    remove(exam.id);
    if (editingId === exam.id) setEditingId(null);
    setNotice({ en: `${exam.name} deleted.`, od: `${exam.name} ବିଲୋପ ହେଲା।` });
    setDeleted(exam);
  };

  const undo = () => {
    if (!deleted) return;
    save(deleted);
    setDeleted(null);
    setNotice({ en: `${deleted.name} restored.`, od: `${deleted.name} ଫେରାଇ ଅଣାଗଲା।` });
    focusEditButton(deleted.id);
  };

  const cancelEdit = () => {
    if (editingId) focusEditButton(editingId);
    setEditingId(null);
  };

  const onEdit = (exam: Exam) => {
    setNotice(null);
    setEditingId(exam.id);
  };

  const cardProps = { now, onEdit, onDelete };

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <Seo page={pageSeo.examCountdown} />
      <div className="shell">
        <PageHeader
          eyebrow={t({ en: "Exam planning", od: "ପରୀକ୍ଷା ଯୋଜନା" })}
          title={t({ en: "Exam Countdown", od: "ପରୀକ୍ଷା କାଉଣ୍ଟଡାଉନ୍" })}
          intro={t({
            en: "Add your exams and see exactly how much time you have left for each one.",
            od: "ଆପଣଙ୍କ ପରୀକ୍ଷା ଯୋଡ଼ନ୍ତୁ ଓ ପ୍ରତ୍ୟେକ ପାଇଁ କେତେ ସମୟ ବାକି ଅଛି ଦେଖନ୍ତୁ।",
          })}
        />

        <div className="mt-8 grid lg:grid-cols-12 gap-6 items-start">
          <section aria-labelledby="exam-list" className="lg:col-span-8 min-w-0">
            <div className="flex items-center justify-between gap-3">
              <h2 id="exam-list" ref={listHeading} tabIndex={-1} className="text-2xl font-extrabold text-navy-900 focus:outline-hidden">
                {t({ en: "Upcoming exams", od: "ଆଗାମୀ ପରୀକ୍ଷା" })}
                {active.length > 0 && ` (${active.length})`}
              </h2>
              {exams.length > 0 && !editing && (
                <button
                  type="button"
                  onClick={goToForm}
                  className={cn("lg:hidden shrink-0 inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 cursor-pointer", focusRing)}
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  {t({ en: "Add exam", od: "ପରୀକ୍ଷା ଯୋଡ଼ନ୍ତୁ" })}
                </button>
              )}
            </div>
            <p className="sr-only" role="status">
              {notice && t(notice)}
            </p>

            {deleted && (
              <div className="mt-4 card p-3 pl-5 flex items-center justify-between gap-3">
                <p className="min-w-0 text-sm text-navy-800 break-words">
                  {t({ en: `${deleted.name} deleted.`, od: `${deleted.name} ବିଲୋପ ହେଲା।` })}
                </p>
                <div className="flex shrink-0 gap-1">
                  <button ref={undoButton} type="button" onClick={undo} className={cn("inline-flex items-center gap-2 h-11 px-4 rounded-full btn-navy text-sm font-semibold cursor-pointer", focusRing)}>
                    <Undo2 className="w-4 h-4" aria-hidden="true" />
                    {t({ en: "Undo", od: "ଫେରାନ୍ତୁ" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setDeleted(null);
                      listHeading.current?.focus();
                    }}
                    aria-label={t({ en: "Dismiss", od: "ବନ୍ଦ କରନ୍ତୁ" })}
                    className={cn("w-11 h-11 rounded-full inline-flex items-center justify-center text-navy-700 hover:bg-navy-50 cursor-pointer", focusRing)}
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {next ? (
              <ul className="mt-4 grid sm:grid-cols-2 gap-4">
                <li className="sm:col-span-2 min-w-0">
                  <ExamCard exam={next} featured {...cardProps} />
                </li>
                {later.map((exam) => (
                  <li key={exam.id} className="min-w-0">
                    <ExamCard exam={exam} {...cardProps} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-4 card p-8 text-center">
                <CalendarPlus className="w-9 h-9 mx-auto text-navy-600" aria-hidden="true" />
                <p className="mt-3 text-lg font-bold text-navy-900">{t({ en: "No upcoming exams", od: "କୌଣସି ଆଗାମୀ ପରୀକ୍ଷା ନାହିଁ" })}</p>
                <p className="mt-1 text-navy-600">
                  {t({ en: "Add an exam name and date to start the countdown.", od: "ଗଣନା ଆରମ୍ଭ କରିବାକୁ ପରୀକ୍ଷାର ନାମ ଓ ତାରିଖ ଯୋଡ଼ନ୍ତୁ।" })}
                </p>
              </div>
            )}

            {past.length > 0 && (
              <>
                <h2 className="mt-10 text-xl font-bold text-navy-900">{t({ en: "Past exams", od: "ପୂର୍ବ ପରୀକ୍ଷା" })}</h2>
                <ul className="mt-4 grid sm:grid-cols-2 gap-4">
                  {past.map((exam) => (
                    <li key={exam.id} className="min-w-0">
                      <ExamCard exam={exam} {...cardProps} />
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <div ref={formArea} className="lg:col-span-4 lg:sticky lg:top-24">
            <ExamForm key={editing?.id ?? "new"} exams={exams} editing={editing} onSave={onSave} onCancel={cancelEdit} />
            <p className="mt-3 px-1 text-xs text-navy-600 leading-relaxed">
              {persists
                ? t({
                    en: "Your exams are saved in this browser only. Clearing browser data removes them.",
                    od: "ଆପଣଙ୍କ ପରୀକ୍ଷା କେବଳ ଏହି ବ୍ରାଉଜରରେ ସଞ୍ଚିତ। ବ୍ରାଉଜର ଡାଟା ସଫା କଲେ ଏଗୁଡ଼ିକ ହଟିଯିବ।",
                  })
                : t({
                    en: "This browser is blocking storage, so your exams will be lost when you close or reload this page.",
                    od: "ଏହି ବ୍ରାଉଜର ସଞ୍ଚୟ ଅଟକାଉଛି, ତେଣୁ ପୃଷ୍ଠା ବନ୍ଦ କିମ୍ବା ରିଲୋଡ୍ କଲେ ଆପଣଙ୍କ ପରୀକ୍ଷା ହଜିଯିବ।",
                  })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
