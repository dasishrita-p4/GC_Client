import { useState } from 'react';
import { MessageCircle, Trophy } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { CountUp } from '../components/CountUp';
import { Reveal } from '../components/Reveal';
import { Segmented } from '../components/learn/Segmented';
import { achievements } from '../data/achievements';
import { whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';

const stats = [
  { value: '95%+', en: 'Board success rate', od: 'ବୋର୍ଡ ସଫଳତା ହାର' },
  { value: '92%', en: 'Students improving', od: 'ଉନ୍ନତି କରୁଥିବା ଛାତ୍ର' },
  { value: '100+', en: 'Competitive selections', od: 'ପ୍ରତିଯୋଗିତା ଚୟନ' },
  { value: '500+', en: 'Students mentored', od: 'ମାର୍ଗଦର୍ଶନ ପାଇଥିବା ଛାତ୍ର' },
];

const years = [...new Set(achievements.map((item) => item.academicYear))].sort().reverse();

export const Results = () => {
  const { language, t } = useLanguage();
  const [year, setYear] = useState<string>('all');
  const shown = year === 'all' ? achievements : achievements.filter((item) => item.academicYear === year);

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
          {stats.map((stat, index) => (
            <Reveal key={stat.en} delay={index * 0.05}>
              <div className="rounded-2xl bg-navy-900 text-white px-4 py-8 text-center h-full">
                <p className="text-4xl sm:text-5xl font-extrabold text-gold-400">
                  <CountUp raw={stat.value} />
                </p>
                <p className="mt-2 text-sm text-navy-100">{tx(language, stat)}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h3 className="text-2xl font-bold text-navy-900">
              {tx(language, { en: 'Student achievements', od: 'ଛାତ୍ରଛାତ୍ରୀଙ୍କ ସଫଳତା' })}
            </h3>
            {years.length > 1 && (
              <Segmented<string>
                label={tx(language, { en: 'Academic year', od: 'ଶିକ୍ଷାବର୍ଷ' })}
                size="sm"
                value={year}
                onChange={setYear}
                options={[{ id: 'all', label: tx(language, { en: 'All years', od: 'ସବୁ ବର୍ଷ' }) }, ...years.map((item) => ({ id: item, label: item }))]}
              />
            )}
          </div>

          {achievements.length === 0 ? (
            <div className="mt-5 card p-8 text-center">
              <Trophy className="w-10 h-10 mx-auto text-gold-700" aria-hidden="true" />
              <p className="mt-3 text-lg font-bold text-navy-900">
                {tx(language, { en: 'Individual results will appear here', od: 'ବ୍ୟକ୍ତିଗତ ଫଳାଫଳ ଏଠାରେ ଦେଖାଯିବ' })}
              </p>
              <p className="mt-2 max-w-xl mx-auto text-navy-600 leading-relaxed">
                {tx(language, {
                  en: 'We publish a student\'s name, marks, rank or photograph only after checking the official result and getting the written consent of the student and family. We do not show sample or made-up results.',
                  od: 'ଆମେ ସରକାରୀ ଫଳାଫଳ ଯାଞ୍ଚ କରି ଏବଂ ଛାତ୍ର ଓ ପରିବାରର ଲିଖିତ ସମ୍ମତି ପାଇବା ପରେ ହିଁ ନାମ, ମାର୍କ, ର୍ୟାଙ୍କ କିମ୍ବା ଫଟୋ ପ୍ରକାଶ କରୁ। ନମୁନା କିମ୍ବା ମନଗଢ଼ା ଫଳାଫଳ ଦେଖାଉନାହୁଁ।',
                })}
              </p>
              <a
                href={whatsappLink('Hello, I would like to know about recent results at Ganita Chatasali.')}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                {tx(language, { en: 'Ask about recent results', od: 'ସଦ୍ୟତମ ଫଳାଫଳ ବିଷୟରେ ପଚାରନ୍ତୁ' })}
              </a>
            </div>
          ) : (
            <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {shown.map((item) => (
                <li key={item.id}>
                  <article className="card h-full overflow-hidden flex flex-col">
                    {item.photo && (
                      <img
                        src={item.photo}
                        alt={tx(language, item.student)}
                        loading="lazy"
                        decoding="async"
                        width={640}
                        height={480}
                        className="w-full aspect-[4/3] object-cover object-top"
                      />
                    )}
                    <div className="p-5 flex flex-col flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gold-700">
                        {tx(language, item.exam)} · {item.academicYear}
                      </p>
                      <h4 className="mt-2 text-xl font-bold text-navy-900">{tx(language, item.student)}</h4>
                      <p className="mt-2 inline-flex items-center gap-2 text-2xl font-extrabold text-navy-950">
                        <Trophy className="w-5 h-5 text-gold-700" aria-hidden="true" />
                        {tx(language, item.result)}
                      </p>
                      {item.story && <p className="mt-3 text-sm text-navy-600 leading-relaxed">“{tx(language, item.story)}”</p>}
                    </div>
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};
