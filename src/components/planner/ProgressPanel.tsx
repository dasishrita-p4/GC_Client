import { useLanguage } from "../../contexts/LanguageContext";
import { durationText, progressOf } from "../../lib/studyPlanner";
import { tx, type Copy } from "../../lib/text";

type Progress = ReturnType<typeof progressOf>;

const RADIUS = 42;
const LENGTH = 2 * Math.PI * RADIUS;

function Ring({ title, progress }: { title: string; progress: Progress }) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  return (
    <div className="flex items-center gap-4 min-w-0">
      <div className="relative w-24 h-24 shrink-0" aria-hidden="true">
        <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
          <circle cx="50" cy="50" r={RADIUS} fill="none" strokeWidth="9" className="stroke-white/15" />
          {progress.percent > 0 && (
            <circle cx="50" cy="50" r={RADIUS} fill="none" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${(progress.percent / 100) * LENGTH} ${LENGTH}`} className="stroke-gold-400" />
          )}
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xl font-extrabold tabular-nums">{progress.percent}%</span>
      </div>
      <div className="min-w-0">
        <h3 className="font-bold text-lg leading-snug break-words">{title}</h3>
        <p className="mt-1 text-sm text-navy-100">
          {progress.total === 0
            ? t({ en: "No tasks planned", od: "କୌଣସି କାର୍ଯ୍ୟ ନାହିଁ" })
            : t({ en: `${progress.done} of ${progress.total} tasks done`, od: `${progress.total} ରୁ ${progress.done} କାର୍ଯ୍ୟ ସମାପ୍ତ` })}
        </p>
      </div>
    </div>
  );
}

export function ProgressPanel({ dayTitle, weekTitle, day, week, overdue }: { dayTitle: string; weekTitle: string; day: Progress; week: Progress; overdue: number }) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const figures = [
    { label: t({ en: "Studied", od: "ପଢ଼ା ସରିଛି" }), value: durationText(week.doneMinutes, language) },
    { label: t({ en: "Planned", od: "ଯୋଜନା" }), value: durationText(week.minutes, language) },
    { label: t({ en: "Overdue tasks", od: "ବକେୟା କାର୍ଯ୍ୟ" }), value: String(overdue) },
  ];

  return (
    <section aria-labelledby="progress-heading" className="rounded-3xl bg-navy-900 border border-white/10 text-white p-5 sm:p-7 grid gap-6 md:grid-cols-2 xl:grid-cols-[1fr_1fr_1.4fr] xl:items-center">
      <h2 id="progress-heading" className="sr-only">
        {t({ en: "Progress", od: "ପ୍ରଗତି" })}
      </h2>
      <Ring title={dayTitle} progress={day} />
      <Ring title={weekTitle} progress={week} />
      <dl className="grid grid-cols-3 gap-2 sm:gap-3 md:col-span-2 xl:col-span-1">
        {figures.map((figure) => (
          <div key={figure.label} className="rounded-2xl bg-white/10 px-2 py-3 sm:p-4 text-center flex flex-col-reverse justify-end">
            <dt className="mt-1 text-xs sm:text-sm text-navy-100">{figure.label}</dt>
            <dd className="text-base sm:text-xl font-extrabold text-gold-400 tabular-nums">{figure.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
