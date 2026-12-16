import { Suspense, lazy, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Check, Lightbulb, LineChart, Shapes, Sigma, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { tx, type Copy } from '../lib/text';
import { cn } from '../lib/utils';

type Question = {
  subject: Copy;
  prompt: Copy;
  choices: Copy[];
  answer: number;
  why: Copy;
  course: string;
  courseLabel: Copy;
};

const questions: Question[] = [
  {
    subject: { en: 'Physics', od: 'ପଦାର୍ଥ ବିଜ୍ଞାନ' },
    prompt: {
      en: 'A stone is thrown straight up. At the highest point, which statement is true?',
      od: 'ଏକ ପଥରକୁ ସିଧା ଉପରକୁ ଫିଙ୍କାଯାଏ। ସର୍ବୋଚ୍ଚ ବିନ୍ଦୁରେ କେଉଁଟି ଠିକ୍?',
    },
    choices: [
      { en: 'Velocity and acceleration are both zero', od: 'ବେଗ ଓ ତ୍ୱରଣ ଉଭୟ ଶୂନ୍ୟ' },
      { en: 'Velocity is zero, acceleration is g downward', od: 'ବେଗ ଶୂନ୍ୟ, ତ୍ୱରଣ ତଳକୁ g' },
      { en: 'Velocity is g, acceleration is zero', od: 'ବେଗ g, ତ୍ୱରଣ ଶୂନ୍ୟ' },
      { en: 'Both velocity and acceleration point upward', od: 'ବେଗ ଓ ତ୍ୱରଣ ଉଭୟ ଉପରକୁ' },
    ],
    answer: 1,
    why: {
      en: 'The stone pauses for an instant, so velocity is zero. Gravity never switches off, so acceleration stays g, downward. That is why it starts falling again.',
      od: 'ପଥର କ୍ଷଣକ ପାଇଁ ଅଟକେ, ତେଣୁ ବେଗ ଶୂନ୍ୟ। ମାଧ୍ୟାକର୍ଷଣ ବନ୍ଦ ହୁଏ ନାହିଁ, ତେଣୁ ତ୍ୱରଣ ତଳକୁ g ରହେ। ସେଥିପାଇଁ ଏହା ପୁଣି ତଳକୁ ପଡ଼େ।',
    },
    course: '/courses/jee',
    courseLabel: { en: 'Practise this in JEE class', od: 'JEE କ୍ଲାସ୍ ରେ ଏହା ଅଭ୍ୟାସ କରନ୍ତୁ' },
  },
  {
    subject: { en: 'Chemistry', od: 'ରସାୟନ ବିଜ୍ଞାନ' },
    prompt: {
      en: 'Table salt, sodium chloride, is held together mainly by which bond?',
      od: 'ଲୁଣ, ସୋଡ଼ିୟମ୍ କ୍ଲୋରାଇଡ୍, ମୁଖ୍ୟତଃ କେଉଁ ବନ୍ଧନରେ ବନ୍ଧା?',
    },
    choices: [
      { en: 'Covalent bond', od: 'ସହଯୋଜୀ ବନ୍ଧନ' },
      { en: 'Ionic bond', od: 'ଆୟନିକ ବନ୍ଧନ' },
      { en: 'Metallic bond', od: 'ଧାତବ ବନ୍ଧନ' },
      { en: 'Hydrogen bond', od: 'ହାଇଡ୍ରୋଜେନ୍ ବନ୍ଧନ' },
    ],
    answer: 1,
    why: {
      en: 'Sodium gives away an electron and chlorine takes it. The positive and negative ions attract. That attraction is an ionic bond.',
      od: 'ସୋଡ଼ିୟମ୍ ଏକ ଇଲେକ୍ଟ୍ରନ୍ ଛାଡ଼େ ଓ କ୍ଲୋରିନ୍ ତାକୁ ନିଏ। ଧନାତ୍ମକ ଓ ଋଣାତ୍ମକ ଆୟନ ଆକର୍ଷିତ ହୁଅନ୍ତି। ଏହି ଆକର୍ଷଣ ଆୟନିକ ବନ୍ଧନ।',
    },
    course: '/courses/plus-two',
    courseLabel: { en: 'See this in +2 Chemistry', od: '+୨ ରସାୟନରେ ଏହା ଦେଖନ୍ତୁ' },
  },
  {
    subject: { en: 'Mathematics', od: 'ଗଣିତ' },
    prompt: {
      en: 'What is the derivative of x² with respect to x?',
      od: 'x ସହିତ x² ର ଅବକଳଜ କେତେ?',
    },
    choices: [
      { en: 'x', od: 'x' },
      { en: '2x', od: '2x' },
      { en: 'x²', od: 'x²' },
      { en: '2', od: '2' },
    ],
    answer: 1,
    why: {
      en: 'Bring the power down as a multiplier, then reduce the power by one. x² becomes 2x¹, which is 2x.',
      od: 'ଘାତକୁ ସାମନାକୁ ଆଣନ୍ତୁ, ତାପରେ ଘାତକୁ ଏକ କମାନ୍ତୁ। x² ହୁଏ 2x।',
    },
    course: '/courses/plus-two',
    courseLabel: { en: 'See this in +2 Mathematics', od: '+୨ ଗଣିତରେ ଏହା ଦେଖନ୍ତୁ' },
  },
  {
    subject: { en: 'Biology', od: 'ଜୀବବିଜ୍ଞାନ' },
    prompt: {
      en: 'Which organelle releases most of the energy a cell uses?',
      od: 'କୋଷ ବ୍ୟବହାର କରୁଥିବା ଅଧିକାଂଶ ଶକ୍ତି କେଉଁ ଅଙ୍ଗାଣୁ ଦେଇଥାଏ?',
    },
    choices: [
      { en: 'Nucleus', od: 'ନ୍ୟୁକ୍ଲିୟସ୍' },
      { en: 'Ribosome', od: 'ରାଇବୋଜୋମ୍' },
      { en: 'Mitochondrion', od: 'ମାଇଟୋକଣ୍ଡ୍ରିଆ' },
      { en: 'Golgi body', od: 'ଗଲ୍‌ଗି ବଡି' },
    ],
    answer: 2,
    why: {
      en: 'Mitochondria turn food energy into ATP. The cell spends that ATP to move, grow, and repair.',
      od: 'ମାଇଟୋକଣ୍ଡ୍ରିଆ ଖାଦ୍ୟ ଶକ୍ତିକୁ ATP ରେ ବଦଳାଏ। କୋଷ ସେହି ATP ଚଳନ, ବୃଦ୍ଧି ଓ ମରାମତି ପାଇଁ ଖର୍ଚ୍ଚ କରେ।',
    },
    course: '/courses/neet',
    courseLabel: { en: 'Practise this in NEET Biology', od: 'NEET ଜୀବବିଜ୍ଞାନରେ ଏହା ଅଭ୍ୟାସ କରନ୍ତୁ' },
  },
];

function ClassQuestions() {
  const { language } = useLanguage();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const question = questions[step];
  const answered = picked !== null;
  const correct = picked === question.answer;

  const prompt = useRef<HTMLHeadingElement>(null);
  const result = useRef<HTMLDivElement>(null);

  const choose = (index: number) => {
    if (answered) return;
    setPicked(index);
  };

  const next = () => {
    setPicked(null);
    setStep((current) => (current + 1) % questions.length);
    // The button just pressed disappears with the old answer.
    prompt.current?.focus();
  };

  useEffect(() => {
    if (picked === null) return;
    // The choices are disabled once answered, which would drop keyboard focus.
    result.current?.focus({ preventScroll: true });
    result.current?.scrollIntoView({ block: 'nearest' });
  }, [picked, step]);

  return (
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-6 items-stretch">
          <div className="lg:col-span-5 rounded-3xl bg-navy-900 text-white p-6 sm:p-8 flex flex-col">
            <p className="text-xs font-semibold tracking-wide text-gold-400 uppercase">
              {tx(language, { en: 'Try a class question', od: 'ଏକ କ୍ଲାସ୍ ପ୍ରଶ୍ନ କରି ଦେଖନ୍ତୁ' })}
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              {tx(language, { en: 'Answer first. Then see why.', od: 'ଆଗେ ଉତ୍ତର ଦିଅନ୍ତୁ। ତାପରେ କାରଣ ଦେଖନ୍ତୁ।' })}
            </h2>
            <p className="mt-4 text-navy-100 leading-relaxed">
              {tx(language, {
                en: 'This is how a period runs here. You attempt the question, then the reason is opened, not the other way around.',
                od: 'ଏଠାରେ ଏକ ପିରିଅଡ୍ ଏମିତି ଚାଲେ। ଆପଣ ପ୍ରଶ୍ନ କରନ୍ତି, ତାପରେ କାରଣ ଖୋଲେ।',
              })}
            </p>
            <p className="mt-auto pt-8 text-sm text-navy-200">
              {tx(language, { en: 'Question', od: 'ପ୍ରଶ୍ନ' })} {step + 1} / {questions.length}
              <span className="mx-2 text-navy-400">·</span>
              {tx(language, question.subject)}
            </p>
          </div>

          <div className="lg:col-span-7 card p-5 sm:p-7">
            <h3 ref={prompt} tabIndex={-1} className="text-xl sm:text-2xl font-bold text-navy-950 leading-snug">
              {tx(language, question.prompt)}
            </h3>
            <div className="mt-5 grid gap-3">
              {question.choices.map((choice, index) => {
                const isAnswer = index === question.answer;
                const isPicked = index === picked;
                let tone = 'border-slate-200 bg-white hover:border-navy-400';
                if (answered && isAnswer) tone = 'border-emerald-600 bg-emerald-50';
                else if (answered && isPicked) tone = 'border-rose-500 bg-rose-50';

                return (
                  <button
                    key={choice.en}
                    type="button"
                    onClick={() => choose(index)}
                    disabled={answered}
                    className={`w-full text-left rounded-2xl border px-4 py-3.5 text-sm sm:text-base font-medium text-navy-900 transition-colors cursor-pointer disabled:cursor-default ${tone}`}
                  >
                    <span className="flex items-start gap-3">
                      <span className="mt-0.5 w-6 h-6 rounded-full border border-current/20 inline-flex items-center justify-center text-xs shrink-0">
                        {answered && isAnswer ? <Check className="w-3.5 h-3.5" /> : answered && isPicked ? <X className="w-3.5 h-3.5" /> : String.fromCharCode(65 + index)}
                      </span>
                      <span>{tx(language, choice)}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {answered && (
              <div id="concept-result" ref={result} tabIndex={-1} className="mt-5 rounded-2xl bg-navy-50 border border-navy-100 p-4">
                <p className="text-sm font-bold text-navy-900">
                  {correct
                    ? tx(language, { en: 'Correct. Here is the reason.', od: 'ଠିକ୍। କାରଣଟି ଏହିଠି।' })
                    : tx(language, { en: 'Not this one. The reason is below.', od: 'ଏଇଟି ନୁହେଁ। କାରଣ ତଳେ ଅଛି।' })}
                </p>
                <p className="mt-2 text-sm sm:text-base text-navy-700 leading-relaxed">{tx(language, question.why)}</p>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={next}
                    className="inline-flex items-center justify-center h-11 px-5 rounded-full bg-navy-900 text-white text-sm font-semibold cursor-pointer"
                  >
                    {tx(language, { en: 'Next question', od: 'ପରବର୍ତ୍ତୀ ପ୍ରଶ୍ନ' })}
                  </button>
                  <Link
                    to={question.course}
                    className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-full border border-slate-300 bg-white text-sm font-semibold text-navy-900"
                  >
                    {tx(language, question.courseLabel)}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
  );
}

type LabTab = 'questions' | 'graph' | 'geometry' | 'calculator' | 'numbers';

const GraphVisualizer = lazy(() => import('../components/lab/GraphVisualizer'));
const GeometryPlayground = lazy(() => import('../components/lab/GeometryPlayground'));
const MathCalculator = lazy(() => import('../components/lab/MathCalculator'));
const NumberExplorer = lazy(() => import('../components/lab/NumberExplorer'));

const tabs: { id: LabTab; label: Copy; icon: typeof Sigma }[] = [
  { id: 'questions', label: { en: 'Class questions', od: 'କ୍ଲାସ୍ ପ୍ରଶ୍ନ' }, icon: Lightbulb },
  { id: 'graph', label: { en: 'Graph visualizer', od: 'ଲେଖ ଦର୍ଶକ' }, icon: LineChart },
  { id: 'geometry', label: { en: 'Geometry playground', od: 'ଜ୍ୟାମିତି ଖେଳଘର' }, icon: Shapes },
  { id: 'calculator', label: { en: 'Calculator', od: 'କାଲକୁଲେଟର' }, icon: Calculator },
  { id: 'numbers', label: { en: 'Number explorer', od: 'ସଂଖ୍ୟା ଅନୁସନ୍ଧାନ' }, icon: Sigma },
];

export const ConceptLab = () => {
  const { language } = useLanguage();
  const [active, setActive] = useState<LabTab>('questions');
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = tabs.findIndex((tab) => tab.id === active);
    let next = index;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    setActive(tabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="concept-lab" className="section">
      <div className="shell">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-wide text-gold-700 uppercase">
            {tx(language, { en: 'Concept Lab', od: 'କନ୍‌ସେପ୍ଟ ଲ୍ୟାବ୍' })}
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            {tx(language, { en: 'See the mathematics move', od: 'ଗଣିତକୁ ଚଳନ୍ତା ଦେଖନ୍ତୁ' })}
          </h2>
          <p className="mt-3 text-base sm:text-lg text-navy-600 leading-relaxed">
            {tx(language, {
              en: 'Drag a slider and watch the graph change, resize a triangle and see the area update, or check a number. Everything runs in your browser.',
              od: 'ସ୍ଲାଇଡର୍ ଟାଣି ଲେଖ ବଦଳିବା ଦେଖନ୍ତୁ, ତ୍ରିଭୁଜ ବଦଳାଇ କ୍ଷେତ୍ରଫଳ ଦେଖନ୍ତୁ, କିମ୍ବା ଏକ ସଂଖ୍ୟା ଯାଞ୍ଚ କରନ୍ତୁ। ସବୁ ଆପଣଙ୍କ ବ୍ରାଉଜରରେ ଚାଲେ।',
            })}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={tx(language, { en: 'Concept Lab tools', od: 'କନ୍‌ସେପ୍ଟ ଲ୍ୟାବ୍ ଉପକରଣ' })}
          onKeyDown={onKeyDown}
          className="mt-6 flex gap-2 overflow-x-auto pb-2 -mx-1 px-1"
        >
          {tabs.map((tab, index) => {
            const Icon = tab.icon;
            const selected = tab.id === active;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                id={`lab-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={selected}
                aria-controls={selected ? `lab-panel-${tab.id}` : undefined}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(tab.id)}
                className={cn(
                  'shrink-0 inline-flex items-center gap-2 h-11 px-4 rounded-full border text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500',
                  selected ? 'bg-navy-900 border-navy-900 text-white' : 'bg-white border-slate-300 text-navy-800 hover:border-navy-400',
                )}
              >
                <Icon className="w-4 h-4" />
                {tx(language, tab.label)}
              </button>
            );
          })}
        </div>

        <div id={`lab-panel-${active}`} role="tabpanel" tabIndex={0} aria-labelledby={`lab-tab-${active}`} className="mt-5">
          <Suspense
            fallback={
              <div className="card h-80 flex items-center justify-center text-navy-600">
                {tx(language, { en: 'Loading the tool…', od: 'ଉପକରଣ ଲୋଡ୍ ହେଉଛି…' })}
              </div>
            }
          >
            {active === 'questions' && <ClassQuestions />}
            {active === 'graph' && <GraphVisualizer />}
            {active === 'geometry' && <GeometryPlayground />}
            {active === 'calculator' && <MathCalculator />}
            {active === 'numbers' && <NumberExplorer />}
          </Suspense>
        </div>
      </div>
    </section>
  );
};
