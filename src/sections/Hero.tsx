import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Button } from "../components/Button";
import { Stats } from "./Stats";
import { PHONE_TEL, enquiryTo, homeHash, phoneDisplay } from "../lib/contact";
import { tx } from "../lib/text";
import { Photo } from "../components/Photo";
import { classroomPhoto } from "../data/gallery";

const glyphs: { label: string; top: string; left?: string; right?: string; delay: string }[] = [
  { label: "π", top: "10%", left: "4%", delay: "0s" },
  { label: "√x", top: "22%", left: "18%", delay: "1.2s" },
  { label: "Σ", top: "8%", right: "8%", delay: "0.4s" },
  { label: "sin θ", top: "38%", right: "4%", delay: "1.8s" },
  { label: "Δ", top: "62%", left: "2%", delay: "0.8s" },
  { label: "∫", top: "72%", right: "12%", delay: "2.2s" },
  { label: "x²", top: "48%", left: "12%", delay: "1.5s" },
];

function MathBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden text-navy-700" aria-hidden="true">
      <svg className="absolute inset-x-0 bottom-8 h-36 w-full opacity-[0.14]" viewBox="0 0 1200 160" preserveAspectRatio="none">
        <path
          d="M0 110 C 140 40 220 150 380 90 S 620 20 780 86 S 980 150 1200 64"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path
          d="M40 40 L 160 40 L 100 130 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="math-float"
        />
        <circle cx="1040" cy="46" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
      </svg>
      {glyphs.map((glyph) => (
        <span
          key={glyph.label}
          className="math-float absolute text-sm sm:text-base font-semibold opacity-[0.16]"
          style={{ top: glyph.top, left: glyph.left, right: glyph.right, animationDelay: glyph.delay }}
        >
          {glyph.label}
        </span>
      ))}
    </div>
  );
}

export const Hero = () => {
  const { language, t } = useLanguage();
  const heading = t("hero", "heading") as string;
  const words = heading.split(" ");
  const lead = words.slice(0, -1).join(" ");
  const accent = words.slice(-1).join(" ");

  const facts = [
    tx(language, { en: "Trisulia, Cuttack", od: "ତ୍ରିଶୁଳିଆ, କଟକ" }),
    tx(language, { en: "Class 5 to graduate", od: "କକ୍ଷା ୫ ରୁ ସ୍ନାତକ" }),
    "JEE · NEET · CHSE",
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16">
      <MathBackdrop />
      <div className="shell relative grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3 py-1 text-xs sm:text-sm font-semibold tracking-wide text-navy-700">
            {t("hero", "badge")}
          </p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-950 leading-[1.12]">
            {lead} <span className="text-gold-700">{accent}</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-navy-600 leading-relaxed max-w-xl">
            {t("hero", "subheading")}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {facts.map((fact) => (
              <li key={fact} className="rounded-full bg-navy-900 text-white text-xs sm:text-sm font-medium px-3 py-1.5">
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row flex-wrap gap-3">
            <Button href={homeHash("courses")} size="lg">
              {t("hero", "exploreBtn")}
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link to={enquiryTo({ intent: "demo" })}>{t("hero", "demoBtn")}</Link>
            </Button>
            <Button href={`tel:${PHONE_TEL}`} variant="ghost" size="lg">
              <Phone className="w-5 h-5" />
              {phoneDisplay(language)}
            </Button>
          </div>
        </div>

        <div className="relative">
          <Photo
            photo={classroomPhoto}
            sizes="(min-width: 1024px) 45vw, 100vw"
            loading="eager"
            fetchPriority="high"
            alt={tx(language, {
              en: "Students in a Ganita Chatasali classroom during a science lesson",
              od: "ଗଣିତ ଚଟଶାଳୀର ଶ୍ରେଣୀଗୃହରେ ବିଜ୍ଞାନ କ୍ଲାସ୍",
            })}
            className="w-full aspect-[4/3] object-cover rounded-3xl border border-slate-200 shadow-[0_16px_40px_rgba(18,38,60,0.12)]"
          />
        </div>
      </div>

      <div className="relative mt-10">
        <Stats />
      </div>
    </section>
  );
};
