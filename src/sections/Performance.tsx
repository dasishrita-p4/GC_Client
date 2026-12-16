import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { tx } from '../lib/text';

const points = [
  {
    title: { en: 'Weekly written test', od: 'ସାପ୍ତାହିକ ଲିଖିତ ପରୀକ୍ଷା' },
    text: { en: 'A paper on the chapters just taught, so gaps show up early.', od: 'ଏବେ ପଢ଼ାଯାଇଥିବା ଅଧ୍ୟାୟର ପେପର୍, ଯାହାଫଳରେ ଫାଙ୍କ ଶୀଘ୍ର ଦେଖାଯାଏ।' },
  },
  {
    title: { en: 'Paper review', od: 'ଖାତା ଦେଖା' },
    text: { en: 'The teacher goes through the missed steps with the class.', od: 'ଶିକ୍ଷକ କ୍ଲାସ୍ ସହ ଛାଡ଼ିଯାଇଥିବା ଷ୍ଟେପ୍ ଦେଖାନ୍ତି।' },
  },
  {
    title: { en: 'Parent update', od: 'ଅଭିଭାବକଙ୍କୁ ଖବର' },
    text: { en: 'Attendance and test progress can be discussed when a parent asks.', od: 'ଅଭିଭାବକ ପଚାରିଲେ ଉପସ୍ଥିତି ଓ ପରୀକ୍ଷା ପ୍ରଗତି କୁହାଯାଏ।' },
  },
];

export const Performance = () => {
  const { language, t } = useLanguage();

  return (
    <section className="section bg-white border-y border-slate-200">
      <div className="shell">
        <SectionTitle
          title={tx(language, { en: 'How progress is checked', od: 'ପ୍ରଗତି କିପରି ଦେଖାଯାଏ' })}
          subtitle={t('performance', 'subtitle') as string}
        />
        <div className="grid md:grid-cols-3 gap-4">
          {points.map((point, index) => (
            <article key={point.title.en} className="rounded-2xl border border-slate-200 p-6">
              <p className="text-sm font-bold text-gold-700">0{index + 1}</p>
              <h3 className="mt-2 text-lg font-bold text-navy-900">{tx(language, point.title)}</h3>
              <p className="mt-2 text-sm text-navy-600 leading-relaxed">{tx(language, point.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
