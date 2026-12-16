import { useLanguage } from '../contexts/LanguageContext';
import { Photo } from '../components/Photo';
import { SectionTitle } from '../components/SectionTitle';
import { galleryData } from '../data/gallery';
import { tx } from '../lib/text';

export const Facilities = () => {
  const { language, t } = useLanguage();

  return (
    <section id="facilities" className="section">
      <div className="shell">
        <SectionTitle
          title={t('facilities', 'heading') as string}
          subtitle={tx(language, {
            en: 'Photographs from the centre, not stock images.',
            od: 'କେନ୍ଦ୍ରର ଫଟୋ, ବାହାର ଫଟୋ ନୁହେଁ।',
          })}
        />
        <div className="grid sm:grid-cols-2 gap-4">
          {galleryData.map((item) => (
            <article key={item.id} className="relative min-h-64 rounded-2xl overflow-hidden">
              <Photo photo={item.image} sizes="(min-width: 640px) 50vw, 100vw" alt={tx(language, item.title)} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <h3 className="text-xl font-bold text-white">{tx(language, item.title)}</h3>
                <p className="mt-1 text-sm text-white/85">{tx(language, item.description)}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
