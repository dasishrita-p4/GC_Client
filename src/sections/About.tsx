import { Check } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { tx } from '../lib/text';

const steps = [
  { en: 'Learn', od: 'ଶିଖନ୍ତୁ' },
  { en: 'Understand', od: 'ବୁଝନ୍ତୁ' },
  { en: 'Practice', od: 'ଅଭ୍ୟାସ' },
  { en: 'Test', od: 'ପରୀକ୍ଷା' },
  { en: 'Achieve', od: 'ସଫଳତା' },
];

export const About = () => {
  const { language, t } = useLanguage();
  const points = t('about', 'points');

  return (
    <section id="about" className="section">
      <div className="shell grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-7">
          <SectionTitle title={t('about', 'heading') as string} align="left" />
          <h3 className="text-xl sm:text-2xl font-semibold text-navy-900 -mt-4 mb-4">
            {t('about', 'subheading')}
          </h3>
          <p className="text-navy-600 leading-relaxed mb-6">{t('about', 'content')}</p>
          <ul className="grid sm:grid-cols-2 gap-3">
            {Array.isArray(points) && points.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm sm:text-base text-navy-800">
                <Check className="w-5 h-5 text-gold-700 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <ol className="card p-6 sm:p-8 space-y-4">
            {steps.map((step, index) => (
              <li key={step.en} className="flex items-center gap-4">
                <span className="w-9 h-9 rounded-full bg-navy-900 text-gold-400 text-sm font-bold inline-flex items-center justify-center">
                  {index + 1}
                </span>
                <span className="text-lg font-semibold text-navy-900">{tx(language, step)}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
};
