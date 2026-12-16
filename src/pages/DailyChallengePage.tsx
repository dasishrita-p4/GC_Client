import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarCheck, CheckCircle2, Flame, Target, Trophy, XCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { Seo } from "../components/Seo";
import { pageSeo } from "../lib/seo";
import { PageHeader } from "../components/learn/PageHeader";
import { Segmented } from "../components/learn/Segmented";
import { ChoiceButton, type ChoiceState } from "../components/learn/ChoiceButton";
import { StepList } from "../components/learn/StepList";
import { useStoredState } from "../hooks/useStoredState";
import { classGroups, difficulties, labelOf, mathTopics, type Difficulty } from "../data/learning";
import { choiceText } from "../data/mathQuestions";
import {
  DAILY_STORAGE_KEY,
  attemptKey,
  bestStreak,
  completedDates,
  currentStreak,
  dailyQuestion,
  emptyDailyStore,
  isDailyStore,
  totals,
} from "../lib/dailyChallenge";
import { localDateKey, longDate, shiftDateKey, shortWeekday } from "../lib/dates";
import { tx, type Copy } from "../lib/text";

function StatCard({ icon: Icon, label, value }: { icon: typeof Flame; label: string; value: string }) {
  return (
    <div className="card p-4 flex items-center gap-3">
      <span className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 inline-flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5" />
      </span>
      <div>
        <p className="text-2xl font-extrabold text-navy-950 tabular-nums leading-none">{value}</p>
        <p className="mt-1 text-xs sm:text-sm text-navy-600">{label}</p>
      </div>
    </div>
  );
}

export function DailyChallengePage() {
  const { language } = useLanguage();
  const t = (copy: Copy) => tx(language, copy);
  const [store, setStore] = useStoredState(DAILY_STORAGE_KEY, emptyDailyStore, isDailyStore);
  const [difficulty, setDifficulty] = useState<Difficulty>("easy");
  const [picked, setPicked] = useState<number | null>(null);

  const today = localDateKey();
  const key = attemptKey(today, difficulty);
  const question = dailyQuestion(today, difficulty);
  const attempt = store.attempts[key];
  const submitted = attempt !== undefined;
  const selection = submitted ? attempt.picked : picked;
  const done = completedDates(store);
  const { attempted, correct } = totals(store);

  const result = useRef<HTMLElement>(null);
  const justSubmitted = useRef(false);

  // The submit button disappears after answering, so focus moves on to the solution.
  useEffect(() => {
    if (!submitted || !justSubmitted.current) return;
    justSubmitted.current = false;
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: "nearest" });
  }, [submitted]);

  const changeDifficulty = (next: Difficulty) => {
    setDifficulty(next);
    setPicked(null);
  };

  const submit = () => {
    if (picked === null) return;
    justSubmitted.current = true;
    setStore((current) => {
      if (current.attempts[key]) return current;
      return {
        attempts: {
          ...current.attempts,
          [key]: { questionId: question.id, picked, correct: picked === question.answer },
        },
      };
    });
  };

  const stateFor = (index: number): ChoiceState => {
    if (!submitted) return index === selection ? "selected" : "idle";
    if (index === question.answer) return "correct";
    if (index === selection) return "wrong";
    return "muted";
  };

  const week = Array.from({ length: 7 }, (_, i) => shiftDateKey(today, i - 6));
  return (
    <div className="pt-24 sm:pt-28 pb-16">
      <Seo page={pageSeo.dailyChallenge} />
      <div className="shell">
        <PageHeader
          eyebrow={t({ en: "Daily practice", od: "ଦୈନିକ ଅଭ୍ୟାସ" })}
          title={t({ en: "Daily Maths Challenge", od: "ଦୈନିକ ଗଣିତ ଚ୍ୟାଲେଞ୍ଜ" })}
          intro={t({
            en: "One question a day at each level. Answer once, see the full solution, and keep your streak going.",
            od: "ପ୍ରତି ସ୍ତରରେ ଦିନକୁ ଗୋଟିଏ ପ୍ରଶ୍ନ। ଥରେ ଉତ୍ତର ଦିଅନ୍ତୁ, ସମ୍ପୂର୍ଣ୍ଣ ସମାଧାନ ଦେଖନ୍ତୁ ଓ ଧାରା ବଜାୟ ରଖନ୍ତୁ।",
          })}
        />

        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <StatCard icon={Flame} label={t({ en: "Current streak (days)", od: "ବର୍ତ୍ତମାନ ଧାରା (ଦିନ)" })} value={String(currentStreak(store, today))} />
          <StatCard icon={Trophy} label={t({ en: "Best streak (days)", od: "ସର୍ବୋତ୍ତମ ଧାରା (ଦିନ)" })} value={String(bestStreak(store))} />
          <StatCard icon={Target} label={t({ en: "Correct answers", od: "ଠିକ୍ ଉତ୍ତର" })} value={`${correct}/${attempted}`} />
          <div className="card p-4 col-span-2 lg:col-span-1">
            <p className="text-xs sm:text-sm text-navy-600">{t({ en: "Last 7 days", od: "ଗତ 7 ଦିନ" })}</p>
            <ul className="mt-2 flex justify-between gap-1">
              {week.map((day) => {
                const [y, m, d] = day.split("-").map(Number);
                const completed = done.has(day);
                return (
                  <li key={day} className="flex flex-col items-center gap-1">
                    <span
                      className={`w-6 h-6 rounded-full inline-flex items-center justify-center ${completed ? "bg-gold-500 text-navy-950" : "bg-navy-50 border border-navy-100"}`}
                      role="img"
                      aria-label={completed ? t({ en: "Completed", od: "ସମ୍ପୂର୍ଣ୍ଣ" }) : t({ en: "Not completed", od: "ଅସମ୍ପୂର୍ଣ୍ଣ" })}
                    >
                      {completed && <CalendarCheck className="w-3.5 h-3.5" />}
                    </span>
                    <span className="text-[10px] text-navy-600">{shortWeekday(new Date(y, m - 1, d), language)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
          <Segmented
            label={t({ en: "Difficulty", od: "କାଠିନ୍ୟ" })}
            value={difficulty}
            onChange={changeDifficulty}
            options={difficulties.map((item) => ({
              id: item.id,
              label: `${t(item.label)}${store.attempts[attemptKey(today, item.id)] ? " ✓" : ""}`,
            }))}
          />
          <p className="text-sm text-navy-600">{longDate(new Date(), language)}</p>
        </div>

        <div className="mt-5 grid lg:grid-cols-12 gap-6 items-start">
          <article className="lg:col-span-7 card p-5 sm:p-7">
            <div className="flex flex-wrap gap-2 text-xs font-semibold">
              <span className="px-2.5 py-1 rounded-full bg-navy-50 text-navy-700">{t(labelOf(mathTopics, question.topic))}</span>
              <span className="px-2.5 py-1 rounded-full bg-navy-50 text-navy-700">{t(labelOf(classGroups, question.group))}</span>
              <span className="px-2.5 py-1 rounded-full bg-gold-400/20 text-navy-800">{t(labelOf(difficulties, question.difficulty))}</span>
            </div>
            <h2 className="mt-4 text-xl sm:text-2xl font-bold text-navy-950 leading-snug">{t(question.prompt)}</h2>
            <div className="mt-5 grid gap-3">
              {question.choices.map((choice, index) => (
                <ChoiceButton
                  key={index}
                  index={index}
                  label={choiceText(choice, language)}
                  state={stateFor(index)}
                  disabled={submitted}
                  onSelect={() => setPicked(index)}
                />
              ))}
            </div>
            {!submitted && (
              <button
                type="button"
                onClick={submit}
                disabled={picked === null}
                className="mt-5 inline-flex items-center justify-center h-12 px-6 rounded-full bg-gold-500 text-navy-950 font-semibold hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {t({ en: "Submit answer", od: "ଉତ୍ତର ଦାଖଲ କରନ୍ତୁ" })}
              </button>
            )}
            {!submitted && (
              <p className="mt-3 text-xs text-navy-600">
                {t({ en: "You get one attempt per level each day.", od: "ପ୍ରତି ସ୍ତରରେ ଦିନକୁ ଗୋଟିଏ ଚେଷ୍ଟା।" })}
              </p>
            )}
          </article>

          <aside ref={result} tabIndex={-1} className="lg:col-span-5" aria-label={t({ en: "Solution and help", od: "ସମାଧାନ ଓ ସହାୟତା" })}>
            {submitted ? (
              <div className="card p-5 sm:p-6">
                <p className={`flex items-center gap-2 text-lg font-bold ${attempt.correct ? "text-emerald-700" : "text-rose-700"}`}>
                  {attempt.correct ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                  {attempt.correct
                    ? t({ en: "Correct. Well done.", od: "ଠିକ୍। ବହୁତ ଭଲ।" })
                    : t({ en: "Not quite. Here is how to solve it.", od: "ଠିକ୍ ନୁହେଁ। ଏହାର ସମାଧାନ ଏପରି।" })}
                </p>
                <h3 className="mt-4 font-bold text-navy-900">{t({ en: "Step-by-step solution", od: "ପର୍ଯ୍ୟାୟକ୍ରମେ ସମାଧାନ" })}</h3>
                <StepList steps={question.steps} />
                <p className="mt-5 text-sm text-navy-600">
                  {t({ en: "A new question opens tomorrow. Try another level today.", od: "କାଲି ନୂଆ ପ୍ରଶ୍ନ ଖୋଲିବ। ଆଜି ଅନ୍ୟ ସ୍ତର ଚେଷ୍ଟା କରନ୍ତୁ।" })}
                </p>
                <Link to="/quiz" className="mt-4 inline-flex items-center justify-center h-11 px-5 rounded-full bg-navy-900 text-white text-sm font-semibold">
                  {t({ en: "Take a full quiz", od: "ପୂରା କୁଇଜ୍ ଦିଅନ୍ତୁ" })}
                </Link>
              </div>
            ) : (
              <div className="card p-5 sm:p-6">
                <h3 className="font-bold text-navy-900">{t({ en: "How it works", od: "ଏହା କିପରି କାମ କରେ" })}</h3>
                <ul className="mt-3 space-y-2 text-sm sm:text-base text-navy-700 leading-relaxed">
                  <li>{t({ en: "Pick an option, then submit. The solution opens after you answer.", od: "ଏକ ବିକଳ୍ପ ବାଛି ଦାଖଲ କରନ୍ତୁ। ଉତ୍ତର ପରେ ସମାଧାନ ଖୋଲେ।" })}</li>
                  <li>{t({ en: "Answer at least one level a day to grow your streak.", od: "ଧାରା ବଢ଼ାଇବାକୁ ଦିନକୁ ଅତି କମରେ ଗୋଟିଏ ସ୍ତର ଉତ୍ତର ଦିଅନ୍ତୁ।" })}</li>
                  <li>{t({ en: "Progress is saved on this device only, not on a server.", od: "ପ୍ରଗତି କେବଳ ଏହି ଡିଭାଇସରେ ସଞ୍ଚିତ, ସର୍ଭରରେ ନୁହେଁ।" })}</li>
                </ul>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
