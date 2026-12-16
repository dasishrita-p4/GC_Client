import { useLanguage } from "../../contexts/LanguageContext";
import { longDate, shortWeekday } from "../../lib/dates";
import { dateFromKey, durationText, progressOf, type StudyTask } from "../../lib/studyPlanner";
import { tx, type Copy } from "../../lib/text";
import { cn } from "../../lib/utils";
import { focusRing } from "../exams/focusRing";

/** Seven day buttons that also show planned and finished study time as bars. */
export function WeekChart({ week, tasks, selected, today, onSelect }: { week: string[]; tasks: StudyTask[]; selected: string | null; today: string; onSelect: (date: string) => void }) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const days = week.map((date) => ({ date, ...progressOf(tasks.filter((task) => task.date === date)) }));
  const longest = Math.max(60, ...days.map((day) => day.minutes));
  const height = (minutes: number) => `${(minutes / longest) * 100}%`;

  return (
    <>
      <div role="group" aria-label={t({ en: "Choose a day", od: "ଦିନ ବାଛନ୍ତୁ" })} className="grid grid-cols-7 gap-1 sm:gap-2">
        {days.map((day) => {
          const date = dateFromKey(day.date);
          const active = day.date === selected;
          return (
            <button
              key={day.date}
              type="button"
              aria-pressed={active}
              aria-current={day.date === today ? "date" : undefined}
              aria-label={t({
                en: `${longDate(date, "en")}: ${day.done} of ${day.total} tasks done, ${durationText(day.doneMinutes, "en")} of ${durationText(day.minutes, "en")}`,
                od: `${longDate(date, "od")}: ${day.total} ରୁ ${day.done} କାର୍ଯ୍ୟ ସମାପ୍ତ, ${durationText(day.minutes, "od")} ରୁ ${durationText(day.doneMinutes, "od")}`,
              })}
              onClick={() => onSelect(day.date)}
              className={cn("min-w-0 rounded-2xl pt-3 pb-2 flex flex-col items-center gap-1.5 cursor-pointer hover:bg-navy-50", active && "bg-navy-50", focusRing)}
            >
              <span aria-hidden="true" className="h-20 w-4 sm:w-6 flex flex-col justify-end border-b border-navy-200">
                {day.minutes > 0 && (
                  <span className="w-full rounded-t-md bg-navy-200 flex flex-col justify-end overflow-hidden" style={{ height: height(day.minutes) }}>
                    <span className="w-full bg-gold-600" style={{ height: `${(day.doneMinutes / day.minutes) * 100}%` }} />
                  </span>
                )}
              </span>
              <span className="text-[11px] sm:text-xs text-navy-600">{shortWeekday(date, language)}</span>
              <span className={cn("w-8 h-8 rounded-full inline-flex items-center justify-center text-sm font-bold border", active ? "seg-active" : day.date === today ? "border-gold-600 text-navy-900" : "border-transparent text-navy-900")}>
                {date.getDate()}
              </span>
            </button>
          );
        })}
      </div>
      <p aria-hidden="true" className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-navy-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-gold-600" />
          {t({ en: "Studied", od: "ପଢ଼ା ସରିଛି" })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-navy-200" />
          {t({ en: "Still to do", od: "ବାକି ଅଛି" })}
        </span>
      </p>
    </>
  );
}
