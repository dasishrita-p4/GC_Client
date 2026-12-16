import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, CheckCircle2, ChevronDown } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { Segmented } from '../components/learn/Segmented';
import { courseLevels, courses, subjectLabel, type Course, type CourseLevel } from '../data/courses';
import { enquiryTo } from '../lib/contact';
import { tx } from '../lib/text';

function CourseCard({ course }: { course: Course }) {
  const { language } = useLanguage();
  const t = (copy: { en: string; od: string }) => tx(language, copy);

  return (
    <article className="card flex flex-col overflow-hidden h-full">
      <div className="h-1.5 bg-navy-900" />
      <div className="p-5 sm:p-6 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">{t(course.target)}</p>
        <h3 className="mt-2 text-xl font-bold text-navy-900">{t(course.title)}</h3>
        <p className="mt-2 text-sm text-navy-600 leading-relaxed">{t(course.description)}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t({ en: 'Subjects', od: 'ବିଷୟ' })}>
          {course.subjects.map((subject) => (
            <li key={subject} className="text-[11px] font-medium px-2 py-1 rounded-md bg-navy-50 text-navy-700">
              {t(subjectLabel(subject))}
            </li>
          ))}
        </ul>

        <ul className="mt-4 space-y-2 text-sm text-navy-700" aria-label={t({ en: 'Highlights', od: 'ମୁଖ୍ୟ ବିଶେଷତା' })}>
          {course.highlights.map((item) => (
            <li key={item.en} className="flex gap-2">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-gold-700" aria-hidden="true" />
              <span>{t(item)}</span>
            </li>
          ))}
        </ul>

        <details className="group mt-4 rounded-xl border border-slate-200 px-3 py-2 text-sm">
          <summary className="flex items-center justify-between gap-2 cursor-pointer font-semibold text-navy-900 list-none [&::-webkit-details-marker]:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-md">
            {t({ en: 'Learning outcomes', od: 'ଶିକ୍ଷଣ ଫଳାଫଳ' })}
            <ChevronDown className="w-4 h-4 transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <ul className="mt-2 mb-1 list-disc pl-5 space-y-1.5 text-navy-600">
            {course.outcomes.map((item) => (
              <li key={item.en}>{t(item)}</li>
            ))}
          </ul>
        </details>

        <p className="mt-4 flex gap-2 text-sm text-navy-600 flex-1">
          <CalendarClock className="w-4 h-4 mt-0.5 shrink-0 text-navy-500" aria-hidden="true" />
          <span>
            <span className="font-semibold text-navy-800">{t({ en: 'Batch: ', od: 'ବ୍ୟାଚ୍: ' })}</span>
            {t(course.batch)}
          </span>
        </p>

        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link
            to={`/courses/${course.id}`}
            className="col-span-2 inline-flex items-center justify-center gap-1.5 h-11 rounded-full btn-navy text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            {t({ en: 'View details', od: 'ବିବରଣୀ ଦେଖନ୍ତୁ' })}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to={enquiryTo({ course: course.id })}
            className="inline-flex items-center justify-center h-11 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            {t({ en: 'Admission enquiry', od: 'ନାମ ଲେଖା ପଚାର' })}
          </Link>
          <Link
            to={enquiryTo({ course: course.id, intent: 'demo' })}
            className="inline-flex items-center justify-center h-11 rounded-full border border-slate-300 bg-white text-navy-900 text-sm font-semibold hover:border-navy-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
          >
            {t({ en: 'Free demo class', od: 'ମାଗଣା ଡେମୋ କ୍ଲାସ୍' })}
          </Link>
        </div>
      </div>
    </article>
  );
}

export const Courses = () => {
  const { language, t } = useLanguage();
  const [level, setLevel] = useState<CourseLevel | 'all'>('all');
  const visible = level === 'all' ? courses : courses.filter((course) => course.level === level);

  return (
    <section id="courses" className="section">
      <div className="shell">
        <SectionTitle
          title={t('courses', 'heading') as string}
          subtitle={tx(language, {
            en: 'Fees, batch timings and batch size are not listed online. Send an enquiry and a counsellor will share them.',
            od: 'ଫି, ବ୍ୟାଚ୍ ସମୟ ଓ ବ୍ୟାଚ୍ ଆକାର ଅନଲାଇନରେ ଦିଆଯାଇନାହିଁ। ପଚାର ପଠାନ୍ତୁ, ପରାମର୍ଶଦାତା ଜଣାଇବେ।',
          })}
        />
        <div className="mb-6 flex justify-center">
          <Segmented<CourseLevel | 'all'>
            label={tx(language, { en: 'Filter courses by class', od: 'କକ୍ଷା ଅନୁସାରେ ପାଠ୍ୟକ୍ରମ ଛାଣନ୍ତୁ' })}
            size="sm"
            value={level}
            onChange={setLevel}
            options={[
              { id: 'all', label: tx(language, { en: 'All courses', od: 'ସବୁ ପାଠ୍ୟକ୍ରମ' }) },
              ...courseLevels.map((item) => ({ id: item.id, label: tx(language, item.label) })),
            ]}
          />
        </div>
        <p className="sr-only" role="status" aria-live="polite">
          {tx(language, {
            en: `${visible.length} courses shown`,
            od: `${visible.length} ଟି ପାଠ୍ୟକ୍ରମ ଦେଖାଯାଉଛି`,
          })}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visible.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
};
