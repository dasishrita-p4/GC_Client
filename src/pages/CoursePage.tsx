import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CalendarClock, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Seo } from '../components/Seo';
import { courseSeo } from '../lib/courseSeo';
import { courses, getCourse, subjectLabel } from '../data/courses';
import { enquiryTo, homeHash, phoneDisplay, PHONE_TEL, whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';
import { NotFound } from './NotFound';

export function CoursePage() {
  const { courseId } = useParams();
  const { language } = useLanguage();
  const course = getCourse(courseId ?? '');

  const seo = useMemo(() => course && courseSeo(course), [course]);

  if (!course || !seo) return <NotFound />;

  const title = tx(language, course.title);
  const message = tx(language, {
    en: `Hello, I want admission details for ${course.title.en} at Ganita Chatasali.`,
    od: `ନମସ୍କାର, ମୁଁ ଗଣିତ ଚଟଶାଳୀରେ ${course.title.od} ପାଇଁ ନାମ ଲେଖାଇବା ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।`,
  });

  return (
    <article className="pt-24 sm:pt-28 pb-16">
      <Seo page={seo} />
      <div className="shell">
        <a
          href={homeHash('courses')}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white border border-slate-200 text-sm font-semibold text-navy-900 hover:border-navy-400"
        >
          <ArrowLeft className="w-4 h-4" />
          {tx(language, { en: 'Back to all courses', od: 'ସବୁ ପାଠ୍ୟକ୍ରମକୁ ଫେରନ୍ତୁ' })}
        </a>

        <div className="mt-6 grid lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-wide text-gold-700">{tx(language, course.target)}</p>
            <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold text-navy-950 tracking-tight">{title}</h1>
            <p className="mt-4 text-lg text-navy-600 leading-relaxed max-w-2xl">{tx(language, course.detail)}</p>
            <h2 className="mt-8 text-lg font-bold text-navy-900">{tx(language, { en: 'Subjects', od: 'ବିଷୟ' })}</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {course.subjects.map((subject) => (
                <li key={subject} className="px-3 py-1.5 rounded-full bg-white border border-slate-200 text-sm font-medium text-navy-800">
                  {tx(language, subjectLabel(subject))}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              <section className="card p-5">
                <h2 className="text-lg font-bold text-navy-900">{tx(language, { en: 'Highlights', od: 'ମୁଖ୍ୟ ବିଶେଷତା' })}</h2>
                <ul className="mt-3 space-y-2 text-sm text-navy-700">
                  {course.highlights.map((item) => (
                    <li key={item.en} className="flex gap-2">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-gold-700" aria-hidden="true" />
                      <span>{tx(language, item)}</span>
                    </li>
                  ))}
                </ul>
              </section>
              <section className="card p-5">
                <h2 className="text-lg font-bold text-navy-900">{tx(language, { en: 'Learning outcomes', od: 'ଶିକ୍ଷଣ ଫଳାଫଳ' })}</h2>
                <ul className="mt-3 list-disc pl-5 space-y-2 text-sm text-navy-700">
                  {course.outcomes.map((item) => (
                    <li key={item.en}>{tx(language, item)}</li>
                  ))}
                </ul>
              </section>
            </div>
            <p className="mt-4 flex gap-2 text-sm text-navy-600">
              <CalendarClock className="w-4 h-4 mt-0.5 shrink-0 text-navy-500" aria-hidden="true" />
              <span>
                <span className="font-semibold text-navy-800">{tx(language, { en: 'Batch: ', od: 'ବ୍ୟାଚ୍: ' })}</span>
                {tx(language, course.batch)}
              </span>
            </p>
          </div>

          <aside className="lg:col-span-5">
            <div className="card p-6 sm:p-7 lg:sticky lg:top-24">
              <h2 className="text-xl font-bold text-navy-950">
                {tx(language, { en: 'Ask about this course', od: 'ଏହି ପାଠ୍ୟ ବିଷୟରେ ପଚାରନ୍ତୁ' })}
              </h2>
              <p className="mt-2 text-sm text-navy-600 leading-relaxed">
                {tx(language, {
                  en: 'Fees, batch size, and timings are shared when you enquire. English and Odia medium batches depend on the class.',
                  od: 'ଫି, ବ୍ୟାଚ୍ ଆକାର ଓ ସମୟ ପଚାରିଲେ ଜଣାଯିବ। ଇଂରାଜୀ ଓ ଓଡ଼ିଆ ମାଧ୍ୟମ ବ୍ୟାଚ୍ କକ୍ଷା ଉପରେ ନିର୍ଭର କରେ।',
                })}
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <a
                  href={whatsappLink(message)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-gold-500 text-navy-950 font-semibold"
                >
                  {tx(language, { en: 'Enquire on WhatsApp', od: 'WhatsApp ରେ ପଚାରନ୍ତୁ' })}
                </a>
                <Link
                  to={enquiryTo({ course: course.id })}
                  className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-slate-300 bg-white font-semibold text-navy-900"
                >
                  {tx(language, { en: 'Admission form', od: 'ନାମ ଲେଖା ଫର୍ମ' })}
                </Link>
                <Link
                  to={enquiryTo({ course: course.id, intent: 'demo' })}
                  className="inline-flex items-center justify-center h-12 px-6 rounded-full border border-slate-300 bg-white font-semibold text-navy-900"
                >
                  {tx(language, { en: 'Book a free demo class', od: 'ମାଗଣା ଡେମୋ କ୍ଲାସ୍ ବୁକ୍ କରନ୍ତୁ' })}
                </Link>
                <a href={`tel:${PHONE_TEL}`} className="text-center text-sm font-semibold text-navy-700 hover:text-navy-950">
                  {tx(language, { en: 'Or call', od: 'କିମ୍ବା ଫୋନ୍ କରନ୍ତୁ' })} {phoneDisplay(language)}
                </a>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-bold text-navy-900">{tx(language, { en: 'Other programmes', od: 'ଅନ୍ୟ ପାଠ୍ୟକ୍ରମ' })}</h2>
            <a href={homeHash('courses')} className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-navy-800 hover:text-gold-700">
              {tx(language, { en: 'All courses', od: 'ସବୁ ପାଠ୍ୟକ୍ରମ' })}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {courses.filter((item) => item.id !== course.id).map((item) => (
              <li key={item.id}>
                <Link to={`/courses/${item.id}`} className="card block p-4 hover:border-navy-300">
                  <span className="block font-bold text-navy-900">{tx(language, item.title)}</span>
                  <span className="block text-sm text-navy-500 mt-1">{tx(language, item.target)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
