import { Check, X } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { tx } from "../../lib/text";
import { cn } from "../../lib/utils";

export type ChoiceState = "idle" | "selected" | "correct" | "wrong" | "muted";

const tones: Record<ChoiceState, string> = {
  idle: "border-slate-200 bg-white hover:border-navy-400",
  selected: "border-navy-700 bg-navy-50 ring-1 ring-navy-700",
  correct: "border-emerald-600 bg-emerald-50",
  wrong: "border-rose-500 bg-rose-50",
  muted: "border-slate-200 bg-white opacity-70",
};

export function ChoiceButton({
  index,
  label,
  state,
  disabled,
  onSelect,
}: {
  index: number;
  label: string;
  state: ChoiceState;
  disabled?: boolean;
  onSelect: () => void;
}) {
  const { language } = useLanguage();
  // Colour and icon alone do not reach screen readers.
  const verdict =
    state === "correct"
      ? tx(language, { en: "Correct answer", od: "ଠିକ୍ ଉତ୍ତର" })
      : state === "wrong"
        ? tx(language, { en: "Your answer, incorrect", od: "ଆପଣଙ୍କ ଉତ୍ତର, ଭୁଲ" })
        : null;

  return (
    <button
      type="button"
      onClick={onSelect}
      disabled={disabled}
      aria-pressed={state === "selected"}
      className={cn(
        "w-full text-left rounded-2xl border px-4 py-3.5 text-sm sm:text-base font-medium text-navy-900 transition-colors cursor-pointer disabled:cursor-default focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
        tones[state],
      )}
    >
      <span className="flex items-start gap-3">
        <span className="mt-0.5 w-6 h-6 rounded-full border border-current/20 inline-flex items-center justify-center text-xs shrink-0">
          {state === "correct" ? <Check className="w-3.5 h-3.5" /> : state === "wrong" ? <X className="w-3.5 h-3.5" /> : String.fromCharCode(65 + index)}
        </span>
        <span>
          {label}
          {verdict && <span className="sr-only"> ({verdict})</span>}
        </span>
      </span>
    </button>
  );
}
