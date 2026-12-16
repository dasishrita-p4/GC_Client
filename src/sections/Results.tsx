import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { tx } from '../lib/text';

const stats = [
  { value: '95%+', en: 'Board success rate', od: 'ବୋର୍ଡ ସଫଳତା ହାର' },
  { value: '92%', en: 'Students improving', od: 'ଉନ୍ନତି କରୁଥିବା ଛାତ୍ର' },
  { value: '100+', en: 'Competitive selections', od: 'ପ୍ରତିଯୋଗିତା ଚୟନ' },
  { value: '500+', en: 'Students mentored', od: 'ମାର୍ଗଦର୍ଶନ ପାଇଥିବା ଛାତ୍ର' },
];

export const Results = () => {
  const { language, t } = useLanguage();

  return (
    <section id="results" className="section">
      <div className="shell">
        <SectionTitle
          title={t('results', 'heading') as string}
          subtitle={tx(language, {
            en: 'Centre-wide figures. Individual marksheets are added only when a student and family agree to publish them.',
            od: 'କେନ୍ଦ୍ରର ସାମଗ୍ରିକ ସଂଖ୍ୟା। ବ୍ୟକ୍ତିଗତ ମାର୍କସିଟ୍ କେବଳ ଛାତ୍ର ଓ ପରିବାର ରାଜି ହେଲେ ଯୋଡ଼ାଯିବ।',
          })}
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.en} className="rounded-2xl bg-navy-900 text-white px-4 py-8 text-center">
              <p className="text-4xl sm:text-5xl font-extrabold text-gold-400">{stat.value}</p>
              <p className="mt-2 text-sm text-navy-100">{tx(language, stat)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
