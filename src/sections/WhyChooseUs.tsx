import { Lightbulb, Users, ClipboardCheck, UserRound, Trophy, MonitorPlay } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { tx } from '../lib/text';

const reasons = [
  {
    icon: Lightbulb,
    title: { en: 'Concept first', od: 'ପ୍ରଥମେ ଧାରଣା' },
    description: {
      en: 'Lessons stay on why a result is true, before students memorise the steps.',
      od: 'ଷ୍ଟେପ୍ ମନେ ରଖିବା ଆଗରୁ ଛାତ୍ରଛାତ୍ରୀ ଜାଣନ୍ତି ଉତ୍ତରଟି କାହିଁକି ଠିକ୍।',
    },
  },
  {
    icon: Users,
    title: { en: 'Subject teachers', od: 'ବିଷୟ ଶିକ୍ଷକ' },
    description: {
      en: 'Physics, chemistry, biology, mathematics, and IT are taught by subject faculty.',
      od: 'ପଦାର୍ଥ ବିଜ୍ଞାନ, ରସାୟନ, ଜୀବବିଜ୍ଞାନ, ଗଣିତ ଓ IT ବିଷୟ ଶିକ୍ଷକ ପଢ଼ାନ୍ତି।',
    },
  },
  {
    icon: ClipboardCheck,
    title: { en: 'Regular tests', od: 'ନିୟମିତ ପରୀକ୍ଷା' },
    description: {
      en: 'Weekly tests show which chapter still needs work, while there is time to fix it.',
      od: 'ସାପ୍ତାହିକ ପରୀକ୍ଷା ଦେଖାଏ କେଉଁ ଅଧ୍ୟାୟରେ ଆହୁରି କାମ ଦରକାର, ସମୟ ଥିବାବେଳେ।',
    },
  },
  {
    icon: UserRound,
    title: { en: 'Doubt time', od: 'ସନ୍ଦେହ ସମୟ' },
    description: {
      en: 'Students can sit with a teacher for the question that did not clear in class.',
      od: 'କ୍ଲାସ୍ ରେ ନ ବୁଝାଯାଇଥିବା ପ୍ରଶ୍ନ ପାଇଁ ଛାତ୍ରଛାତ୍ରୀ ଶିକ୍ଷକଙ୍କ ପାଖରେ ବସିପାରିବେ।',
    },
  },
  {
    icon: Trophy,
    title: { en: 'Board and entrance', od: 'ବୋର୍ଡ ଓ ପ୍ରବେଶିକା' },
    description: {
      en: 'The same week can serve CHSE Odisha and the JEE or NEET paper.',
      od: 'ଗୋଟିଏ ସପ୍ତାହ CHSE ଓଡ଼ିଶା ସହ JEE କିମ୍ବା NEET କାଗଜ ପାଇଁ କାମ କରେ।',
    },
  },
  {
    icon: MonitorPlay,
    title: { en: 'Classroom and video', od: 'କ୍ଲାସ୍ ଓ ଭିଡିଓ' },
    description: {
      en: 'Board work in class, with recorded clips on the Ganita Chatasali YouTube channel.',
      od: 'କ୍ଲାସ୍ ରେ ବୋର୍ଡ କାମ, ଏବଂ ଗଣିତ ଚଟଶାଳୀ YouTube ଚ୍ୟାନେଲରେ ରେକର୍ଡ କ୍ଲିପ୍।',
    },
  },
];

export const WhyChooseUs = () => {
  const { language, t } = useLanguage();

  return (
    <section className="section bg-white border-y border-slate-200">
      <div className="shell">
        <SectionTitle title={t('whyChooseUs', 'heading') as string} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title.en} className="rounded-2xl border border-slate-200 p-6">
                <div className="w-11 h-11 rounded-xl bg-gold-400/20 text-navy-900 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-navy-900">{tx(language, reason.title)}</h3>
                <p className="mt-2 text-sm sm:text-base text-navy-600 leading-relaxed">{tx(language, reason.description)}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
