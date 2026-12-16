import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { homeHash } from "../../lib/contact";
import { tx } from "../../lib/text";

export function PageHeader({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  children?: ReactNode;
}) {
  const { language } = useLanguage();
  return (
    <header className="print:hidden">
      <a
        href={homeHash("practice")}
        className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:border-navy-400"
      >
        <ArrowLeft className="w-4 h-4" />
        {tx(language, { en: "Back to practice", od: "ଅଭ୍ୟାସକୁ ଫେରନ୍ତୁ" })}
      </a>
      <div className="mt-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-gold-700">{eyebrow}</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-navy-950 tracking-tight">{title}</h1>
          <p className="mt-3 text-base sm:text-lg text-navy-600 leading-relaxed">{intro}</p>
        </div>
        {children}
      </div>
    </header>
  );
}
