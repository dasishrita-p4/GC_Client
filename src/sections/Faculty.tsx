import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { facultyData } from '../data/faculty';
import { tx } from '../lib/text';

export const Faculty = () => {
  const { language, t } = useLanguage();

  return (
    <section id="faculty" className="section">
      <div className="shell">
        <SectionTitle title={t('faculty', 'heading') as string} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facultyData.map((faculty) => (
            <article key={faculty.id} className="card overflow-hidden">
              <div className="relative aspect-[4/5] bg-navy-100">
                <img
                  src={faculty.image}
                  alt={tx(language, faculty.name)}
                  className="absolute inset-0 w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent">
                  <p className="text-xs font-semibold text-gold-400">{tx(language, faculty.subject)}</p>
                  <h3 className="text-xl font-bold text-white leading-tight">{tx(language, faculty.name)}</h3>
                  <p className="text-sm text-white/85">{tx(language, faculty.title)}</p>
                </div>
              </div>
              <div className="p-4 text-sm text-navy-600">
                <p>{tx(language, faculty.specialization)}</p>
                <p className="mt-2 font-semibold text-navy-900">
                  {tx(language, { en: 'Experience', od: 'ଅଭିଜ୍ଞତା' })}: {tx(language, faculty.experience)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
