import { Atom, FlaskConical, Sigma, Dna, Terminal } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { tx } from '../lib/text';

const subjects = [
  {
    icon: Atom,
    name: { en: 'Physics', od: 'ପଦାର୍ଥ ବିଜ୍ଞାନ' },
    topics: { en: 'Mechanics, thermodynamics, electromagnetism, optics, modern physics', od: 'ଯାନ୍ତ୍ରିକୀ, ତାପଗତିବିଜ୍ଞାନ, ବିଦ୍ୟୁତ୍ ଚୁମ୍ବକ, ଆଲୋକ, ଆଧୁନିକ ପଦାର୍ଥ ବିଜ୍ଞାନ' },
  },
  {
    icon: FlaskConical,
    name: { en: 'Chemistry', od: 'ରସାୟନ ବିଜ୍ଞାନ' },
    topics: { en: 'Organic, inorganic, and physical chemistry, with the practical ideas boards expect', od: 'ଜୈବ, ଅଜୈବ ଓ ଭୌତିକ ରସାୟନ, ବୋର୍ଡ ଯେଉଁ ପ୍ରାୟୋଗିକ ଧାରଣା ଚାହେଁ' },
  },
  {
    icon: Sigma,
    name: { en: 'Mathematics', od: 'ଗଣିତ' },
    topics: { en: 'Algebra, calculus, coordinate geometry, vectors, trigonometry', od: 'ବୀଜଗଣିତ, କ୍ୟାଲକୁଲସ୍, ସ୍ଥାନାଙ୍କ ଜ୍ୟାମିତି, ଭେକ୍ଟର, ତ୍ରିକୋଣମିତି' },
  },
  {
    icon: Dna,
    name: { en: 'Biology', od: 'ଜୀବବିଜ୍ଞାନ' },
    topics: { en: 'Cell biology, genetics, human physiology, botany, and zoology', od: 'ଜୀବକୋଷ, ଆନୁବଂଶିକତା, ମାନବ ଶରୀରତତ୍ତ୍ୱ, ଉଦ୍ଭିଦ ଓ ପ୍ରାଣୀ ବିଜ୍ଞାନ' },
  },
  {
    icon: Terminal,
    name: { en: 'Information Technology', od: 'ସୂଚନା ପ୍ରଯୁକ୍ତି' },
    topics: { en: 'Programming basics, logic, and the IT paper for +2', od: 'ପ୍ରୋଗ୍ରାମିଂ ଆରମ୍ଭ, ଯୁକ୍ତି, ଓ +୨ ପାଇଁ IT ପେପର୍' },
  },
];

export const Subjects = () => {
  const { language, t } = useLanguage();

  return (
    <section className="section bg-white border-y border-slate-200">
      <div className="shell">
        <SectionTitle title={t('subjects', 'heading') as string} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subjects.map((subject) => {
            const Icon = subject.icon;
            return (
              <article key={subject.name.en} className="rounded-2xl border border-slate-200 p-6">
                <div className="w-11 h-11 rounded-xl bg-navy-900 text-gold-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-navy-900">{tx(language, subject.name)}</h3>
                <p className="mt-2 text-sm text-navy-600 leading-relaxed">{tx(language, subject.topics)}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
