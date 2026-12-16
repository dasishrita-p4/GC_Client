import { useState, type ComponentType } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, ExternalLink, FileText, History, ListChecks, MessageCircle, PlayCircle, RotateCcw, Search, Sigma } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Seo } from "../components/Seo";
import { PageHeader } from "../components/learn/PageHeader";
import { Segmented } from "../components/learn/Segmented";
import { classGroups, labelOf, type ClassGroup } from "../data/learning";
import { resourceSubjects, resourceTypes, resources, type Resource, type ResourceSubject, type ResourceType } from "../data/resources";
import { homeHash, whatsappLink } from "../lib/contact";
import { tx, type Copy } from "../lib/text";

const typeIcons: Record<ResourceType, ComponentType<{ className?: string }>> = {
  video: PlayCircle,
  notes: FileText,
  formula: Sigma,
  "sample-paper": ClipboardList,
  "previous-paper": History,
  practice: ListChecks,
  revision: RotateCcw,
};

const actionClass =
  "mt-auto inline-flex items-center justify-center gap-1.5 h-11 rounded-full btn-navy text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2";

function ResourceAction({ resource, label }: { resource: Resource; label: string }) {
  const action = resource.action;
  const content = (
    <>
      {label}
      {action.kind === "external" ? <ExternalLink className="w-4 h-4" aria-hidden="true" /> : <ArrowRight className="w-4 h-4" aria-hidden="true" />}
    </>
  );
  if (action.kind === "route") {
    return (
      <Link to={action.to} className={actionClass}>
        {content}
      </Link>
    );
  }
  if (action.kind === "hash") {
    return (
      <a href={homeHash(action.hash)} className={actionClass}>
        {content}
      </a>
    );
  }
  if (action.kind === "external") {
    return (
      <a href={action.href} target="_blank" rel="noopener noreferrer" className={actionClass}>
        {content}
      </a>
    );
  }
  return (
    <a href={action.href} download className={actionClass}>
      {content}
    </a>
  );
}

function ResourceCard({ resource }: { resource: Resource }) {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const Icon = typeIcons[resource.type];
  const typeLabel = resourceTypes.find((item) => item.id === resource.type)?.label;
  const everyClass = resource.groups.length === classGroups.length;

  return (
    <article className="card p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3">
        <span className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 inline-flex items-center justify-center shrink-0">
          <Icon className="w-5 h-5" />
        </span>
        {typeLabel && <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-navy-50 text-navy-700">{t(typeLabel)}</span>}
      </div>
      <h3 className="mt-4 text-lg font-bold text-navy-950">{t(resource.title)}</h3>
      <p className="mt-2 text-sm text-navy-600 leading-relaxed">{t(resource.description)}</p>
      <p className="mt-3 mb-4 text-xs text-navy-600">
        {everyClass ? t({ en: "All classes", od: "ସବୁ କକ୍ଷା" }) : resource.groups.map((group) => t(labelOf(classGroups, group))).join(" · ")}
      </p>
      <ResourceAction resource={resource} label={t(resource.actionLabel)} />
    </article>
  );
}

export function ResourcesPage() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ResourceType | "all">("all");
  const [group, setGroup] = useState<ClassGroup | "all">("all");
  const [subject, setSubject] = useState<ResourceSubject | "all">("all");

  const needle = query.trim().toLowerCase();
  const visible = resources.filter((resource) => {
    if (type !== "all" && resource.type !== type) return false;
    if (group !== "all" && !resource.groups.includes(group)) return false;
    // Resources that are not tied to one subject (videos) stay visible under every subject.
    if (subject !== "all" && resource.subject !== "general" && resource.subject !== subject) return false;
    if (needle) {
      const text = `${resource.title.en} ${resource.title.od} ${resource.description.en} ${resource.description.od}`.toLowerCase();
      if (!text.includes(needle)) return false;
    }
    return true;
  });

  const filtered = type !== "all" || group !== "all" || subject !== "all" || needle !== "";
  const clear = () => {
    setQuery("");
    setType("all");
    setGroup("all");
    setSubject("all");
  };

  const typeInfo = resourceTypes.find((item) => item.id === type);
  const typeHasNothing = type !== "all" && !resources.some((resource) => resource.type === type);
  const unpublished = resourceTypes.filter((item) => !resources.some((resource) => resource.type === item.id));
  const askMessage = tx(language, {
    en: "Hello, I would like to know whether study notes and question papers are available for my class at Ganita Chatasali.",
    od: "ନମସ୍କାର, ଗଣିତ ଚଟଶାଳୀରେ ମୋ କକ୍ଷା ପାଇଁ ଅଧ୍ୟୟନ ନୋଟ୍ ଓ ପ୍ରଶ୍ନପତ୍ର ଉପଲବ୍ଧ କି ନାହିଁ ଜାଣିବାକୁ ଚାହୁଁଛି।",
  });
  const askButton = (
    <a
      href={whatsappLink(askMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-4 h-4" aria-hidden="true" />
      {t({ en: "Ask on WhatsApp", od: "WhatsApp ରେ ପଚାରନ୍ତୁ" })}
    </a>
  );

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <Seo
        title={t({ en: "Free Learning Resources | Ganita Chatasali", od: "ମାଗଣା ଶିକ୍ଷା ସାମଗ୍ରୀ | ଗଣିତ ଚଟଶାଳୀ" })}
        description="Free video lectures, printable formula sheets and maths practice for Classes 5 to graduate from Ganita Chatasali, Trisulia, Cuttack."
      />
      <div className="shell">
        <PageHeader
          eyebrow={t({ en: "Free resources", od: "ମାଗଣା ସାମଗ୍ରୀ" })}
          title={t({ en: "Learning resources", od: "ଶିକ୍ଷା ସାମଗ୍ରୀ" })}
          intro={t({
            en: "Videos, formula sheets and practice sets in one place. Filter by class, subject or type.",
            od: "ଭିଡିଓ, ସୂତ୍ର ପତ୍ର ଓ ଅଭ୍ୟାସ ସେଟ୍ ଗୋଟିଏ ସ୍ଥାନରେ। କକ୍ଷା, ବିଷୟ କିମ୍ବା ପ୍ରକାର ଅନୁସାରେ ଛାଣନ୍ତୁ।",
          })}
        />

        <div className="mt-8 card p-4 sm:p-5 space-y-4">
          <div>
            <label htmlFor="resource-search" className="sr-only">
              {t({ en: "Search resources", od: "ସାମଗ୍ରୀ ଖୋଜନ୍ତୁ" })}
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-500 pointer-events-none" aria-hidden="true" />
              <input
                id="resource-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="field"
                style={{ paddingLeft: "2.5rem" }}
                placeholder={t({ en: "Search resources", od: "ସାମଗ୍ରୀ ଖୋଜନ୍ତୁ" })}
              />
            </div>
          </div>
          <Segmented<ResourceType | "all">
            label={t({ en: "Resource type", od: "ସାମଗ୍ରୀର ପ୍ରକାର" })}
            size="sm"
            value={type}
            onChange={setType}
            options={[{ id: "all", label: t({ en: "All types", od: "ସବୁ ପ୍ରକାର" }) }, ...resourceTypes.map((item) => ({ id: item.id, label: t(item.label) }))]}
          />
          <div className="grid gap-4 lg:grid-cols-2">
            <Segmented<ClassGroup | "all">
              label={t({ en: "Class", od: "କକ୍ଷା" })}
              size="sm"
              value={group}
              onChange={setGroup}
              options={[{ id: "all", label: t({ en: "All classes", od: "ସବୁ କକ୍ଷା" }) }, ...classGroups.map((item) => ({ id: item.id, label: t(item.label) }))]}
            />
            <Segmented<ResourceSubject | "all">
              label={t({ en: "Subject", od: "ବିଷୟ" })}
              size="sm"
              value={subject}
              onChange={setSubject}
              options={[{ id: "all", label: t({ en: "All subjects", od: "ସବୁ ବିଷୟ" }) }, ...resourceSubjects.map((item) => ({ id: item.id, label: t(item.label) }))]}
            />
          </div>
        </div>

        <p className="mt-5 text-sm text-navy-600" role="status" aria-live="polite">
          {t({ en: `${visible.length} resources shown`, od: `${visible.length} ଟି ସାମଗ୍ରୀ ଦେଖାଯାଉଛି` })}
          {filtered && (
            <button type="button" onClick={clear} className="ml-3 font-semibold text-navy-900 underline cursor-pointer">
              {t({ en: "Clear filters", od: "ଛାଣ ସଫା କରନ୍ତୁ" })}
            </button>
          )}
        </p>

        {visible.length === 0 ? (
          <div className="mt-4 card p-8 text-center">
            <p className="text-lg font-bold text-navy-900">
              {typeHasNothing && typeInfo ? t(typeInfo.empty) : t({ en: "No resources match these filters.", od: "ଏହି ଛାଣ ସହ କୌଣସି ସାମଗ୍ରୀ ମେଳ ଖାଉନାହିଁ।" })}
            </p>
            <p className="mt-2 text-navy-600">
              {typeHasNothing
                ? t({
                    en: "We only list material that can be opened here. Ask the centre whether it is available for your class.",
                    od: "ଏଠାରେ ଖୋଲିହେବା ସାମଗ୍ରୀ ହିଁ ଦିଆଯାଏ। ଆପଣଙ୍କ କକ୍ଷା ପାଇଁ ଉପଲବ୍ଧ କି ନାହିଁ କେନ୍ଦ୍ରକୁ ପଚାରନ୍ତୁ।",
                  })
                : t({ en: "Try another class or subject, or clear the filters.", od: "ଅନ୍ୟ କକ୍ଷା କିମ୍ବା ବିଷୟ ଚେଷ୍ଟା କରନ୍ତୁ, କିମ୍ବା ଛାଣ ସଫା କରନ୍ତୁ।" })}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              {typeHasNothing && askButton}
              <button
                type="button"
                onClick={clear}
                className="inline-flex items-center justify-center h-11 px-5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900 hover:border-navy-400 cursor-pointer"
              >
                {t({ en: "Clear filters", od: "ଛାଣ ସଫା କରନ୍ତୁ" })}
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {visible.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        )}

        {unpublished.length > 0 && (
          <aside className="mt-10 card p-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-lg font-bold text-navy-900">{t({ en: "Not published online yet", od: "ଏପର୍ଯ୍ୟନ୍ତ ଅନଲାଇନରେ ନାହିଁ" })}</h2>
              <p className="mt-1 text-sm text-navy-600 leading-relaxed">
                {unpublished.map((item) => t(item.label)).join(", ")}.{" "}
                {t({
                  en: "These are not listed because there is nothing to open yet. We do not add placeholder downloads. Ask the centre what is available for your class.",
                  od: "ଏଗୁଡ଼ିକ ଖୋଲିବାକୁ କିଛି ନଥିବାରୁ ତାଲିକାଭୁକ୍ତ ନୁହେଁ। ଆମେ ନକଲି ଡାଉନଲୋଡ୍ ଯୋଡ଼ୁନାହୁଁ। ଆପଣଙ୍କ କକ୍ଷା ପାଇଁ କ'ଣ ଉପଲବ୍ଧ କେନ୍ଦ୍ରକୁ ପଚାରନ୍ତୁ।",
                })}
              </p>
            </div>
            {askButton}
          </aside>
        )}
      </div>
    </div>
  );
}
