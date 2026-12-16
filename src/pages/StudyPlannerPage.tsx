import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ListTodo, Plus, Undo2, X } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Seo } from "../components/Seo";
import { pageSeo } from "../lib/seo";
import { PageHeader } from "../components/learn/PageHeader";
import { Segmented } from "../components/learn/Segmented";
import { focusRing } from "../components/exams/focusRing";
import { ProgressPanel } from "../components/planner/ProgressPanel";
import { SubjectProgress } from "../components/planner/SubjectProgress";
import { TaskForm } from "../components/planner/TaskForm";
import { TaskItem } from "../components/planner/TaskItem";
import { WeekChart } from "../components/planner/WeekChart";
import { useMinuteClock } from "../hooks/useMinuteClock";
import { useStudyTasks } from "../hooks/useStudyTasks";
import { localDateKey, longDate, shiftDateKey, shortWeekday } from "../lib/dates";
import { byPriority, dateFromKey, progressOf, weekOf, type StudyTask } from "../lib/studyPlanner";
import { tx, type Copy } from "../lib/text";
import { cn } from "../lib/utils";

type View = "day" | "week";

export function StudyPlannerPage() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const today = localDateKey(useMinuteClock());
  const { tasks, persists, save, remove } = useStudyTasks();
  // Empty means "today", so a page left open overnight moves to the new day by itself.
  const [picked, setPicked] = useState<string | null>(null);
  const [view, setView] = useState<View>("day");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleted, setDeleted] = useState<{ task: StudyTask; index: number } | null>(null);
  const [notice, setNotice] = useState<Copy | null>(null);
  const formArea = useRef<HTMLDivElement>(null);
  const undoButton = useRef<HTMLButtonElement>(null);
  const listHeading = useRef<HTMLHeadingElement>(null);

  const selected = picked ?? today;
  const week = weekOf(selected);
  const dayText = (date: string) => `${shortWeekday(dateFromKey(date), language)}, ${longDate(dateFromKey(date), language)}`;
  const inWeek = tasks.filter((task) => week.includes(task.date));
  const onDay = tasks.filter((task) => task.date === selected).sort(byPriority);
  const visibleDates = view === "day" ? [selected] : week;
  const overdue = tasks.filter((task) => !task.done && task.date < today).sort((a, b) => a.date.localeCompare(b.date) || byPriority(a, b));
  // Shown with today's work, but never twice on the same screen.
  const overdueElsewhere = visibleDates.includes(today) ? overdue.filter((task) => !visibleDates.includes(task.date)) : [];
  // Looked up by id, so a task removed in another tab also leaves the form.
  const editing = tasks.find((task) => task.id === editingId);
  const thisWeek = week.includes(today);

  const select = (date: string) => setPicked(date === today ? null : date);

  const goToForm = () => {
    formArea.current?.scrollIntoView({ block: "start" });
    formArea.current?.querySelector<HTMLInputElement>(editingId ? 'input[name="topic"]' : 'select[name="subject"]')?.focus({ preventScroll: true });
  };
  const openForm = useRef(goToForm);
  useEffect(() => {
    openForm.current = goToForm;
  });

  // The button that was pressed is gone after these actions, so focus moves to what comes next.
  useEffect(() => {
    if (editingId) openForm.current();
  }, [editingId]);
  useEffect(() => {
    if (deleted) undoButton.current?.focus();
  }, [deleted]);

  const focusLater = (id: string) => window.setTimeout(() => (document.getElementById(id) ?? listHeading.current)?.focus(), 0);

  const onSave = (task: StudyTask) => {
    save(task);
    setDeleted(null);
    select(task.date);
    if (editing) {
      setEditingId(null);
      setNotice({ en: `${task.topic} updated.`, od: `${task.topic} ଅପଡେଟ୍ ହେଲା।` });
      focusLater(`edit-${task.id}`);
    } else {
      setNotice(null);
    }
  };

  const onToggle = (task: StudyTask) => {
    save({ ...task, done: !task.done });
    setNotice(task.done ? { en: `${task.topic} marked as not done.`, od: `${task.topic} ବାକି ଥିବା ଭାବେ ଚିହ୍ନିତ।` } : { en: `${task.topic} completed.`, od: `${task.topic} ସମାପ୍ତ।` });
    // A finished overdue task leaves that list, taking the focused checkbox with it.
    if (overdueElsewhere.some((item) => item.id === task.id)) focusLater("plan-heading");
  };

  const onDelete = (task: StudyTask) => {
    setDeleted({ task, index: tasks.findIndex((item) => item.id === task.id) });
    remove(task.id);
    if (editingId === task.id) setEditingId(null);
    setNotice({ en: `${task.topic} deleted.`, od: `${task.topic} ବିଲୋପ ହେଲା।` });
  };

  const undo = () => {
    if (!deleted) return;
    save(deleted.task, deleted.index);
    setDeleted(null);
    setNotice({ en: `${deleted.task.topic} restored.`, od: `${deleted.task.topic} ଫେରାଇ ଅଣାଗଲା।` });
    focusLater(`edit-${deleted.task.id}`);
  };

  const onMoveToToday = (task: StudyTask) => {
    save({ ...task, date: today });
    setNotice({ en: `${task.topic} moved to today.`, od: `${task.topic} ଆଜିକୁ ଅଣାଗଲା।` });
    focusLater(`done-${task.id}`);
  };

  const onEdit = (task: StudyTask) => {
    setNotice(null);
    setEditingId(task.id);
  };

  const cancelEdit = () => {
    if (editingId) focusLater(`edit-${editingId}`);
    setEditingId(null);
  };

  const itemProps = { onToggle, onEdit, onDelete };
  const dayTitle = selected === today ? t({ en: "Today", od: "ଆଜି" }) : dayText(selected);
  const weekTitle = thisWeek ? t({ en: "This week", od: "ଏହି ସପ୍ତାହ" }) : t({ en: "Selected week", od: "ବାଛିଥିବା ସପ୍ତାହ" });
  const weekRange = `${longDate(dateFromKey(week[0]), language)} – ${longDate(dateFromKey(week[6]), language)}`;
  const navButton = cn("w-11 h-11 rounded-full border border-slate-300 bg-white inline-flex items-center justify-center text-navy-900 hover:border-navy-400 cursor-pointer", focusRing);

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <Seo page={pageSeo.studyPlanner} />
      <div className="shell">
        <PageHeader
          eyebrow={t({ en: "Study planning", od: "ପଢ଼ା ଯୋଜନା" })}
          title={t({ en: "Study Planner", od: "ଅଧ୍ୟୟନ ଯୋଜନା" })}
          intro={t({
            en: "Plan what to study each day, tick it off, and watch your week fill up.",
            od: "ପ୍ରତିଦିନ କ'ଣ ପଢ଼ିବେ ଯୋଜନା କରନ୍ତୁ, ସାରିଲେ ଚିହ୍ନ ଦିଅନ୍ତୁ ଓ ସପ୍ତାହର ପ୍ରଗତି ଦେଖନ୍ତୁ।",
          })}
        />

        <div className="mt-8">
          <ProgressPanel dayTitle={dayTitle} weekTitle={weekTitle} day={progressOf(onDay)} week={progressOf(inWeek)} overdue={overdue.length} />
        </div>

        <div className="mt-6 grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 min-w-0">
            <section aria-labelledby="week-heading" className="card p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <h2 id="week-heading" className="text-xl font-bold text-navy-950">
                    {weekTitle}
                  </h2>
                  <p className="text-sm text-navy-600">{weekRange}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => select(shiftDateKey(selected, -7))} className={navButton} aria-label={t({ en: "Previous week", od: "ପୂର୍ବ ସପ୍ତାହ" })}>
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPicked(null)}
                    className={cn("h-11 px-4 rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900 hover:border-navy-400 cursor-pointer", focusRing)}
                  >
                    {t({ en: "Today", od: "ଆଜି" })}
                  </button>
                  <button type="button" onClick={() => select(shiftDateKey(selected, 7))} className={navButton} aria-label={t({ en: "Next week", od: "ପରବର୍ତ୍ତୀ ସପ୍ତାହ" })}>
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
              <div className="mt-4">
                <WeekChart
                  week={week}
                  tasks={inWeek}
                  selected={view === "day" ? selected : null}
                  today={today}
                  onSelect={(date) => {
                    select(date);
                    setView("day");
                  }}
                />
              </div>
            </section>

            <section aria-labelledby="plan-heading" className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="plan-heading" ref={listHeading} tabIndex={-1} className="text-2xl font-extrabold text-navy-900 focus:outline-hidden">
                  {view === "day" ? dayTitle : t({ en: "Tasks for the week", od: "ସପ୍ତାହର କାର୍ଯ୍ୟ" })}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <Segmented<View>
                    label={t({ en: "View", od: "ଦୃଶ୍ୟ" })}
                    value={view}
                    onChange={setView}
                    options={[
                      { id: "day", label: t({ en: "Day", od: "ଦିନ" }) },
                      { id: "week", label: t({ en: "Week", od: "ସପ୍ତାହ" }) },
                    ]}
                  />
                  {!editing && (
                    <button
                      type="button"
                      onClick={goToForm}
                      className={cn("lg:hidden inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 cursor-pointer", focusRing)}
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      {t({ en: "Add task", od: "କାର୍ଯ୍ୟ ଯୋଡ଼ନ୍ତୁ" })}
                    </button>
                  )}
                </div>
              </div>
              <p className="sr-only" role="status">
                {notice && t(notice)}
              </p>

              {deleted && (
                <div className="mt-4 card p-3 pl-5 flex items-center justify-between gap-3">
                  <p className="min-w-0 text-sm text-navy-800 break-words">{t({ en: `${deleted.task.topic} deleted.`, od: `${deleted.task.topic} ବିଲୋପ ହେଲା।` })}</p>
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

              {overdueElsewhere.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-sm font-bold text-rose-700">
                    {t({ en: "Overdue", od: "ବକେୟା" })} ({overdueElsewhere.length})
                  </h3>
                  <ul className="mt-2 space-y-3">
                    {overdueElsewhere.map((task) => (
                      <TaskItem key={task.id} task={task} {...itemProps} onMoveToToday={onMoveToToday} />
                    ))}
                  </ul>
                </div>
              )}

              {view === "day" && onDay.length > 0 && (
                <ul className="mt-4 space-y-3">
                  {onDay.map((task) => (
                    <TaskItem key={task.id} task={task} {...itemProps} />
                  ))}
                </ul>
              )}

              {view === "week" &&
                week
                  .map((date) => ({ date, items: inWeek.filter((task) => task.date === date).sort(byPriority) }))
                  .filter((group) => group.items.length > 0)
                  .map((group) => (
                    <div key={group.date} className="mt-5">
                      <h3 className="text-sm font-bold text-navy-800">{group.date === today ? `${t({ en: "Today", od: "ଆଜି" })} · ${dayText(group.date)}` : dayText(group.date)}</h3>
                      <ul className="mt-2 space-y-3">
                        {group.items.map((task) => (
                          <TaskItem key={task.id} task={task} {...itemProps} onMoveToToday={!task.done && task.date < today ? onMoveToToday : undefined} />
                        ))}
                      </ul>
                    </div>
                  ))}

              {(view === "day" ? onDay : inWeek).length === 0 && (
                <div className="mt-4 card p-8 text-center">
                  <ListTodo className="w-9 h-9 mx-auto text-navy-600" aria-hidden="true" />
                  <p className="mt-3 text-lg font-bold text-navy-900">
                    {view === "day" ? t({ en: "Nothing planned for this day", od: "ଏହି ଦିନ ପାଇଁ କିଛି ଯୋଜନା ନାହିଁ" }) : t({ en: "Nothing planned for this week", od: "ଏହି ସପ୍ତାହ ପାଇଁ କିଛି ଯୋଜନା ନାହିଁ" })}
                  </p>
                  <p className="mt-1 text-navy-600">{t({ en: "Add a subject and topic to start your plan.", od: "ଯୋଜନା ଆରମ୍ଭ କରିବାକୁ ବିଷୟ ଓ ଅଧ୍ୟାୟ ଯୋଡ଼ନ୍ତୁ।" })}</p>
                </div>
              )}
            </section>

            <SubjectProgress tasks={inWeek} />
          </div>

          <div ref={formArea} className="lg:col-span-4">
            <TaskForm key={editing?.id ?? "new"} editing={editing} today={today} defaultDate={selected < today ? today : selected} onSave={onSave} onCancel={cancelEdit} />
            <p className="mt-3 px-1 text-xs text-navy-600 leading-relaxed">
              {persists
                ? t({
                    en: "Your plan is saved in this browser only. Clearing browser data removes it.",
                    od: "ଆପଣଙ୍କ ଯୋଜନା କେବଳ ଏହି ବ୍ରାଉଜରରେ ସଞ୍ଚିତ। ବ୍ରାଉଜର ଡାଟା ସଫା କଲେ ଏହା ହଟିଯିବ।",
                  })
                : t({
                    en: "This browser is blocking storage, so your plan will be lost when you close or reload this page.",
                    od: "ଏହି ବ୍ରାଉଜର ସଞ୍ଚୟ ଅଟକାଉଛି, ତେଣୁ ପୃଷ୍ଠା ବନ୍ଦ କିମ୍ବା ରିଲୋଡ୍ କଲେ ଆପଣଙ୍କ ଯୋଜନା ହଜିଯିବ।",
                  })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
