import { CalendarDays, Clock, Pencil, Trash2 } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { longDate, shortWeekday } from "../../lib/dates";
import { examStart, examStatus, timeLeft, type Exam } from "../../lib/exams";
import { tx, type Copy } from "../../lib/text";
import { cn } from "../../lib/utils";
import { focusRing } from "./focusRing";

const timeFormat = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true });

/** `featured` is the navy card used for the nearest exam. */
export function ExamCard({
  exam,
  now,
  featured = false,
  onEdit,
  onDelete,
}: {
  exam: Exam;
  now: Date;
  featured?: boolean;
  onEdit: (exam: Exam) => void;
  onDelete: (exam: Exam) => void;
}) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const status = examStatus(exam, now);
  const start = examStart(exam);
  const { days, hours, minutes } = timeLeft(exam, now);

  const units = [
    { value: days, label: t({ en: days === 1 ? "day" : "days", od: "ଦିନ" }) },
    { value: hours, label: t({ en: hours === 1 ? "hour" : "hours", od: "ଘଣ୍ଟା" }) },
    { value: minutes, label: t({ en: minutes === 1 ? "minute" : "minutes", od: "ମିନିଟ୍" }) },
  ];
  const spoken = units.map((unit) => `${unit.value} ${unit.label}`).join(", ");

  const muted = featured ? "text-navy-100" : "text-navy-600";
  const iconButton = cn(
    "w-11 h-11 rounded-full inline-flex items-center justify-center cursor-pointer",
    featured ? "text-white hover:bg-white/10" : "text-navy-700 hover:bg-navy-50",
    focusRing,
  );

  return (
    <article
      className={cn(
        "flex flex-col h-full",
        featured ? "rounded-3xl bg-navy-900 border border-white/10 text-white p-5 sm:p-7" : "card p-5",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {featured && <p className="text-sm font-semibold text-gold-400">{t({ en: "Next exam", od: "ପରବର୍ତ୍ତୀ ପରୀକ୍ଷା" })}</p>}
          <h3 className={cn("font-bold leading-snug break-words", featured ? "mt-1 text-2xl sm:text-3xl" : "text-lg text-navy-950")}>{exam.name}</h3>
        </div>
        <div className="flex shrink-0 -mt-2 -mr-2">
          <button type="button" id={`edit-${exam.id}`} onClick={() => onEdit(exam)} className={iconButton} aria-label={t({ en: `Edit ${exam.name}`, od: `${exam.name} ସମ୍ପାଦନା କରନ୍ତୁ` })}>
            <Pencil className="w-4 h-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={() => onDelete(exam)} className={iconButton} aria-label={t({ en: `Delete ${exam.name}`, od: `${exam.name} ବିଲୋପ କରନ୍ତୁ` })}>
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <p className={cn("mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm", muted)}>
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="w-4 h-4 shrink-0" aria-hidden="true" />
          {shortWeekday(start, language)}, {longDate(start, language)}
        </span>
        {exam.time && (
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
            {timeFormat.format(start)}
          </span>
        )}
      </p>

      <div className="mt-auto pt-5">
        {status === "upcoming" && (
          <div role="timer">
            <p className="sr-only">{t({ en: `${spoken} left`, od: `${spoken} ବାକି` })}</p>
            <div aria-hidden="true" className="grid grid-cols-3 gap-2 sm:gap-3">
              {units.map((unit, index) => (
                <div key={index} className={cn("rounded-2xl text-center px-1", featured ? "bg-white/10 py-4 sm:py-5" : "bg-navy-50 py-3")}>
                  <p className={cn("font-extrabold tabular-nums leading-none", featured ? "text-4xl sm:text-6xl text-gold-400" : "text-3xl text-navy-950")}>{unit.value}</p>
                  <p className={cn("mt-2 text-xs sm:text-sm", muted)}>{unit.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        {status === "today" && (
          <p className="rounded-2xl bg-gold-500 text-navy-950 px-4 py-4 text-lg font-bold">
            {exam.time
              ? t({ en: "The start time has passed. All the best!", od: "ଆରମ୍ଭ ସମୟ ହୋଇଯାଇଛି। ଶୁଭେଚ୍ଛା!" })
              : t({ en: "Your exam is today. All the best!", od: "ଆଜି ଆପଣଙ୍କ ପରୀକ୍ଷା। ଶୁଭେଚ୍ଛା!" })}
          </p>
        )}
        {status === "past" && <p className={cn("text-sm font-semibold", muted)}>{t({ en: "Completed", od: "ସମ୍ପୂର୍ଣ୍ଣ" })}</p>}
      </div>
    </article>
  );
}
