import { CalendarDays, CalendarCheck, Clock, Flag, Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { subjectLabel } from "../../data/courses";
import { longDate } from "../../lib/dates";
import { dateFromKey, durationText, priorities, type Priority, type StudyTask } from "../../lib/studyPlanner";
import { tx, type Copy } from "../../lib/text";
import { cn } from "../../lib/utils";
import { focusRing } from "../exams/focusRing";

const tones: Record<Priority, string> = {
  high: "bg-rose-50 text-rose-700",
  medium: "bg-gold-400/20 text-navy-800",
  low: "bg-navy-50 text-navy-700",
};

export function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
  onMoveToToday,
}: {
  task: StudyTask;
  onToggle: (task: StudyTask) => void;
  onEdit: (task: StudyTask) => void;
  onDelete: (task: StudyTask) => void;
  /** Given only for overdue tasks, which also show their date. */
  onMoveToToday?: (task: StudyTask) => void;
}) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const priority = priorities.find((item) => item.id === task.priority) ?? priorities[1];
  const iconButton = cn("w-11 h-11 rounded-full inline-flex items-center justify-center text-navy-700 hover:bg-navy-50 cursor-pointer", focusRing);

  return (
    <li className="card p-4 flex items-start gap-2 sm:gap-3">
      <label className="min-w-0 flex-1 flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          id={`done-${task.id}`}
          checked={task.done}
          onChange={() => onToggle(task)}
          className={cn("mt-0.5 w-6 h-6 shrink-0 rounded accent-gold-600 cursor-pointer", focusRing)}
        />
        <span className="min-w-0">
          <span className={cn("block font-bold leading-snug break-words", task.done ? "text-navy-600 line-through" : "text-navy-950")}>{task.topic}</span>
          <span className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-navy-600">
            <span className="font-semibold text-navy-800 break-words min-w-0">{t(subjectLabel(task.subject))}</span>
            <span className={cn("inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold", tones[task.priority])}>
              <Flag className="w-3 h-3" aria-hidden="true" />
              {t(priority.label)}
              <span className="sr-only">{t({ en: " priority", od: " ଗୁରୁତ୍ୱ" })}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              {durationText(task.minutes, language)}
            </span>
            {onMoveToToday && (
              <span className="inline-flex items-center gap-1">
                <CalendarDays className="w-3.5 h-3.5" aria-hidden="true" />
                {longDate(dateFromKey(task.date), language)}
              </span>
            )}
          </span>
        </span>
      </label>
      <div className="flex shrink-0 -my-1.5 -mr-2">
        {onMoveToToday && (
          <button type="button" onClick={() => onMoveToToday(task)} className={iconButton} title={t({ en: "Move to today", od: "ଆଜିକୁ ଆଣନ୍ତୁ" })} aria-label={t({ en: `Move ${task.topic} to today`, od: `${task.topic} ଆଜିକୁ ଆଣନ୍ତୁ` })}>
            <CalendarCheck className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
        <button type="button" id={`edit-${task.id}`} onClick={() => onEdit(task)} className={iconButton} aria-label={t({ en: `Edit ${task.topic}`, od: `${task.topic} ସମ୍ପାଦନା କରନ୍ତୁ` })}>
          <Pencil className="w-4 h-4" aria-hidden="true" />
        </button>
        <button type="button" onClick={() => onDelete(task)} className={iconButton} aria-label={t({ en: `Delete ${task.topic}`, od: `${task.topic} ବିଲୋପ କରନ୍ତୁ` })}>
          <Trash2 className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}
