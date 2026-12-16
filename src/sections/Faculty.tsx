import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Photo } from '../components/Photo';
import { SectionTitle } from '../components/SectionTitle';
import { courses } from '../data/courses';
import { facultyData, type Faculty as FacultyMember } from '../data/faculty';
import { whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';
import { cn } from '../lib/utils';

function FacultyCard({ faculty }: { faculty: FacultyMember }) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const t = (copy: { en: string; od: string }) => tx(language, copy);

  const teaches = faculty.teaches ?? [];
  const relatedCourses = courses.filter((course) => course.subjects.some((subject) => teaches.includes(subject)));
  // Staff roles with no subject or confirmed qualification have nothing extra to expand.
  const expandable = relatedCourses.length > 0 || Boolean(faculty.qualification);

  const message = t({
    en: `Hello, I would like to know about ${faculty.subject.en} classes at Ganita Chatasali.`,
    od: `ନମସ୍କାର, ଗଣିତ ଚଟଶାଳୀରେ ${faculty.subject.od} କ୍ଲାସ୍ ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।`,
  });

  return (
    <article className="card overflow-hidden self-start">
      <div className="relative aspect-[4/5] bg-navy-100">
        <Photo
          photo={faculty.image}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          alt={t(faculty.name)}
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-navy-950 via-navy-950/80 to-transparent">
          <p className="text-xs font-semibold text-gold-400">{t(faculty.subject)}</p>
          <h3 className="text-xl font-bold text-white leading-tight">{t(faculty.name)}</h3>
          <p className="text-sm text-white/85">{t(faculty.title)}</p>
        </div>
      </div>
      <div className="p-4 text-sm text-navy-600">
        <p>{t(faculty.specialization)}</p>
        <p className="mt-2 font-semibold text-navy-900">
          {t({ en: 'Experience', od: 'ଅଭିଜ୍ଞତା' })}: {t(faculty.experience)}
        </p>

        {expandable && (
          <>
            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((value) => !value)}
              className="mt-3 inline-flex items-center gap-1.5 h-10 px-3 -ml-3 rounded-full text-sm font-semibold text-navy-900 hover:bg-navy-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              {open ? t({ en: 'Hide profile', od: 'ପ୍ରୋଫାଇଲ୍ ଲୁଚାନ୍ତୁ' }) : t({ en: 'View profile', od: 'ପ୍ରୋଫାଇଲ୍ ଦେଖନ୍ତୁ' })}
              <ChevronDown className={cn('w-4 h-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
            </button>
            <div id={panelId} hidden={!open} className="mt-2 space-y-3 border-t border-slate-200 pt-3">
              {faculty.qualification && (
                <p>
                  <span className="font-semibold text-navy-900">{t({ en: 'Qualification: ', od: 'ଯୋଗ୍ୟତା: ' })}</span>
                  {t(faculty.qualification)}
                </p>
              )}
              {relatedCourses.length > 0 && (
                <div>
                  <p className="font-semibold text-navy-900">
                    {t({ en: `Courses that include ${faculty.subject.en}`, od: `${faculty.subject.od} ଥିବା ପାଠ୍ୟକ୍ରମ` })}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {relatedCourses.map((course) => (
                      <li key={course.id}>
                        <Link
                          to={`/courses/${course.id}`}
                          className="inline-flex items-center h-8 px-3 rounded-full bg-navy-50 text-xs font-semibold text-navy-800 hover:bg-navy-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                        >
                          {t(course.title)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              <a
                href={whatsappLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {t({ en: 'Ask about these classes', od: 'ଏହି କ୍ଲାସ୍ ବିଷୟରେ ପଚାରନ୍ତୁ' })}
              </a>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export const Faculty = () => {
  const { t } = useLanguage();

  return (
    <section id="faculty" className="section">
      <div className="shell">
        <SectionTitle title={t('faculty', 'heading') as string} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {facultyData.map((faculty) => (
            <FacultyCard key={faculty.id} faculty={faculty} />
          ))}
        </div>
      </div>
    </section>
  );
};
