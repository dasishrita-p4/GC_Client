import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Bookmark, BookmarkCheck, Check, Copy as CopyIcon, Printer, Search } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/learn/PageHeader";
import { Segmented } from "../components/learn/Segmented";
import { useStoredState } from "../hooks/useStoredState";
import { classGroups, labelOf, mathTopics, type ClassGroup, type MathTopic } from "../data/learning";
import { formulas, type Formula } from "../data/formulas";
import { isStringArray } from "../lib/storage";
import { tx, type Copy } from "../lib/text";
import { cn } from "../lib/utils";

const BOOKMARK_KEY = "gc_formula_bookmarks_v1";

async function copyText(text: string) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("copy failed");
}

function FormulaCard({
  formula,
  bookmarked,
  onToggle,
}: {
  formula: Formula;
  bookmarked: boolean;
  onToggle: () => void;
}) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [copyState, setCopyState] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await copyText(formula.expression);
      setCopyState("done");
    } catch {
      setCopyState("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopyState("idle"), 2000);
  };

  return (
    <article className="card formula-card p-5 flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-navy-950">{t(formula.title)}</h3>
        <div className="flex gap-1 print:hidden">
          <button
            type="button"
            onClick={copy}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-navy-700 hover:bg-navy-50 cursor-pointer"
            aria-label={t({ en: `Copy formula: ${formula.title.en}`, od: `ସୂତ୍ର କପି କରନ୍ତୁ: ${formula.title.od}` })}
          >
            {copyState === "done" ? <Check className="w-4 h-4 text-emerald-700" /> : <CopyIcon className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={bookmarked}
            className="w-9 h-9 rounded-full inline-flex items-center justify-center text-navy-700 hover:bg-navy-50 cursor-pointer"
            aria-label={bookmarked ? t({ en: "Remove bookmark", od: "ବୁକମାର୍କ ହଟାନ୍ତୁ" }) : t({ en: "Bookmark formula", od: "ସୂତ୍ର ବୁକମାର୍କ କରନ୍ତୁ" })}
          >
            {bookmarked ? <BookmarkCheck className="w-4 h-4 text-gold-700" /> : <Bookmark className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <p className="mt-3 rounded-xl bg-navy-900 text-white px-4 py-3 font-mono text-base sm:text-lg leading-relaxed formula-expression">{formula.expression}</p>
      <p className="mt-3 text-sm sm:text-base text-navy-700 leading-relaxed">{t(formula.explanation)}</p>
      <p className="mt-3 text-sm text-navy-800">
        <span className="font-semibold">{t({ en: "Example", od: "ଉଦାହରଣ" })}: </span>
        <span className="font-mono">{t(formula.example)}</span>
      </p>
      <p className="mt-auto pt-3 text-xs text-navy-600">{formula.groups.map((g) => t(labelOf(classGroups, g))).join(" · ")}</p>
      <p className="sr-only" aria-live="polite">
        {copyState === "done" ? t({ en: "Copied", od: "କପି ହେଲା" }) : copyState === "failed" ? t({ en: "Copy failed", od: "କପି ବିଫଳ" }) : ""}
      </p>
    </article>
  );
}

export function FormulaLibraryPage() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [query, setQuery] = useState("");
  // The resources page links here with ?class=<group> or ?saved=1.
  const [searchParams] = useSearchParams();
  const [group, setGroup] = useState<ClassGroup | "all">(() => {
    const requested = searchParams.get("class");
    return classGroups.find((item) => item.id === requested)?.id ?? "all";
  });
  const [topic, setTopic] = useState<MathTopic | "all">("all");
  const [savedOnly, setSavedOnly] = useState(() => searchParams.get("saved") === "1");
  const [bookmarks, setBookmarks] = useStoredState<string[]>(BOOKMARK_KEY, [], isStringArray);

  const needle = query.trim().toLowerCase();
  const visible = formulas.filter((formula) => {
    if (group !== "all" && !formula.groups.includes(group)) return false;
    if (topic !== "all" && formula.topic !== topic) return false;
    if (savedOnly && !bookmarks.includes(formula.id)) return false;
    if (!needle) return true;
    const haystack = [formula.title.en, formula.title.od, formula.expression, formula.explanation.en, formula.explanation.od].join(" ").toLowerCase();
    return haystack.includes(needle);
  });

  const grouped = mathTopics
    .map((item) => ({ topic: item, items: visible.filter((formula) => formula.topic === item.id) }))
    .filter((section) => section.items.length > 0);

  const toggle = (id: string) => {
    setBookmarks((list) => (list.includes(id) ? list.filter((item) => item !== id) : [...list, id]));
  };

  const clearFilters = () => {
    setQuery("");
    setGroup("all");
    setTopic("all");
    setSavedOnly(false);
  };

  return (
    <div className="pt-24 sm:pt-28 pb-16 print:pt-0">
      <Seo
        title={t({ en: "Maths Formula Library | Ganita Chatasali", od: "ଗଣିତ ସୂତ୍ର ସଂଗ୍ରହ | ଗଣିତ ଚଟଶାଳୀ" })}
        description="Searchable mathematics formulas for Classes 5 to 12 and graduate students: algebra, geometry, trigonometry, mensuration, statistics, coordinate geometry and calculus, with examples."
      />
      <div className="shell">
        <PageHeader
          eyebrow={t({ en: "Formula library", od: "ସୂତ୍ର ସଂଗ୍ରହ" })}
          title={t({ en: "Mathematics formulas", od: "ଗଣିତ ସୂତ୍ର" })}
          intro={t({
            en: "Search by name, filter by class or topic, save the ones you need, and print a clean revision sheet.",
            od: "ନାମରେ ଖୋଜନ୍ତୁ, କକ୍ଷା ବା ବିଷୟ ଅନୁଯାୟୀ ଛାଣନ୍ତୁ, ଦରକାରୀ ସୂତ୍ର ସଞ୍ଚୟ କରନ୍ତୁ ଓ ସଫା ପୁନରାବୃତ୍ତି ପତ୍ର ପ୍ରିଣ୍ଟ କରନ୍ତୁ।",
          })}
        >
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-navy-900 text-white text-sm font-semibold cursor-pointer shrink-0"
          >
            <Printer className="w-4 h-4" />
            {t({ en: "Print formula sheet", od: "ସୂତ୍ର ପତ୍ର ପ୍ରିଣ୍ଟ କରନ୍ତୁ" })}
          </button>
        </PageHeader>

        <p className="hidden print:block text-2xl font-bold">Ganita Chatasali — {t({ en: "Formula sheet", od: "ସୂତ୍ର ପତ୍ର" })}</p>

        <div className="mt-8 card p-4 sm:p-5 space-y-4 print:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy-500" aria-hidden="true" />
            <label htmlFor="formula-search" className="sr-only">
              {t({ en: "Search formulas", od: "ସୂତ୍ର ଖୋଜନ୍ତୁ" })}
            </label>
            <input
              id="formula-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t({ en: "Search, e.g. circle, sin, area", od: "ଖୋଜନ୍ତୁ, ଯେପରି ବୃତ୍ତ, sin, କ୍ଷେତ୍ରଫଳ" })}
              className="field"
              style={{ paddingLeft: "2.25rem" }}
            />
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-6">
            <Segmented
              size="sm"
              label={t({ en: "Class", od: "କକ୍ଷା" })}
              value={group}
              onChange={setGroup}
              options={[{ id: "all" as const, label: t({ en: "All classes", od: "ସବୁ କକ୍ଷା" }) }, ...classGroups.map((g) => ({ id: g.id, label: t(g.label) }))]}
            />
            <button
              type="button"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((value) => !value)}
              className={cn(
                "inline-flex items-center gap-2 h-9 px-3 rounded-full border text-xs sm:text-sm font-semibold cursor-pointer self-start",
                savedOnly ? "bg-gold-500 border-gold-500 text-navy-950" : "bg-white border-slate-300 text-navy-800",
              )}
            >
              <BookmarkCheck className="w-4 h-4" />
              {t({ en: "Bookmarked", od: "ବୁକମାର୍କ" })} ({bookmarks.length})
            </button>
          </div>
          <Segmented
            size="sm"
            label={t({ en: "Topic", od: "ବିଷୟ" })}
            value={topic}
            onChange={setTopic}
            options={[{ id: "all" as const, label: t({ en: "All topics", od: "ସବୁ ବିଷୟ" }) }, ...mathTopics.map((item) => ({ id: item.id, label: t(item.label) }))]}
          />
        </div>

        <p className="mt-5 text-sm text-navy-600 print:hidden" aria-live="polite">
          {t({ en: `${visible.length} formulas`, od: `${visible.length} ଟି ସୂତ୍ର` })}
        </p>

        {grouped.length === 0 ? (
          <div className="mt-4 card p-8 text-center">
            <p className="font-semibold text-navy-900">
              {savedOnly && bookmarks.length === 0
                ? t({ en: "You have not bookmarked any formulas yet.", od: "ଆପଣ ଏପର୍ଯ୍ୟନ୍ତ କୌଣସି ସୂତ୍ର ବୁକମାର୍କ କରିନାହାଁନ୍ତି।" })
                : t({ en: "No formulas match these filters.", od: "ଏହି ଫିଲ୍ଟରରେ କୌଣସି ସୂତ୍ର ମେଳ ଖାଉନାହିଁ।" })}
            </p>
            <button type="button" onClick={clearFilters} className="mt-4 inline-flex items-center h-10 px-4 rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900 cursor-pointer">
              {t({ en: "Clear filters", od: "ଫିଲ୍ଟର ସଫା କରନ୍ତୁ" })}
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-10">
            {grouped.map((section) => (
              <section key={section.topic.id} aria-labelledby={`topic-${section.topic.id}`} className="formula-section">
                <h2 id={`topic-${section.topic.id}`} className="text-2xl font-extrabold text-navy-900">
                  {t(section.topic.label)}
                </h2>
                <div className="mt-4 grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {section.items.map((formula) => (
                    <FormulaCard key={formula.id} formula={formula} bookmarked={bookmarks.includes(formula.id)} onToggle={() => toggle(formula.id)} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
