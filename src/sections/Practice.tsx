import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarCheck, FlaskConical, Library, ListChecks, ListTodo, Timer } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Reveal } from "../components/Reveal";
import { practiceLinks, type PracticeLink } from "../data/practiceLinks";
import { homeHash } from "../lib/contact";
import { tx } from "../lib/text";

const icons: Record<PracticeLink["id"], typeof BookOpen> = {
  lab: FlaskConical,
  daily: CalendarCheck,
  quiz: ListChecks,
  formulas: BookOpen,
  resources: Library,
  exams: Timer,
  planner: ListTodo,
};

export const Practice = () => {
  const { language } = useLanguage();

  return (
    <section id="practice" className="section bg-white border-y border-slate-200">
      <div className="shell">
        <div className="max-w-3xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            {tx(language, { en: "Free practice and resources", od: "ମାଗଣା ଅଭ୍ୟାସ ଓ ସାମଗ୍ରୀ" })}
          </h2>
          <div className="mt-3 h-1 w-12 rounded-full bg-gold-500" />
          <p className="mt-4 text-base sm:text-lg text-navy-600 leading-relaxed">
            {tx(language, {
              en: "Short, daily practice between classes. No sign-up: progress is saved on your own device.",
              od: "କ୍ଲାସ୍ ମଝିରେ ଛୋଟ ଦୈନିକ ଅଭ୍ୟାସ। ସାଇନ୍-ଅପ୍ ଦରକାର ନାହିଁ: ପ୍ରଗତି ଆପଣଙ୍କ ଡିଭାଇସରେ ସଞ୍ଚିତ ହୁଏ।",
            })}
          </p>
        </div>

        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {practiceLinks.map((link, index) => {
            const Icon = icons[link.id];
            const body = (
              <>
                <span className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 inline-flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-navy-950">{tx(language, link.label)}</h3>
                <p className="mt-2 text-sm text-navy-600 leading-relaxed">{tx(language, link.description)}</p>
                <span className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
                  {tx(language, { en: "Open", od: "ଖୋଲନ୍ତୁ" })}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </>
            );
            const className = "card h-full p-5 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500";
            return (
              <Reveal key={link.id} delay={index * 0.05}>
                {link.hash ? (
                  <a href={homeHash(link.hash)} className={className}>
                    {body}
                  </a>
                ) : (
                  <Link to={link.to} className={className}>
                    {body}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
