import { useRef, useState, type FormEvent } from "react";
import { Delete } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { tx, type Copy } from "../../lib/text";
import { CalcError, evaluate, formatNumber, type AngleMode, type CalcErrorCode } from "../../lib/math/calculator";
import { Segmented } from "../learn/Segmented";
import { cn } from "../../lib/utils";

const errorCopy: Record<CalcErrorCode, Copy> = {
  empty: { en: "Type an expression first.", od: "ପ୍ରଥମେ ଏକ ରାଶି ଲେଖନ୍ତୁ।" },
  syntax: { en: "This expression is not complete. Check brackets and operators.", od: "ରାଶିଟି ସମ୍ପୂର୍ଣ୍ଣ ନୁହେଁ। ବନ୍ଧନୀ ଓ ଚିହ୍ନ ଯାଞ୍ଚ କରନ୍ତୁ।" },
  divideByZero: { en: "Division by zero is not defined.", od: "ଶୂନ୍ୟ ଦ୍ୱାରା ଭାଗ ଅସଂଜ୍ଞାତ।" },
  negativeRoot: { en: "The square root of a negative number is not a real number.", od: "ଋଣାତ୍ମକ ସଂଖ୍ୟାର ବର୍ଗମୂଳ ବାସ୍ତବ ସଂଖ୍ୟା ନୁହେଁ।" },
  tanUndefined: { en: "tan is not defined here (cos is zero, for example at 90°).", od: "ଏଠାରେ tan ଅସଂଜ୍ଞାତ (cos ଶୂନ୍ୟ, ଯେପରି 90° ରେ)।" },
  logDomain: { en: "log and ln need a number greater than zero.", od: "log ଓ ln ପାଇଁ ଶୂନ୍ୟରୁ ବଡ଼ ସଂଖ୍ୟା ଦରକାର।" },
  tooLarge: { en: "The result is too large to show.", od: "ଫଳ ଦେଖାଇବା ପାଇଁ ବହୁତ ବଡ଼।" },
};

const keys: { label: string; insert?: string; action?: "clear" | "back" | "equals"; tone?: "op" | "fn" | "main" }[] = [
  { label: "sin", insert: "sin(", tone: "fn" },
  { label: "cos", insert: "cos(", tone: "fn" },
  { label: "tan", insert: "tan(", tone: "fn" },
  { label: "(", insert: "(", tone: "op" },
  { label: ")", insert: ")", tone: "op" },
  { label: "x²", insert: "^2", tone: "fn" },
  { label: "xʸ", insert: "^", tone: "fn" },
  { label: "√", insert: "√(", tone: "fn" },
  { label: "%", insert: "%", tone: "op" },
  { label: "÷", insert: "÷", tone: "op" },
  { label: "7", insert: "7" },
  { label: "8", insert: "8" },
  { label: "9", insert: "9" },
  { label: "π", insert: "π", tone: "fn" },
  { label: "×", insert: "×", tone: "op" },
  { label: "4", insert: "4" },
  { label: "5", insert: "5" },
  { label: "6", insert: "6" },
  { label: "C", action: "clear", tone: "fn" },
  { label: "−", insert: "−", tone: "op" },
  { label: "1", insert: "1" },
  { label: "2", insert: "2" },
  { label: "3", insert: "3" },
  { label: "⌫", action: "back", tone: "fn" },
  { label: "+", insert: "+", tone: "op" },
  { label: "0", insert: "0" },
  { label: ".", insert: "." },
  { label: "log", insert: "log(", tone: "fn" },
  { label: "ln", insert: "ln(", tone: "fn" },
  { label: "=", action: "equals", tone: "main" },
];

function PercentHelper() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [x, setX] = useState("");
  const [y, setY] = useState("");
  const xn = Number(x);
  const yn = Number(y);
  const ready = x.trim() !== "" && y.trim() !== "" && Number.isFinite(xn) && Number.isFinite(yn);

  return (
    <div className="card p-4 sm:p-5">
      <h3 className="font-bold text-navy-900">{t({ en: "Percentage helper", od: "ପ୍ରତିଶତ ସହାୟକ" })}</h3>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <label className="text-sm font-semibold text-navy-800">
          X
          <input className="field mt-1" inputMode="decimal" value={x} onChange={(e) => setX(e.target.value)} placeholder="20" />
        </label>
        <label className="text-sm font-semibold text-navy-800">
          Y
          <input className="field mt-1" inputMode="decimal" value={y} onChange={(e) => setY(e.target.value)} placeholder="150" />
        </label>
      </div>
      {ready ? (
        <ul className="mt-3 space-y-1.5 text-sm sm:text-base text-navy-700" aria-live="polite">
          <li>
            {t({ en: `${x}% of ${y}`, od: `${y} ର ${x}%` })} = <strong className="text-navy-900">{formatNumber((xn / 100) * yn)}</strong>
          </li>
          <li>
            {yn === 0
              ? t({ en: "Y must not be zero to find what percent X is of Y.", od: "X, Y ର କେତେ ପ୍ରତିଶତ ଜାଣିବାକୁ Y ଶୂନ୍ୟ ହେବା ଉଚିତ ନୁହେଁ।" })
              : (
                <>
                  {t({ en: `${x} is`, od: `${x}, ${y} ର`})}{" "}
                  <strong className="text-navy-900">{formatNumber((xn / yn) * 100)}%</strong>{" "}
                  {t({ en: `of ${y}`, od: "" })}
                </>
              )}
          </li>
        </ul>
      ) : (
        <p className="mt-3 text-sm text-navy-600">
          {t({ en: "Enter two numbers to see X% of Y and what percent X is of Y.", od: "Y ର X% ଓ X, Y ର କେତେ ପ୍ରତିଶତ ଦେଖିବାକୁ ଦୁଇଟି ସଂଖ୍ୟା ଦିଅନ୍ତୁ।" })}
        </p>
      )}
    </div>
  );
}

export default function MathCalculator() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [expression, setExpression] = useState("");
  const [mode, setMode] = useState<AngleMode>("deg");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<CalcErrorCode | null>(null);
  const [history, setHistory] = useState<{ expression: string; result: string }[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  const run = () => {
    try {
      const value = formatNumber(evaluate(expression, mode));
      setResult(value);
      setError(null);
      setHistory((items) => [{ expression, result: value }, ...items].slice(0, 5));
    } catch (err) {
      setResult(null);
      setError(err instanceof CalcError ? err.code : "syntax");
    }
  };

  const press = (key: (typeof keys)[number]) => {
    if (key.action === "clear") {
      setExpression("");
      setResult(null);
      setError(null);
    } else if (key.action === "back") {
      setExpression((value) => value.slice(0, -1));
    } else if (key.action === "equals") {
      run();
    } else if (key.insert) {
      setExpression((value) => value + key.insert);
      setError(null);
    }
    inputRef.current?.focus();
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    run();
  };

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 card p-4 sm:p-5">
        <form onSubmit={submit}>
          <label htmlFor="calc-input" className="sr-only">
            {t({ en: "Expression", od: "ରାଶି" })}
          </label>
          <input
            id="calc-input"
            ref={inputRef}
            value={expression}
            onChange={(event) => {
              setExpression(event.target.value);
              setError(null);
            }}
            placeholder="2 × (3 + 4)^2"
            autoComplete="off"
            spellCheck={false}
            className="field font-mono text-lg sm:text-xl text-right"
          />
          <div className="mt-2 min-h-14 rounded-xl bg-navy-900 text-white px-4 py-3 text-right" aria-live="polite">
            {error ? (
              <p className="text-sm text-rose-200">{t(errorCopy[error])}</p>
            ) : (
              <p className="font-mono text-2xl font-bold tabular-nums">{result ?? "0"}</p>
            )}
          </div>
        </form>

        <div className="mt-4 grid grid-cols-5 gap-2">
          {keys.map((key) => (
            <button
              key={key.label}
              type="button"
              onClick={() => press(key)}
              aria-label={key.label === "⌫" ? t({ en: "Delete last character", od: "ଶେଷ ଅକ୍ଷର ବିଲୋପ" }) : key.label === "C" ? t({ en: "Clear", od: "ସଫା କରନ୍ତୁ" }) : undefined}
              className={cn(
                "h-12 rounded-xl text-base font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                key.tone === "main" && "bg-gold-500 text-navy-950 hover:bg-gold-400",
                key.tone === "op" && "bg-navy-100 text-navy-900 hover:bg-navy-200",
                key.tone === "fn" && "bg-white border border-slate-200 text-navy-800 hover:border-navy-400",
                !key.tone && "bg-white border border-slate-200 text-navy-950 hover:border-navy-400",
              )}
            >
              {key.label === "⌫" ? <Delete className="w-5 h-5 mx-auto" /> : key.label}
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <div>
          <p className="text-sm font-semibold text-navy-800 mb-2">{t({ en: "Angle unit for sin, cos, tan", od: "sin, cos, tan ପାଇଁ କୋଣ ଏକକ" })}</p>
          <Segmented
            size="sm"
            label={t({ en: "Angle unit", od: "କୋଣ ଏକକ" })}
            value={mode}
            onChange={setMode}
            options={[
              { id: "deg", label: t({ en: "Degrees", od: "ଡିଗ୍ରୀ" }) },
              { id: "rad", label: t({ en: "Radians", od: "ରେଡିଆନ୍" }) },
            ]}
          />
        </div>

        <PercentHelper />

        <div>
          <h3 className="font-bold text-navy-900">{t({ en: "Recent results", od: "ସାମ୍ପ୍ରତିକ ଫଳ" })}</h3>
          {history.length === 0 ? (
            <p className="mt-2 text-sm text-navy-600">
              {t({ en: "Your last five answers will appear here.", od: "ଆପଣଙ୍କ ଶେଷ ପାଞ୍ଚଟି ଉତ୍ତର ଏଠାରେ ଦେଖାଯିବ।" })}
            </p>
          ) : (
            <ul className="mt-2 space-y-1.5">
              {history.map((item, index) => (
                <li key={`${item.expression}-${index}`}>
                  <button
                    type="button"
                    onClick={() => setExpression(item.result)}
                    className="w-full flex justify-between gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-navy-800 hover:border-navy-400 cursor-pointer"
                  >
                    <span className="truncate">{item.expression}</span>
                    <span className="font-bold text-navy-950">= {item.result}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="text-xs text-navy-600 leading-relaxed">
          {t({
            en: "Supports + − × ÷, brackets, powers (^), % (as /100), √, sin, cos, tan, log (base 10), ln, π and e.",
            od: "+ − × ÷, ବନ୍ଧନୀ, ଘାତ (^), % (/100 ଭାବେ), √, sin, cos, tan, log (ଆଧାର 10), ln, π ଓ e ସମର୍ଥିତ।",
          })}
        </p>
      </div>
    </div>
  );
}
