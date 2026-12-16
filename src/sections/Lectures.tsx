import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { classroomVideo } from '../data/lectures';
import { YOUTUBE_URL } from '../lib/contact';
import { tx } from '../lib/text';

export const Lectures = () => {
  const { language, t } = useLanguage();

  return (
    <section id="lectures" className="section bg-white border-y border-slate-200">
      <div className="shell">
        <SectionTitle
          title={t('lectures', 'heading') as string}
          subtitle={tx(language, {
            en: 'A classroom clip from the centre. More lessons are on the Ganita Chatasali YouTube channel.',
            od: 'କେନ୍ଦ୍ରର ଏକ ଶ୍ରେଣୀଗୃହ କ୍ଲିପ୍। ଆହୁରି କ୍ଲାସ୍ ଗଣିତ ଚଟଶାଳୀ YouTube ଚ୍ୟାନେଲରେ ଅଛି।',
          })}
        />
        <div className="grid lg:grid-cols-5 gap-6 items-center">
          <video
            controls
            aria-label={tx(language, { en: 'Classroom demo video', od: 'ଶ୍ରେଣୀଗୃହ ଡେମୋ ଭିଡିଓ' })}
            playsInline
            preload="none"
            poster={classroomVideo.poster}
            className="lg:col-span-3 w-full rounded-2xl bg-navy-950 aspect-video"
          >
            <source src={classroomVideo.src} type="video/mp4" />
          </video>
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-navy-900">
              {tx(language, { en: 'Classroom demo', od: 'ଶ୍ରେଣୀଗୃହ ଡେମୋ' })}
            </h3>
            <p className="mt-3 text-navy-600 leading-relaxed">
              {tx(language, {
                en: 'This recording shows how a class runs at the centre. Subject lectures on the channel are added as they are published, so this page does not embed placeholder videos.',
                od: 'ଏହି ରେକର୍ଡିଂ ଦେଖାଏ କେନ୍ଦ୍ରରେ କ୍ଲାସ୍ କିପରି ଚାଲେ। ଚ୍ୟାନେଲରେ ବିଷୟ କ୍ଲାସ୍ ପ୍ରକାଶ ହେଲେ ଯୋଡ଼ାଯିବ।',
              })}
            </p>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center justify-center h-11 px-5 rounded-full bg-navy-900 text-white font-semibold"
            >
              {tx(language, { en: 'Open the YouTube channel', od: 'YouTube ଚ୍ୟାନେଲ୍ ଖୋଲନ୍ତୁ' })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
