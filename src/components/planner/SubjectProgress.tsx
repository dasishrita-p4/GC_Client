import { useLanguage } from "../../contexts/LanguageContext";
import { durationText, progressBySubject, type StudyTask } from "../../lib/studyPlanner";
import { tx, type Copy } from "../../lib/text";

export function SubjectProgress({ tasks }: { tasks: StudyTask[] }) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const subjects = progressBySubject(tasks);
  if (subjects.length === 0) return null;

  return (
    <section aria-labelledby="subject-progress" className="mt-6 card p-5 sm:p-6">
      <h2 id="subject-progress" className="text-xl font-bold text-navy-950">
        {t({ en: "Week by subject", od: "ବିଷୟ ଅନୁସାରେ ସପ୍ତାହ" })}
      </h2>
      <ul className="mt-4 space-y-4">
        {subjects.map((item) => (
          <li key={item.subject}>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
              <span className="font-semibold text-navy-900 break-words min-w-0">{t(item.label)}</span>
              <span className="text-navy-600 tabular-nums">
                {t({
                  en: `${durationText(item.doneMinutes, "en")} of ${durationText(item.minutes, "en")}`,
                  od: `${durationText(item.minutes, "od")} ରୁ ${durationText(item.doneMinutes, "od")}`,
                })}
              </span>
            </div>
            <div aria-hidden="true" className="mt-1.5 h-2.5 rounded-full bg-navy-200 overflow-hidden">
              <div className="h-full bg-gold-600" style={{ width: `${(item.doneMinutes / item.minutes) * 100}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
