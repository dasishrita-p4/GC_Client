import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { tx } from '../lib/text';

const steps = [
  { title: { en: 'Concept', od: 'ଧାରଣା' }, desc: { en: 'The idea behind the chapter', od: 'ଅଧ୍ୟାୟ ପଛର ଧାରଣା' } },
  { title: { en: 'Explanation', od: 'ବୁଝାମଣା' }, desc: { en: 'Board work and examples', od: 'ବୋର୍ଡ କାମ ଓ ଉଦାହରଣ' } },
  { title: { en: 'Practice', od: 'ଅଭ୍ୟାସ' }, desc: { en: 'Problems from the syllabus', od: 'ପାଠ୍ୟକ୍ରମର ପ୍ରଶ୍ନ' } },
  { title: { en: 'Assessment', od: 'ମୂଲ୍ୟାଙ୍କନ' }, desc: { en: 'A written test in the week', od: 'ସପ୍ତାହରେ ଲିଖିତ ପରୀକ୍ଷା' } },
  { title: { en: 'Analysis', od: 'ବିଶ୍ଳେଷଣ' }, desc: { en: 'Which questions were missed', od: 'କେଉଁ ପ୍ରଶ୍ନ ଛାଡ଼ିଲେ' } },
  { title: { en: 'Improvement', od: 'ଉନ୍ନତି' }, desc: { en: 'A second pass on weak topics', od: 'ଦୁର୍ବଳ ଅଂଶରେ ଆଉ ଥରେ' } },
];

export const Methodology = () => {
  const { language, t } = useLanguage();

  return (
    <section className="section">
      <div className="shell">
        <SectionTitle title={t('methodology', 'heading') as string} />
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {steps.map((step, index) => (
            <li key={step.title.en} className="card p-5 flex gap-4">
              <span className="text-gold-700 font-extrabold text-lg">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-bold text-navy-900">{tx(language, step.title)}</h3>
                <p className="text-sm text-navy-600 mt-1">{tx(language, step.desc)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
