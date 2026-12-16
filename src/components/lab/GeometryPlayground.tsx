import { useState, type ReactNode } from "react";
import { RotateCcw } from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import { tx, type Copy } from "../../lib/text";
import { fmt } from "../../lib/math/format";
import { RangeField } from "../learn/RangeField";
import { Segmented } from "../learn/Segmented";

type Shape = "triangle" | "circle" | "rectangle";

const W = 360;
const H = 260;
const PAD = 30;

const defaults = {
  triangle: { a: 6, b: 5, C: 60 },
  circle: { r: 5 },
  rectangle: { l: 8, w: 5 },
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-navy-50 border border-navy-100 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-navy-600">{label}</p>
      <p className="mt-1 text-xl font-extrabold text-navy-900 tabular-nums">{value}</p>
    </div>
  );
}

export default function GeometryPlayground() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [shape, setShape] = useState<Shape>("triangle");
  const [tri, setTri] = useState(defaults.triangle);
  const [circle, setCircle] = useState(defaults.circle);
  const [rect, setRect] = useState(defaults.rectangle);

  const reset = () => {
    if (shape === "triangle") setTri(defaults.triangle);
    if (shape === "circle") setCircle(defaults.circle);
    if (shape === "rectangle") setRect(defaults.rectangle);
  };

  let drawing: ReactNode;
  let stats: { label: string; value: string }[];
  let formulaLines: string[];
  let explanation: string;

  if (shape === "triangle") {
    const { a, b, C } = tri;
    const rad = (C * Math.PI) / 180;
    const c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(rad));
    const area = 0.5 * a * b * Math.sin(rad);
    const angleA = (Math.acos(Math.min(1, Math.max(-1, (b * b + c * c - a * a) / (2 * b * c)))) * 180) / Math.PI;
    const angleB = 180 - C - angleA;

    const pts = [
      { x: 0, y: 0 },
      { x: a, y: 0 },
      { x: b * Math.cos(rad), y: b * Math.sin(rad) },
    ];
    const minX = Math.min(...pts.map((p) => p.x));
    const maxX = Math.max(...pts.map((p) => p.x));
    const maxY = Math.max(...pts.map((p) => p.y));
    const scale = Math.min((W - PAD * 2) / (maxX - minX), (H - PAD * 2) / maxY);
    const offsetX = (W - (maxX - minX) * scale) / 2 - minX * scale;
    const map = (p: { x: number; y: number }) => ({ x: offsetX + p.x * scale, y: H - PAD - p.y * scale });
    const [pc, pb, pa] = pts.map(map);

    drawing = (
      <>
        <polygon points={`${pc.x},${pc.y} ${pb.x},${pb.y} ${pa.x},${pa.y}`} className="lab-shape" strokeWidth="2.5" />
        <g className="lab-label" fontSize="13" fontWeight="600">
          <text x={pc.x - 14} y={pc.y + 16}>C</text>
          <text x={pb.x + 6} y={pb.y + 16}>B</text>
          <text x={pa.x - 4} y={pa.y - 8}>A</text>
          <text x={(pc.x + pb.x) / 2} y={pc.y + 18} textAnchor="middle">a = {a}</text>
          <text x={(pc.x + pa.x) / 2 - 10} y={(pc.y + pa.y) / 2} textAnchor="end">b = {b}</text>
          <text x={(pb.x + pa.x) / 2 + 10} y={(pb.y + pa.y) / 2}>c ≈ {fmt(c)}</text>
        </g>
      </>
    );
    stats = [
      { label: t({ en: "Area", od: "କ୍ଷେତ୍ରଫଳ" }), value: fmt(area) },
      { label: t({ en: "Perimeter", od: "ପରିସୀମା" }), value: fmt(a + b + c) },
      { label: t({ en: "Side c", od: "ବାହୁ c" }), value: fmt(c) },
      { label: t({ en: "Angles A, B", od: "କୋଣ A, B" }), value: `${fmt(angleA, 1)}°, ${fmt(angleB, 1)}°` },
    ];
    formulaLines = ["Area = ½ · a · b · sin C", "c² = a² + b² − 2ab · cos C", "A + B + C = 180°"];
    explanation = t({
      en: "Two sides and the angle between them fix the whole triangle. Widen angle C and side c grows; at 90° the cosine term vanishes and you get Pythagoras.",
      od: "ଦୁଇ ବାହୁ ଓ ମଝିର କୋଣ ପୂରା ତ୍ରିଭୁଜ ସ୍ଥିର କରେ। C ବଢ଼ାଇଲେ c ବଢ଼େ; 90° ରେ cos ପଦ ଲୋପ ପାଏ ଓ ପିଥାଗୋରାସ୍ ମିଳେ।",
    });
  } else if (shape === "circle") {
    const { r } = circle;
    const maxR = 10;
    const scale = (H - PAD * 2) / (2 * maxR);
    const cx = W / 2;
    const cy = H / 2;
    const pr = r * scale;
    drawing = (
      <>
        <circle cx={cx} cy={cy} r={pr} className="lab-shape" strokeWidth="2.5" />
        <line x1={cx} y1={cy} x2={cx + pr} y2={cy} className="lab-curve" strokeWidth="2" />
        <circle cx={cx} cy={cy} r="3" className="lab-dot" />
        <text x={cx + pr / 2} y={cy - 8} textAnchor="middle" className="lab-label" fontSize="13" fontWeight="600">
          r = {r}
        </text>
      </>
    );
    stats = [
      { label: t({ en: "Area", od: "କ୍ଷେତ୍ରଫଳ" }), value: fmt(Math.PI * r * r) },
      { label: t({ en: "Circumference", od: "ପରିଧି" }), value: fmt(2 * Math.PI * r) },
      { label: t({ en: "Diameter", od: "ବ୍ୟାସ" }), value: fmt(2 * r) },
      { label: t({ en: "Radius", od: "ବ୍ୟାସାର୍ଦ୍ଧ" }), value: fmt(r) },
    ];
    formulaLines = ["Area = πr²", "Circumference = 2πr", "d = 2r"];
    explanation = t({
      en: "Double the radius and the circumference doubles, but the area becomes four times larger, because r is squared.",
      od: "ବ୍ୟାସାର୍ଦ୍ଧ ଦୁଇଗୁଣ କଲେ ପରିଧି ଦୁଇଗୁଣ ହୁଏ, କିନ୍ତୁ କ୍ଷେତ୍ରଫଳ ଚାରିଗୁଣ, କାରଣ r ର ବର୍ଗ ହୁଏ।",
    });
  } else {
    const { l, w } = rect;
    const scale = Math.min((W - PAD * 2) / 12, (H - PAD * 2) / 10);
    const pw = l * scale;
    const ph = w * scale;
    const x = (W - pw) / 2;
    const y = (H - ph) / 2;
    drawing = (
      <>
        <rect x={x} y={y} width={pw} height={ph} className="lab-shape" strokeWidth="2.5" />
        <line x1={x} y1={y + ph} x2={x + pw} y2={y} className="lab-curve" strokeWidth="1.5" strokeDasharray="5 4" />
        <g className="lab-label" fontSize="13" fontWeight="600">
          <text x={x + pw / 2} y={y + ph + 18} textAnchor="middle">l = {l}</text>
          <text x={x - 8} y={y + ph / 2} textAnchor="end">w = {w}</text>
        </g>
      </>
    );
    stats = [
      { label: t({ en: "Area", od: "କ୍ଷେତ୍ରଫଳ" }), value: fmt(l * w) },
      { label: t({ en: "Perimeter", od: "ପରିସୀମା" }), value: fmt(2 * (l + w)) },
      { label: t({ en: "Diagonal", od: "କର୍ଣ୍ଣ" }), value: fmt(Math.sqrt(l * l + w * w)) },
      { label: t({ en: "Shape", od: "ଆକାର" }), value: l === w ? t({ en: "Square", od: "ବର୍ଗ" }) : t({ en: "Rectangle", od: "ଆୟତକ୍ଷେତ୍ର" }) },
    ];
    formulaLines = ["Area = l × w", "Perimeter = 2(l + w)", "Diagonal = √(l² + w²)"];
    explanation = t({
      en: "The diagonal splits the rectangle into two right triangles, so its length comes from Pythagoras. When l = w the rectangle is a square.",
      od: "କର୍ଣ୍ଣ ଆୟତକ୍ଷେତ୍ରକୁ ଦୁଇଟି ସମକୋଣୀ ତ୍ରିଭୁଜରେ ଭାଗ କରେ, ତେଣୁ ଏହାର ଦୈର୍ଘ୍ୟ ପିଥାଗୋରାସ୍‌ରୁ ମିଳେ। l = w ହେଲେ ଏହା ବର୍ଗ।",
    });
  }

  return (
    <div className="grid lg:grid-cols-12 gap-6 items-start">
      <div className="lg:col-span-7 space-y-4">
        <div className="card p-3 sm:p-4">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto max-h-[380px]" role="img" aria-label={t({ en: "Shape drawing", od: "ଆକାର ଚିତ୍ର" })}>
            {drawing}
          </svg>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <Segmented
          label={t({ en: "Shape", od: "ଆକାର" })}
          value={shape}
          onChange={setShape}
          options={[
            { id: "triangle", label: t({ en: "Triangle", od: "ତ୍ରିଭୁଜ" }) },
            { id: "circle", label: t({ en: "Circle", od: "ବୃତ୍ତ" }) },
            { id: "rectangle", label: t({ en: "Rectangle", od: "ଆୟତକ୍ଷେତ୍ର" }) },
          ]}
        />

        <div className="space-y-4">
          {shape === "triangle" && (
            <>
              <RangeField label={t({ en: "Side a", od: "ବାହୁ a" })} value={tri.a} min={1} max={10} onChange={(a) => setTri({ ...tri, a })} />
              <RangeField label={t({ en: "Side b", od: "ବାହୁ b" })} value={tri.b} min={1} max={10} onChange={(b) => setTri({ ...tri, b })} />
              <RangeField label={t({ en: "Angle C", od: "କୋଣ C" })} value={tri.C} min={10} max={170} step={5} unit="°" onChange={(C) => setTri({ ...tri, C })} />
            </>
          )}
          {shape === "circle" && (
            <RangeField label={t({ en: "Radius r", od: "ବ୍ୟାସାର୍ଦ୍ଧ r" })} value={circle.r} min={1} max={10} step={0.5} onChange={(r) => setCircle({ r })} />
          )}
          {shape === "rectangle" && (
            <>
              <RangeField label={t({ en: "Length l", od: "ଦୈର୍ଘ୍ୟ l" })} value={rect.l} min={1} max={12} onChange={(l) => setRect({ ...rect, l })} />
              <RangeField label={t({ en: "Width w", od: "ପ୍ରସ୍ଥ w" })} value={rect.w} min={1} max={10} onChange={(w) => setRect({ ...rect, w })} />
            </>
          )}
        </div>

        <div className="rounded-2xl bg-navy-900 text-white p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gold-400">{t({ en: "Formulas", od: "ସୂତ୍ର" })}</p>
          <ul className="mt-2 space-y-1 font-mono text-sm sm:text-base">
            {formulaLines.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <p className="text-sm sm:text-base text-navy-700 leading-relaxed">{explanation}</p>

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
