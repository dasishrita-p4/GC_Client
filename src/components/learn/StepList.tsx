import { useLanguage } from "../../contexts/LanguageContext";
import { tx, type Copy } from "../../lib/text";

export function StepList({ steps }: { steps: Copy[] }) {
  const { language } = useLanguage();
  return (
    <ol className="mt-3 space-y-2">
      {steps.map((step, index) => (
        <li key={step.en} className="flex gap-3 text-sm sm:text-base text-navy-700 leading-relaxed">
          <span className="w-6 h-6 shrink-0 rounded-full bg-navy-900 text-gold-400 text-xs font-bold inline-flex items-center justify-center">
            {index + 1}
          </span>
          <span>{tx(language, step)}</span>
        </li>
      ))}
    </ol>
  );
}
