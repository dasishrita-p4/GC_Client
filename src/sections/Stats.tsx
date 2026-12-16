import { useLanguage } from "../contexts/LanguageContext";
import { CountUp } from "../components/CountUp";
import { instituteStats } from "../data/stats";
import { tx } from "../lib/text";

export const Stats = () => {
  const { language } = useLanguage();

  return (
    <div aria-label={tx(language, { en: "Institute figures", od: "ଅନୁଷ୍ଠାନର ହିସାବ" })}>
      <div className="shell">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {instituteStats.map((stat) => (
            <div key={stat.en} className="card px-4 py-5 text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-navy-900">
                <CountUp raw={stat.value} />
              </p>
              <p className="mt-1 text-sm text-navy-600">{tx(language, stat)}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
