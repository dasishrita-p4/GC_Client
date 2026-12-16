import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, RotateCcw, Settings2, Trophy, XCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Seo } from "../components/Seo";
import { pageSeo } from "../lib/seo";
import { PageHeader } from "../components/learn/PageHeader";
import { Segmented } from "../components/learn/Segmented";
import { ChoiceButton } from "../components/learn/ChoiceButton";
import { StepList } from "../components/learn/StepList";
import { useStoredState } from "../hooks/useStoredState";
import { classGroups, difficulties, labelOf, mathTopics, type ClassGroup, type Difficulty, type MathTopic } from "../data/learning";
import { choiceText, mathQuestions, type MathQuestion } from "../data/mathQuestions";
import { isRecord } from "../lib/storage";
import { localDateKey } from "../lib/dates";
import { tx, type Copy } from "../lib/text";
import { cn } from "../lib/utils";

type Phase = "setup" | "running" | "review";
type TopicFilter = MathTopic | "all";
type DifficultyFilter = Difficulty | "all";
type Best = { score: number; total: number; percent: number; date: string };
type BestStore = Record<string, Best>;

const BEST_KEY = "gc_quiz_best_v1";
const SECONDS_PER_QUESTION = 60;

function isBestStore(value: unknown): value is BestStore {
  return (
    isRecord(value) &&
    Object.values(value).every(
      (item) => isRecord(item) && typeof item.score === "number" && typeof item.total === "number" && typeof item.percent === "number" && typeof item.date === "string",
    )
  );
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function QuizPage() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);

  const [group, setGroup] = useState<ClassGroup>("secondary");
  const [topic, setTopic] = useState<TopicFilter>("all");
  const [difficulty, setDifficulty] = useState<DifficultyFilter>("all");
  const [count, setCount] = useState<"5" | "10">("5");
  const [timed, setTimed] = useState<"off" | "on">("off");

  const [phase, setPhase] = useState<Phase>("setup");
  const [questions, setQuestions] = useState<MathQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [deadline, setDeadline] = useState<number | null>(null);
  const [remaining, setRemaining] = useState(0);
  const [newBest, setNewBest] = useState(false);
  const [bests, setBests] = useStoredState(BEST_KEY, {} as BestStore, isBestStore);
  const bestKey = `${group}|${topic}|${difficulty}`;
  const groupPool = mathQuestions.filter((q) => q.group === group);
  const availableTopics = mathTopics.filter((item) => groupPool.some((q) => q.topic === item.id));
  const pool = groupPool.filter((q) => (topic === "all" || q.topic === topic) && (difficulty === "all" || q.difficulty === difficulty));
  const best = bests[bestKey];

  const changeGroup = (next: ClassGroup) => {
    setGroup(next);
    setTopic("all");
  };

  const start = () => {
    if (pool.length === 0) return;
    const picked = shuffle(pool).slice(0, Number(count));
    setQuestions(picked);
    setAnswers(picked.map(() => null));
    setCurrent(0);
    setNewBest(false);
    if (timed === "on") {
      const total = picked.length * SECONDS_PER_QUESTION;
      setDeadline(Date.now() + total * 1000);
      setRemaining(total);
    } else {
      setDeadline(null);
    }
    setPhase("running");
    window.scrollTo({ top: 0 });
  };

  const finish = useCallback(() => {
    const total = questions.length;
    const correct = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
    const percent = total ? Math.round((correct / total) * 100) : 0;
    const previous = bests[bestKey];
    if (!previous || percent > previous.percent) {
      setBests((store) => ({ ...store, [bestKey]: { score: correct, total, percent, date: localDateKey() } }));
      setNewBest(true);
    }
    setDeadline(null);
    setPhase("review");
    window.scrollTo({ top: 0 });
  }, [questions, answers, bests, bestKey, setBests]);

  useEffect(() => {
    if (phase !== "running" || deadline === null) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) finish();
    };
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [phase, deadline, finish]);

  const stage = useRef<HTMLDivElement>(null);
  const lastPhase = useRef(phase);

  // Each step replaces the last one, including the button that was pressed, so focus moves to the new step.
  useEffect(() => {
    if (lastPhase.current === phase) return;
    lastPhase.current = phase;
    stage.current?.focus({ preventScroll: true });
  }, [phase]);

  const stageLabel = {
    setup: t({ en: "Quiz settings", od: "କୁଇଜ୍ ସେଟିଂସ୍" }),
    running: t({ en: "Quiz questions", od: "କୁଇଜ୍ ପ୍ରଶ୍ନ" }),
    review: t({ en: "Quiz results", od: "କୁଇଜ୍ ଫଳାଫଳ" }),
  }[phase];

  const choose = (index: number) => {
    setAnswers((list) => list.map((value, i) => (i === current ? index : value)));
  };

  const score = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
  const unanswered = answers.filter((a) => a === null).length;

  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <Seo page={pageSeo.quiz} />
      <div className="shell">
        <PageHeader
          eyebrow={t({ en: "Quick quiz", od: "ଶୀଘ୍ର କୁଇଜ୍" })}
          title={t({ en: "Mathematics Quiz", od: "ଗଣିତ କୁଇଜ୍" })}
          intro={t({
            en: "Choose your class, topic and level. Answer, review every question, and try to beat your best score.",
            od: "ଆପଣଙ୍କ କକ୍ଷା, ବିଷୟ ଓ ସ୍ତର ବାଛନ୍ତୁ। ଉତ୍ତର ଦିଅନ୍ତୁ, ପ୍ରତି ପ୍ରଶ୍ନ ସମୀକ୍ଷା କରନ୍ତୁ ଓ ନିଜ ସର୍ବୋତ୍ତମ ସ୍କୋର ଟପନ୍ତୁ।",
          })}
        />

        <div ref={stage} tabIndex={-1} role="group" aria-label={stageLabel}>
        {phase === "setup" && (
          <div className="mt-8 grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 card p-5 sm:p-7 space-y-6">
              <fieldset>
                <legend className="text-sm font-bold text-navy-900 mb-2">{t({ en: "Class", od: "କକ୍ଷା" })}</legend>
                <Segmented label={t({ en: "Class", od: "କକ୍ଷା" })} value={group} onChange={changeGroup} options={classGroups.map((g) => ({ id: g.id, label: t(g.label) }))} />
              </fieldset>
              <fieldset>
                <legend className="text-sm font-bold text-navy-900 mb-2">{t({ en: "Topic", od: "ବିଷୟ" })}</legend>
                <Segmented
                  size="sm"
                  label={t({ en: "Topic", od: "ବିଷୟ" })}
                  value={topic}
                  onChange={setTopic}
                  options={[{ id: "all" as TopicFilter, label: t({ en: "All topics", od: "ସବୁ ବିଷୟ" }) }, ...availableTopics.map((item) => ({ id: item.id as TopicFilter, label: t(item.label) }))]}
                />
              </fieldset>
              <fieldset>
                <legend className="text-sm font-bold text-navy-900 mb-2">{t({ en: "Difficulty", od: "କାଠିନ୍ୟ" })}</legend>
                <Segmented
                  size="sm"
                  label={t({ en: "Difficulty", od: "କାଠିନ୍ୟ" })}
                  value={difficulty}
                  onChange={setDifficulty}
                  options={[{ id: "all" as DifficultyFilter, label: t({ en: "Mixed", od: "ମିଶ୍ରିତ" }) }, ...difficulties.map((item) => ({ id: item.id as DifficultyFilter, label: t(item.label) }))]}
                />
              </fieldset>
              <div className="grid sm:grid-cols-2 gap-6">
                <fieldset>
                  <legend className="text-sm font-bold text-navy-900 mb-2">{t({ en: "Questions", od: "ପ୍ରଶ୍ନ ସଂଖ୍ୟା" })}</legend>
                  <Segmented size="sm" label={t({ en: "Questions", od: "ପ୍ରଶ୍ନ ସଂଖ୍ୟା" })} value={count} onChange={setCount} options={[{ id: "5", label: "5" }, { id: "10", label: "10" }]} />
                </fieldset>
                <fieldset>
                  <legend className="text-sm font-bold text-navy-900 mb-2">{t({ en: "Countdown timer", od: "ସମୟ ଗଣନା" })}</legend>
                  <Segmented
                    size="sm"
                    label={t({ en: "Countdown timer", od: "ସମୟ ଗଣନା" })}
                    value={timed}
                    onChange={setTimed}
                    options={[
                      { id: "off", label: t({ en: "Off", od: "ବନ୍ଦ" }) },
                      { id: "on", label: t({ en: "1 min per question", od: "ପ୍ରଶ୍ନ ପ୍ରତି 1 ମିନିଟ୍" }) },
                    ]}
                  />
                </fieldset>
              </div>

              {pool.length === 0 ? (
                <p className="rounded-2xl bg-navy-50 border border-navy-100 p-4 text-sm text-navy-700">
                  {t({ en: "No questions match this combination yet. Try Mixed difficulty or All topics.", od: "ଏହି ମିଶ୍ରଣରେ ଏବେ କୌଣସି ପ୍ରଶ୍ନ ନାହିଁ। ମିଶ୍ରିତ କାଠିନ୍ୟ ବା ସବୁ ବିଷୟ ଚେଷ୍ଟା କରନ୍ତୁ।" })}
                </p>
              ) : (
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={start}
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-gold-500 text-navy-950 font-semibold hover:bg-gold-400 cursor-pointer"
                  >
                    {t({ en: "Start quiz", od: "କୁଇଜ୍ ଆରମ୍ଭ କରନ୍ତୁ" })}
                    <ArrowRight className="w-5 h-5" />
                  </button>
                  <p className="text-sm text-navy-600">
                    {t({
                      en: `${Math.min(pool.length, Number(count))} of ${pool.length} matching questions`,
                      od: `${pool.length} ଟି ମେଳ ଖାଉଥିବା ପ୍ରଶ୍ନରୁ ${Math.min(pool.length, Number(count))} ଟି`,
                    })}
                  </p>
                </div>
              )}
            </div>

            <aside className="lg:col-span-4 card p-5 sm:p-6">
              <p className="flex items-center gap-2 font-bold text-navy-900">
                <Trophy className="w-5 h-5 text-gold-600" />
                {t({ en: "Personal best", od: "ବ୍ୟକ୍ତିଗତ ସର୍ବୋତ୍ତମ" })}
              </p>
              {best ? (
                <>
                  <p className="mt-3 text-4xl font-extrabold text-navy-950 tabular-nums">{best.percent}%</p>
                  <p className="mt-1 text-sm text-navy-600">
                    {best.score}/{best.total} · {best.date}
                  </p>
                </>
              ) : (
                <p className="mt-3 text-sm text-navy-600">
                  {t({ en: "No score yet for these settings. Finish a quiz to set one.", od: "ଏହି ସେଟିଂସ୍ ପାଇଁ ଏପର୍ଯ୍ୟନ୍ତ ସ୍କୋର ନାହିଁ। ଏକ କୁଇଜ୍ ଶେଷ କରି ସ୍କୋର ସେଟ୍ କରନ୍ତୁ।" })}
                </p>
              )}
              <p className="mt-4 text-xs text-navy-600">{t({ en: "Saved on this device only.", od: "କେବଳ ଏହି ଡିଭାଇସରେ ସଞ୍ଚିତ।" })}</p>
            </aside>
          </div>
        )}

        {phase === "running" && questions[current] && (
          <div className="mt-8 max-w-3xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-navy-700" role="status">
                {t({ en: "Question", od: "ପ୍ରଶ୍ନ" })} {current + 1} / {questions.length}
              </p>
              {deadline !== null && (
                <p
                  className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold tabular-nums", remaining <= 30 ? "bg-rose-50 text-rose-700" : "bg-navy-50 text-navy-800")}
                >
                  <Clock className="w-4 h-4" />
                  {formatTime(remaining)}
                </p>
              )}
              {/* Announced twice, not on every tick. */}
              <p className="sr-only" role="status">
                {deadline !== null && remaining <= 30 && remaining > 0 && (remaining > 10 ? t({ en: "30 seconds left", od: "30 ସେକେଣ୍ଡ ବାକି" }) : t({ en: "10 seconds left", od: "10 ସେକେଣ୍ଡ ବାକି" }))}
              </p>
            </div>
            <div
              className="mt-3 h-2 rounded-full bg-navy-100 overflow-hidden"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={questions.length}
              aria-valuenow={questions.length - unanswered}
              aria-label={t({ en: "Questions answered", od: "ଉତ୍ତର ଦିଆଯାଇଥିବା ପ୍ରଶ୍ନ" })}
            >
              <div className="h-full bg-gold-500 transition-all" style={{ width: `${((questions.length - unanswered) / questions.length) * 100}%` }} />
            </div>

            <nav className="mt-4 flex flex-wrap gap-2" aria-label={t({ en: "Jump to question", od: "ପ୍ରଶ୍ନକୁ ଯାଆନ୍ତୁ" })}>
              {questions.map((q, i) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrent(i)}
                  aria-current={i === current ? "step" : undefined}
                  className={cn(
                    "w-9 h-9 rounded-full text-sm font-semibold border cursor-pointer",
                    i === current ? "bg-navy-900 border-navy-900 text-white" : answers[i] !== null ? "bg-gold-400/30 border-gold-500 text-navy-900" : "bg-white border-slate-300 text-navy-700",
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </nav>

            <article className="mt-5 card p-5 sm:p-7">
              <p className="text-xs font-semibold text-navy-600">
                {t(labelOf(mathTopics, questions[current].topic))} · {t(labelOf(difficulties, questions[current].difficulty))}
              </p>
              <h2 className="mt-2 text-xl sm:text-2xl font-bold text-navy-950 leading-snug">{t(questions[current].prompt)}</h2>
              <div className="mt-5 grid gap-3">
                {questions[current].choices.map((choice, index) => (
                  <ChoiceButton
                    key={index}
                    index={index}
                    label={choiceText(choice, language)}
                    state={answers[current] === index ? "selected" : "idle"}
                    onSelect={() => choose(index)}
                  />
                ))}
              </div>
            </article>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setCurrent((i) => Math.max(0, i - 1))}
                disabled={current === 0}
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <ArrowLeft className="w-4 h-4" />
                {t({ en: "Previous", od: "ପୂର୍ବ" })}
              </button>
              {current < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrent((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-navy-900 text-white text-sm font-semibold cursor-pointer"
                >
                  {t({ en: "Next", od: "ପରବର୍ତ୍ତୀ" })}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={finish}
                  className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 cursor-pointer"
                >
                  {t({ en: "Submit quiz", od: "କୁଇଜ୍ ଦାଖଲ କରନ୍ତୁ" })}
                </button>
              )}
            </div>
            {unanswered > 0 && current === questions.length - 1 && (
              <p className="mt-3 text-sm text-navy-600">
                {t({ en: `${unanswered} question(s) still unanswered. They will count as incorrect.`, od: `${unanswered} ଟି ପ୍ରଶ୍ନ ଉତ୍ତର ହୋଇନାହିଁ। ସେଗୁଡ଼ିକ ଭୁଲ ଗଣାଯିବ।` })}
              </p>
            )}
          </div>
        )}

        {phase === "review" && (
          <div className="mt-8 grid lg:grid-cols-12 gap-6 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-3xl bg-navy-900 text-white p-6 sm:p-7">
              <p className="text-sm font-semibold text-gold-400">{t({ en: "Your score", od: "ଆପଣଙ୍କ ସ୍କୋର" })}</p>
              <p className="mt-2 text-5xl font-extrabold tabular-nums">
                {score}/{questions.length}
              </p>
              <p className="mt-1 text-navy-100">{Math.round((score / questions.length) * 100)}%</p>
              {newBest && (
                <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-gold-500 text-navy-950 px-3 py-1 text-sm font-bold">
                  <Trophy className="w-4 h-4" />
                  {t({ en: "New personal best", od: "ନୂଆ ବ୍ୟକ୍ତିଗତ ସର୍ବୋତ୍ତମ" })}
                </p>
              )}
              {!newBest && bests[bestKey] && (
                <p className="mt-4 text-sm text-navy-100">
                  {t({ en: "Personal best", od: "ବ୍ୟକ୍ତିଗତ ସର୍ବୋତ୍ତମ" })}: {bests[bestKey].percent}%
                </p>
              )}
              <div className="mt-6 flex flex-col gap-3">
                <button type="button" onClick={start} className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold cursor-pointer">
                  <RotateCcw className="w-4 h-4" />
                  {t({ en: "Retry quiz", od: "ପୁଣି ଚେଷ୍ଟା କରନ୍ତୁ" })}
                </button>
                <button
                  type="button"
                  onClick={() => setPhase("setup")}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full border border-white/30 text-white text-sm font-semibold cursor-pointer"
                >
                  <Settings2 className="w-4 h-4" />
                  {t({ en: "Change settings", od: "ସେଟିଂସ୍ ବଦଳାନ୍ତୁ" })}
                </button>
              </div>
            </aside>

            <div className="lg:col-span-8">
            <h2 className="sr-only">{t({ en: "Answer review", od: "ଉତ୍ତର ସମୀକ୍ଷା" })}</h2>
            <ol className="space-y-4">
              {questions.map((q, i) => {
                const picked = answers[i];
                const right = picked === q.answer;
                return (
                  <li key={q.id} className="card p-5 sm:p-6">
                    <p className={cn("flex items-center gap-2 text-sm font-bold", right ? "text-emerald-700" : "text-rose-700")}>
                      {right ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                      {t({ en: "Question", od: "ପ୍ରଶ୍ନ" })} {i + 1} · {right ? t({ en: "Correct", od: "ଠିକ୍" }) : picked === null ? t({ en: "Not answered", od: "ଉତ୍ତର ଦିଆଯାଇନାହିଁ" }) : t({ en: "Incorrect", od: "ଭୁଲ" })}
                    </p>
                    <h3 className="mt-2 text-lg font-bold text-navy-950">{t(q.prompt)}</h3>
                    <dl className="mt-3 grid sm:grid-cols-2 gap-2 text-sm">
                      <div className="rounded-xl bg-navy-50 px-3 py-2">
                        <dt className="text-navy-600">{t({ en: "Your answer", od: "ଆପଣଙ୍କ ଉତ୍ତର" })}</dt>
                        <dd className="font-semibold text-navy-900">{picked === null ? "—" : choiceText(q.choices[picked], language)}</dd>
                      </div>
                      <div className="rounded-xl bg-emerald-50 px-3 py-2">
                        <dt className="text-navy-600">{t({ en: "Correct answer", od: "ଠିକ୍ ଉତ୍ତର" })}</dt>
                        <dd className="font-semibold text-navy-900">{choiceText(q.choices[q.answer], language)}</dd>
                      </div>
                    </dl>
                    <StepList steps={q.steps} />
                  </li>
                );
              })}
            </ol>
            </div>
          </div>
        )}
        </div>
      </div>
    </div>
  );
}
