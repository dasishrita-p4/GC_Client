import { useState } from "react";
import { useLanguage } from "../../contexts/LanguageContext";
import { tx, type Copy } from "../../lib/text";
import {
  MAX_FACTOR_INPUT,
  MAX_FIB_TERMS,
  MAX_HCF_INPUT,
  MAX_PRIME_INPUT,
  euclidSteps,
  factors,
  fibonacci,
  formatFactorisation,
  gcd,
  isPrime,
  lcm,
  multiples,
  parsePositiveInt,
  primeFactors,
  smallestFactor,
} from "../../lib/math/numbers";
import { Segmented } from "../learn/Segmented";
import { RangeField } from "../learn/RangeField";

type Tool = "prime" | "factors" | "hcf" | "fibonacci";

function NumberInput({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (value: string) => void; placeholder: string }) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-navy-800">
        {label}
      </label>
      <input id={id} className="field mt-1 font-mono" inputMode="numeric" value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} />
    </div>
  );
}

function ErrorText({ children }: { children: string }) {
  return (
    <p role="alert" className="mt-3 text-sm font-medium text-rose-700">
      {children}
    </p>
  );
}

function Chips({ values, highlight }: { values: number[]; highlight?: (n: number) => boolean }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {values.map((value) => (
        <li
          key={value}
          className={`px-2.5 py-1 rounded-lg font-mono text-sm ${highlight?.(value) ? "bg-gold-400 text-navy-950 font-bold" : "bg-navy-50 text-navy-800"}`}
        >
          {value}
        </li>
      ))}
    </ul>
  );
}

function PrimeTool() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [raw, setRaw] = useState("97");
  const n = parsePositiveInt(raw, MAX_PRIME_INPUT);

  return (
    <div>
      <NumberInput id="prime-input" label={t({ en: "Whole number", od: "ପୂର୍ଣ୍ଣ ସଂଖ୍ୟା" })} value={raw} onChange={setRaw} placeholder="97" />
      {raw.trim() === "" ? null : n === null ? (
        <ErrorText>{t({ en: "Enter a whole number from 1 to 1,000,000,000,000.", od: "1 ରୁ 1,000,000,000,000 ମଧ୍ୟରେ ଏକ ପୂର୍ଣ୍ଣ ସଂଖ୍ୟା ଦିଅନ୍ତୁ।" })}</ErrorText>
      ) : (
        <div className="mt-4 space-y-2 text-navy-700" aria-live="polite">
          <p className="text-2xl font-extrabold text-navy-950">
            {n === 1
              ? t({ en: "1 is neither prime nor composite", od: "1 ମୌଳିକ କି ଯୌଗିକ ନୁହେଁ" })
              : isPrime(n)
                ? t({ en: `${n} is prime`, od: `${n} ମୌଳିକ ସଂଖ୍ୟା` })
                : t({ en: `${n} is composite`, od: `${n} ଯୌଗିକ ସଂଖ୍ୟା` })}
          </p>
          {n > 1 && !isPrime(n) && (
            <>
              <p>{t({ en: `Smallest factor after 1: ${smallestFactor(n)}`, od: `1 ପରେ ସବୁଠୁ ଛୋଟ ଗୁଣନୀୟକ: ${smallestFactor(n)}` })}</p>
              <p>
                {t({ en: "Prime factorisation", od: "ମୌଳିକ ଗୁଣନୀୟକୀକରଣ" })}: <span className="font-mono font-semibold text-navy-900">{n} = {formatFactorisation(primeFactors(n))}</span>
              </p>
            </>
          )}
          <p className="text-sm">
            {t({
              en: "A prime has exactly two factors: 1 and itself. We only need to test divisors up to √n.",
              od: "ମୌଳିକ ସଂଖ୍ୟାର ଠିକ୍ ଦୁଇଟି ଗୁଣନୀୟକ: 1 ଓ ନିଜେ। କେବଳ √n ପର୍ଯ୍ୟନ୍ତ ଭାଜକ ପରୀକ୍ଷା କରିବା ଯଥେଷ୍ଟ।",
            })}
          </p>
        </div>
      )}
    </div>
  );
}

function FactorsTool() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [raw, setRaw] = useState("36");
  const n = parsePositiveInt(raw, MAX_FACTOR_INPUT);

  return (
    <div>
      <NumberInput id="factor-input" label={t({ en: "Whole number", od: "ପୂର୍ଣ୍ଣ ସଂଖ୍ୟା" })} value={raw} onChange={setRaw} placeholder="36" />
      {raw.trim() === "" ? null : n === null ? (
        <ErrorText>{t({ en: "Enter a whole number from 1 to 10,000,000.", od: "1 ରୁ 10,000,000 ମଧ୍ୟରେ ଏକ ପୂର୍ଣ୍ଣ ସଂଖ୍ୟା ଦିଅନ୍ତୁ।" })}</ErrorText>
      ) : (
        <div className="mt-4 space-y-4" aria-live="polite">
          <div>
            <p className="font-semibold text-navy-900">
              {t({ en: `Factors of ${n}`, od: `${n} ର ଗୁଣନୀୟକ` })} ({factors(n).length})
            </p>
            <Chips values={factors(n)} highlight={isPrime} />
            <p className="mt-2 text-xs text-navy-600">{t({ en: "Highlighted factors are prime.", od: "ଚିହ୍ନିତ ଗୁଣନୀୟକଗୁଡ଼ିକ ମୌଳିକ।" })}</p>
          </div>
          <div>
            <p className="font-semibold text-navy-900">{t({ en: `First 10 multiples of ${n}`, od: `${n} ର ପ୍ରଥମ 10 ଗୁଣିତକ` })}</p>
            <Chips values={multiples(n)} />
          </div>
        </div>
      )}
    </div>
  );
}

function HcfTool() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [raw, setRaw] = useState("48, 180");
  const parts = raw.split(/[\s,]+/).filter(Boolean);
  const values = parts.map((part) => parsePositiveInt(part, MAX_HCF_INPUT));
  const valid = values.length >= 2 && values.length <= 6 && values.every((v): v is number => v !== null);
  const nums = valid ? (values as number[]) : [];
  const hcf = valid ? nums.reduce(gcd) : 0;
  const lcmValue = valid ? nums.reduce(lcm) : 0;
  const lcmTooLarge = valid && !Number.isSafeInteger(lcmValue);

  return (
    <div>
      <NumberInput
        id="hcf-input"
        label={t({ en: "Two to six numbers, separated by commas", od: "କମା ଦ୍ୱାରା ପୃଥକ ଦୁଇରୁ ଛଅଟି ସଂଖ୍ୟା" })}
        value={raw}
        onChange={setRaw}
        placeholder="48, 180"
      />
      {raw.trim() === "" ? null : !valid ? (
        <ErrorText>
          {t({ en: "Enter 2 to 6 whole numbers between 1 and 1,000,000,000.", od: "1 ରୁ 1,000,000,000 ମଧ୍ୟରେ 2 ରୁ 6 ଟି ପୂର୍ଣ୍ଣ ସଂଖ୍ୟା ଦିଅନ୍ତୁ।" })}
        </ErrorText>
      ) : (
        <div className="mt-4 space-y-4" aria-live="polite">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-navy-50 border border-navy-100 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{t({ en: "HCF", od: "ଗ.ସା.ଗୁ." })}</p>
              <p className="mt-1 text-2xl font-extrabold text-navy-900 tabular-nums">{hcf}</p>
            </div>
            <div className="rounded-2xl bg-navy-50 border border-navy-100 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{t({ en: "LCM", od: "ଲ.ସା.ଗୁ." })}</p>
              <p className="mt-1 text-2xl font-extrabold text-navy-900 tabular-nums break-all">
                {lcmTooLarge ? t({ en: "Too large", od: "ବହୁତ ବଡ଼" }) : lcmValue}
              </p>
            </div>
          </div>
          <div>
            <p className="font-semibold text-navy-900">{t({ en: "Prime factorisation", od: "ମୌଳିକ ଗୁଣନୀୟକୀକରଣ" })}</p>
            <ul className="mt-2 space-y-1 font-mono text-sm text-navy-800">
              {nums.map((value, index) => (
                <li key={`${value}-${index}`}>
                  {value} = {value === 1 ? "1" : formatFactorisation(primeFactors(value))}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-semibold text-navy-900">
              {t({ en: `Euclid's method for ${nums[0]} and ${nums[1]}`, od: `${nums[0]} ଓ ${nums[1]} ପାଇଁ ଇଉକ୍ଲିଡ୍ ପଦ୍ଧତି` })}
            </p>
            <ul className="mt-2 space-y-1 font-mono text-sm text-navy-800">
              {euclidSteps(nums[0], nums[1]).map((step) => (
                <li key={`${step.a}-${step.b}`}>
                  {step.a} = {step.b} × {step.q} + {step.r}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-navy-600">
              {t({
                en: "Divide, then repeat with the divisor and remainder. The last non-zero remainder is the HCF.",
                od: "ଭାଗ କରନ୍ତୁ, ତାପରେ ଭାଜକ ଓ ଭାଗଶେଷ ନେଇ ପୁନରାବୃତ୍ତି କରନ୍ତୁ। ଶେଷ ଅଶୂନ୍ୟ ଭାଗଶେଷ ଗ.ସା.ଗୁ.।",
              })}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function FibonacciTool() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [count, setCount] = useState(12);
  const terms = fibonacci(count);
  const max = Math.max(...terms, 1);
  const last = terms[terms.length - 1];
  const prev = terms[terms.length - 2];

  return (
    <div>
      <RangeField label={t({ en: "Number of terms", od: "ପଦ ସଂଖ୍ୟା" })} value={count} min={3} max={MAX_FIB_TERMS} onChange={setCount} />
      <div className="mt-4 flex items-end gap-1 h-40" role="img" aria-label={terms.join(", ")}>
        {terms.map((term, index) => (
          <div
            key={index}
            className="flex-1 rounded-t bg-gold-500 min-h-[2px]"
            style={{ height: `${(term / max) * 100}%` }}
            title={`F${index} = ${term}`}
          />
        ))}
      </div>
      <p className="mt-3 font-mono text-sm text-navy-800 break-words">{terms.join(", ")}</p>
      <p className="mt-3 text-sm sm:text-base text-navy-700 leading-relaxed">
        {t({
          en: "Each term is the sum of the two before it. The ratio of neighbouring terms approaches the golden ratio φ ≈ 1.618.",
          od: "ପ୍ରତ୍ୟେକ ପଦ ପୂର୍ବର ଦୁଇ ପଦର ସମଷ୍ଟି। ପାଖାପାଖି ପଦର ଅନୁପାତ ସ୍ୱର୍ଣ୍ଣ ଅନୁପାତ φ ≈ 1.618 ଆଡ଼କୁ ଯାଏ।",
        })}
      </p>
      {prev > 0 && (
        <p className="mt-2 font-mono text-sm text-navy-900">
          {last} ÷ {prev} ≈ {(last / prev).toFixed(6)}
        </p>
      )}
    </div>
  );
}

export default function NumberExplorer() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [tool, setTool] = useState<Tool>("prime");

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-4 space-y-3">
        <Segmented
          label={t({ en: "Number tool", od: "ସଂଖ୍ୟା ଉପକରଣ" })}
          value={tool}
          onChange={setTool}
          options={[
            { id: "prime", label: t({ en: "Prime check", od: "ମୌଳିକ ଯାଞ୍ଚ" }) },
            { id: "factors", label: t({ en: "Factors & multiples", od: "ଗୁଣନୀୟକ ଓ ଗୁଣିତକ" }) },
            { id: "hcf", label: t({ en: "HCF & LCM", od: "ଗ.ସା.ଗୁ. ଓ ଲ.ସା.ଗୁ." }) },
            { id: "fibonacci", label: t({ en: "Fibonacci", od: "ଫିବୋନାଚି" }) },
          ]}
        />
      </div>
      <div className="lg:col-span-8 card p-5 sm:p-6">
        {tool === "prime" && <PrimeTool />}
        {tool === "factors" && <FactorsTool />}
        {tool === "hcf" && <HcfTool />}
        {tool === "fibonacci" && <FibonacciTool />}
      </div>
    </div>
  );
}
