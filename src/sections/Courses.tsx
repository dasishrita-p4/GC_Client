import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { courses } from '../data/courses';
import { tx } from '../lib/text';

export const Courses = () => {
  const { language, t } = useLanguage();

  return (
    <section id="courses" className="section">
      <div className="shell">
        <SectionTitle title={t('courses', 'heading') as string} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {courses.map((course) => (
            <article key={course.id} className="card flex flex-col overflow-hidden">
              <div className="h-1.5 bg-navy-900" />
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                  {tx(language, course.target)}
                </p>
                <h3 className="mt-2 text-xl font-bold text-navy-900">{tx(language, course.title)}</h3>
                <p className="mt-2 text-sm text-navy-600 leading-relaxed flex-1">{tx(language, course.description)}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {course.subjects.map((subject) => (
                    <span key={subject} className="text-[11px] font-medium px-2 py-1 rounded-md bg-navy-50 text-navy-700">
                      {subject}
                    </span>
                  ))}
                </div>
                <Link
                  to={`/courses/${course.id}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-gold-700"
                >
                  {tx(language, { en: 'View course', od: 'ପାଠ୍ୟକ୍ରମ ଦେଖନ୍ତୁ' })}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
