import { ArrowRight, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { PHONE_TEL, homeHash, phoneDisplay } from '../lib/contact';
import { tx } from '../lib/text';
import classroom from '../assets/Gallary/Gallary photo 1.jpeg';

export const Hero = () => {
  const { language, t } = useLanguage();
  const heading = t('hero', 'heading') as string;
  const words = heading.split(' ');
  const lead = words.slice(0, -1).join(' ');
  const accent = words.slice(-1).join(' ');

  const facts = [
    tx(language, { en: 'Trisulia, Cuttack', od: 'ତ୍ରିଶୁଳିଆ, କଟକ' }),
    tx(language, { en: 'Class 5 to graduate', od: 'କକ୍ଷା ୫ ରୁ ସ୍ନାତକ' }),
    'JEE · NEET · CHSE',
  ];

  return (
    <section id="home" className="pt-24 sm:pt-28 pb-12 sm:pb-16">
      <div className="shell grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
        <div>
          <p className="inline-flex items-center rounded-full bg-white border border-slate-200 px-3 py-1 text-xs sm:text-sm font-semibold tracking-wide text-navy-700">
            {t('hero', 'badge')}
          </p>
          <h1 className="mt-5 text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-navy-950 leading-[1.12]">
            {lead} <span className="text-gold-700">{accent}</span>
          </h1>
          <p className="mt-5 text-base sm:text-lg text-navy-600 leading-relaxed max-w-xl">
            {t('hero', 'subheading')}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {facts.map((fact) => (
              <li key={fact} className="rounded-full bg-navy-900 text-white text-xs sm:text-sm font-medium px-3 py-1.5">
                {fact}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button href={homeHash('courses')} size="lg">
              {t('hero', 'exploreBtn')}
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button href={`tel:${PHONE_TEL}`} variant="secondary" size="lg">
              <Phone className="w-5 h-5" />
              {phoneDisplay(language)}
            </Button>
          </div>
        </div>

        <div className="relative">
          <img
            src={classroom}
            alt={tx(language, {
              en: 'Students in a Ganita Chatasali classroom during a science lesson',
              od: 'ଗଣିତ ଚଟଶାଳୀର ଶ୍ରେଣୀଗୃହରେ ବିଜ୍ଞାନ କ୍ଲାସ୍',
            })}
            className="w-full aspect-[4/3] object-cover rounded-3xl border border-slate-200 shadow-[0_16px_40px_rgba(18,38,60,0.12)]"
          />
        </div>
      </div>
    </section>
  );
};
