import { cn } from "../../lib/utils";

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  size = "md",
}: {
  label: string;
  options: { id: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  size?: "sm" | "md";
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "rounded-full border font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
              size === "sm" ? "h-9 px-3 text-xs sm:text-sm" : "h-10 px-4 text-sm",
              active
                ? "seg-active"
                : "border-slate-300 bg-white text-navy-800 hover:border-navy-400",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
