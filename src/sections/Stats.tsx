import { useLanguage } from '../contexts/LanguageContext';
import { tx } from '../lib/text';

const stats = [
  { value: '5+', en: 'Core subjects', od: 'ମୁଖ୍ୟ ବିଷୟ' },
  { value: '500+', en: 'Students guided', od: 'ଛାତ୍ରଛାତ୍ରୀ' },
  { value: '150+', en: 'Mock tests a year', od: 'ବର୍ଷକୁ ମକ୍ ଟେଷ୍ଟ' },
  { value: '95%', en: 'Board success rate', od: 'ବୋର୍ଡ ସଫଳତା ହାର' },
];

export const Stats = () => {
  const { language } = useLanguage();

  return (
    <section className="pb-4">
      <div className="shell">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <div key={stat.en} className="card px-4 py-5 text-center">
              <p className="text-3xl sm:text-4xl font-extrabold text-navy-900">{stat.value}</p>
              <p className="mt-1 text-sm text-navy-600">{tx(language, stat)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
