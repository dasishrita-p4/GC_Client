import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { tx, type Copy } from "../../lib/text";
import { fmt, polynomial } from "../../lib/math/format";
import { RangeField } from "../learn/RangeField";
import { Segmented } from "../learn/Segmented";

type Mode = "linear" | "quadratic" | "trig";
type TrigFn = "sin" | "cos" | "tan";

const RANGE = 10;
const SIZE = 400;
const UNIT = SIZE / (RANGE * 2);

const defaults = {
  linear: { m: 1, c: 0 },
  quadratic: { a: 1, b: 0, c: 0 },
  trig: { fn: "sin" as TrigFn, A: 2, B: 1, C: 0, D: 0 },
};

function toSvg(x: number, y: number) {
  return [SIZE / 2 + x * UNIT, SIZE / 2 - y * UNIT] as const;
}

function buildPath(f: (x: number) => number) {
  const samples = 600;
  let d = "";
  let prev: number | null = null;
  for (let i = 0; i <= samples; i += 1) {
    const x = -RANGE + (2 * RANGE * i) / samples;
    const y = f(x);
    const valid = Number.isFinite(y) && Math.abs(y) < RANGE * 3;
    const jump = prev !== null && Math.abs(y - prev) > RANGE * 2;
    if (!valid) {
      prev = null;
      continue;
    }
    const [sx, sy] = toSvg(x, y);
    d += `${prev === null || jump ? "M" : "L"}${sx.toFixed(1)},${sy.toFixed(1)} `;
    prev = y;
  }
  return d;
}

export default function GraphVisualizer() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [mode, setMode] = useState<Mode>("linear");
  const [linear, setLinear] = useState(defaults.linear);
  const [quad, setQuad] = useState(defaults.quadratic);
  const [trig, setTrig] = useState(defaults.trig);

  const reset = () => {
    if (mode === "linear") setLinear(defaults.linear);
    if (mode === "quadratic") setQuad(defaults.quadratic);
    if (mode === "trig") setTrig(defaults.trig);
  };

  const { equation, path, notes } = (() => {
    if (mode === "linear") {
      const { m, c } = linear;
      const notesList: string[] = [
        m === 0
          ? t({ en: "Slope 0: the line is flat.", od: "ପ୍ରବଣତା 0: ରେଖା ସମତଳ।" })
          : t({
              en: `Slope ${fmt(m)}: for every 1 step right, the line goes ${m > 0 ? "up" : "down"} ${fmt(Math.abs(m))}.`,
              od: `ପ୍ରବଣତା ${fmt(m)}: ଡାହାଣକୁ 1 ପାଦ ଗଲେ ରେଖା ${fmt(Math.abs(m))} ${m > 0 ? "ଉପରକୁ" : "ତଳକୁ"} ଯାଏ।`,
            }),
        t({ en: `It cuts the y-axis at (0, ${fmt(c)}).`, od: `ଏହା y-ଅକ୍ଷକୁ (0, ${fmt(c)}) ରେ କାଟେ।` }),
        m === 0
          ? c === 0
            ? t({ en: "It lies on the x-axis.", od: "ଏହା x-ଅକ୍ଷ ଉପରେ।" })
            : t({ en: "It never meets the x-axis.", od: "ଏହା x-ଅକ୍ଷକୁ କେବେ ଛୁଏଁ ନାହିଁ।" })
          : t({ en: `It cuts the x-axis at (${fmt(-c / m)}, 0).`, od: `ଏହା x-ଅକ୍ଷକୁ (${fmt(-c / m)}, 0) ରେ କାଟେ।` }),
      ];
      return {
        equation: `y = ${polynomial([{ coef: m, symbol: "x" }, { coef: c, symbol: "" }])}`,
        path: buildPath((x) => m * x + c),
        notes: notesList,
      };
    }

    if (mode === "quadratic") {
      const { a, b, c } = quad;
      const eq = `y = ${polynomial([{ coef: a, symbol: "x²" }, { coef: b, symbol: "x" }, { coef: c, symbol: "" }])}`;
      if (a === 0) {
        return {
          equation: eq,
          path: buildPath((x) => b * x + c),
          notes: [t({ en: "With a = 0 there is no x² term, so the graph becomes a straight line.", od: "a = 0 ହେଲେ x² ପଦ ନାହିଁ, ତେଣୁ ଲେଖ ସରଳ ରେଖା ହୁଏ।" })],
        };
      }
      const h = -b / (2 * a);
      const k = a * h * h + b * h + c;
      const disc = b * b - 4 * a * c;
      let rootNote: string;
      if (disc > 0) {
        const r1 = (-b - Math.sqrt(disc)) / (2 * a);
        const r2 = (-b + Math.sqrt(disc)) / (2 * a);
        rootNote = t({
          en: `D = b² − 4ac = ${fmt(disc)} > 0, so it crosses the x-axis twice: x = ${fmt(Math.min(r1, r2))} and x = ${fmt(Math.max(r1, r2))}.`,
          od: `D = b² − 4ac = ${fmt(disc)} > 0, ତେଣୁ ଏହା x-ଅକ୍ଷକୁ ଦୁଇଥର କାଟେ: x = ${fmt(Math.min(r1, r2))} ଓ x = ${fmt(Math.max(r1, r2))}।`,
        });
      } else if (disc === 0) {
        rootNote = t({
          en: `D = 0, so it just touches the x-axis at x = ${fmt(h)}.`,
          od: `D = 0, ତେଣୁ ଏହା x-ଅକ୍ଷକୁ x = ${fmt(h)} ରେ କେବଳ ଛୁଏଁ।`,
        });
      } else {
        rootNote = t({
          en: `D = ${fmt(disc)} < 0, so it never meets the x-axis (no real roots).`,
          od: `D = ${fmt(disc)} < 0, ତେଣୁ ଏହା x-ଅକ୍ଷକୁ ଛୁଏଁ ନାହିଁ (ବାସ୍ତବ ମୂଳ ନାହିଁ)।`,
        });
      }
      return {
        equation: eq,
        path: buildPath((x) => a * x * x + b * x + c),
        notes: [
          a > 0
            ? t({ en: "a > 0, so the parabola opens upward.", od: "a > 0, ତେଣୁ ପରାବଳୟ ଉପରକୁ ଖୋଲେ।" })
            : t({ en: "a < 0, so the parabola opens downward.", od: "a < 0, ତେଣୁ ପରାବଳୟ ତଳକୁ ଖୋଲେ।" }),
          t({ en: `Vertex (turning point): (${fmt(h)}, ${fmt(k)}).`, od: `ଶୀର୍ଷବିନ୍ଦୁ: (${fmt(h)}, ${fmt(k)})।` }),
          rootNote,
        ],
      };
    }

    const { fn, A, B, C, D } = trig;
    const f = (x: number) => A * Math[fn](B * x + C) + D;
    const inner = polynomial([{ coef: B, symbol: "x" }, { coef: C, symbol: "" }]);
    const head = A === 1 ? "" : A === -1 ? "−" : `${fmt(A)} `;
    const tail = D === 0 ? "" : D > 0 ? ` + ${fmt(D)}` : ` − ${fmt(Math.abs(D))}`;
    const period = fn === "tan" ? Math.PI / B : (2 * Math.PI) / B;
    const notesList = [
      fn === "tan"
        ? t({ en: "tan has no amplitude; it shoots up near its vertical asymptotes.", od: "tan ର ବିସ୍ତାର ନାହିଁ; ଉଲମ୍ବ ଅସୀମସ୍ପର୍ଶୀ ପାଖରେ ଏହା ଅସୀମକୁ ଯାଏ।" })
        : t({ en: `Amplitude |A| = ${fmt(Math.abs(A))}: the wave rises and falls this far from its middle line.`, od: `ବିସ୍ତାର |A| = ${fmt(Math.abs(A))}: ମଧ୍ୟରେଖାରୁ ତରଙ୍ଗ ଏତିକି ଉପର-ତଳ ହୁଏ।` }),
      t({
        en: `Period = ${fn === "tan" ? "π" : "2π"} ÷ B ≈ ${fmt(period)}: the pattern repeats after this distance.`,
        od: `ପର୍ଯ୍ୟାୟ = ${fn === "tan" ? "π" : "2π"} ÷ B ≈ ${fmt(period)}: ଏତିକି ଦୂରତା ପରେ ଢାଞ୍ଚା ପୁନରାବୃତ୍ତି ହୁଏ।`,
      }),
      t({ en: `Phase shift −C ÷ B = ${fmt(-C / B)}; middle line y = ${fmt(D)}.`, od: `ଦଶା ବିଚ୍ୟୁତି −C ÷ B = ${fmt(-C / B)}; ମଧ୍ୟରେଖା y = ${fmt(D)}।` }),
    ];
    return {
      equation: `y = ${head}${fn}(${inner})${tail}`,
      path: buildPath(f),
      notes: notesList,
    };
  })();

  const gridLines = Array.from({ length: RANGE * 2 + 1 }, (_, i) => i - RANGE);

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7">
        <div className="card p-3 sm:p-4">
          <svg
            viewBox={`0 0 ${SIZE} ${SIZE}`}
            className="w-full h-auto max-h-[460px] text-navy-900"
            role="img"
            aria-label={`${t({ en: "Graph of", od: "ଲେଖ" })} ${equation}`}
          >
            <defs>
              <clipPath id="graph-clip">
                <rect x="0" y="0" width={SIZE} height={SIZE} />
              </clipPath>
            </defs>
            {gridLines.map((n) => (
              <g key={n}>
                <line className="lab-grid" x1={toSvg(n, 0)[0]} y1="0" x2={toSvg(n, 0)[0]} y2={SIZE} />
                <line className="lab-grid" x1="0" y1={toSvg(0, n)[1]} x2={SIZE} y2={toSvg(0, n)[1]} />
              </g>
            ))}
            <line className="lab-axis" x1="0" y1={SIZE / 2} x2={SIZE} y2={SIZE / 2} />
            <line className="lab-axis" x1={SIZE / 2} y1="0" x2={SIZE / 2} y2={SIZE} />
            {[-10, -5, 5, 10].map((n) => (
              <g key={`label-${n}`} className="lab-label" fontSize="10">
                <text x={toSvg(n, 0)[0]} y={SIZE / 2 + 13} textAnchor="middle">
                  {n}
                </text>
                <text x={SIZE / 2 + 5} y={toSvg(0, n)[1] + 3}>
                  {n}
                </text>
              </g>
            ))}
            <path d={path} clipPath="url(#graph-clip)" fill="none" className="lab-curve" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <Segmented
          label={t({ en: "Equation type", od: "ସମୀକରଣ ପ୍ରକାର" })}
          value={mode}
          onChange={setMode}
          options={[
            { id: "linear", label: t({ en: "Linear", od: "ରୈଖିକ" }) },
            { id: "quadratic", label: t({ en: "Quadratic", od: "ଦ୍ୱିଘାତ" }) },
            { id: "trig", label: t({ en: "Trigonometric", od: "ତ୍ରିକୋଣମିତିକ" }) },
          ]}
        />

        <p className="rounded-2xl bg-navy-900 text-white px-4 py-3 font-mono text-lg sm:text-xl" aria-live="polite">
          {equation}
        </p>

        <div className="space-y-4">
          {mode === "linear" && (
            <>
              <RangeField label={t({ en: "Slope m", od: "ପ୍ରବଣତା m" })} value={linear.m} min={-5} max={5} step={0.5} onChange={(m) => setLinear({ ...linear, m })} />
              <RangeField label={t({ en: "Intercept c", od: "ଛେଦକ c" })} value={linear.c} min={-10} max={10} step={1} onChange={(c) => setLinear({ ...linear, c })} />
            </>
          )}
          {mode === "quadratic" && (
            <>
              <RangeField label="a" value={quad.a} min={-3} max={3} step={0.5} onChange={(a) => setQuad({ ...quad, a })} />
              <RangeField label="b" value={quad.b} min={-10} max={10} step={1} onChange={(b) => setQuad({ ...quad, b })} />
              <RangeField label="c" value={quad.c} min={-10} max={10} step={1} onChange={(c) => setQuad({ ...quad, c })} />
            </>
          )}
          {mode === "trig" && (
            <>
              <Segmented
                size="sm"
                label={t({ en: "Function", od: "ଫଳନ" })}
                value={trig.fn}
                onChange={(fn) => setTrig({ ...trig, fn })}
                options={[
                  { id: "sin", label: "sin" },
                  { id: "cos", label: "cos" },
                  { id: "tan", label: "tan" },
                ]}
              />
              <RangeField label={t({ en: "A (amplitude)", od: "A (ବିସ୍ତାର)" })} value={trig.A} min={-5} max={5} step={0.5} onChange={(A) => setTrig({ ...trig, A })} />
              <RangeField label={t({ en: "B (frequency)", od: "B (ଆବୃତ୍ତି)" })} value={trig.B} min={0.5} max={4} step={0.5} onChange={(B) => setTrig({ ...trig, B })} />
              <RangeField label={t({ en: "C (shift)", od: "C (ବିଚ୍ୟୁତି)" })} value={trig.C} min={-3} max={3} step={0.5} onChange={(C) => setTrig({ ...trig, C })} />
              <RangeField label={t({ en: "D (middle line)", od: "D (ମଧ୍ୟରେଖା)" })} value={trig.D} min={-5} max={5} step={1} onChange={(D) => setTrig({ ...trig, D })} />
            </>
          )}
        </div>

        <ul className="space-y-2 text-sm sm:text-base text-navy-700 leading-relaxed" aria-live="polite">
          {notes.map((note) => (
            <li key={note} className="flex gap-2">
              <span className="mt-2 w-1.5 h-1.5 rounded-full bg-gold-600 shrink-0" />
              <span>{note}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900 hover:border-navy-400 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          {t({ en: "Reset", od: "ପୁନଃ ସେଟ୍" })}
        </button>
      </div>
    </div>
  );
}
