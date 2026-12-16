import { useLanguage } from '../contexts/LanguageContext';
import { Seo } from '../components/Seo';
import { tx } from '../lib/text';
import { Hero } from '../sections/Hero';
import { ConceptLab } from '../sections/ConceptLab';
import { Practice } from '../sections/Practice';
import { About } from '../sections/About';
import { WhyChooseUs } from '../sections/WhyChooseUs';
import { Courses } from '../sections/Courses';
import { Visit } from '../sections/Visit';
import { Subjects } from '../sections/Subjects';
import { Faculty } from '../sections/Faculty';
import { Lectures } from '../sections/Lectures';
import { Methodology } from '../sections/Methodology';
import { Performance } from '../sections/Performance';
import { Facilities } from '../sections/Facilities';
import { Gallery } from '../sections/Gallery';
import { Results } from '../sections/Results';
import { Testimonials } from '../sections/Testimonials';
import { CTA } from '../sections/CTA';
import { Contact } from '../sections/Contact';

export function HomePage() {
  const { language } = useLanguage();

  return (
    <>
      <Seo
        title={tx(language, {
          en: 'Ganita Chatasali | +2 Science Coaching in Trisulia, Cuttack',
          od: 'ଗଣିତ ଚଟଶାଳୀ | ତ୍ରିଶୁଳିଆ, କଟକରେ +୨ ବିଜ୍ଞାନ କୋଚିଂ',
        })}
        description={tx(language, {
          en: 'Ganita Chatasali is a science coaching centre at Madhuban, Trisulia, Barang, Cuttack for Classes 5–12, +2 Science (CHSE), JEE and NEET. English and Odia medium.',
          od: 'ଗଣିତ ଚଟଶାଳୀ ମଧୁବନ, ତ୍ରିଶୁଳିଆ, ବାରଙ୍ଗ, କଟକରେ କକ୍ଷା ୫–୧୨, +୨ ବିଜ୍ଞାନ (CHSE), JEE ଓ NEET ପାଇଁ ବିଜ୍ଞାନ କୋଚିଂ। ଇଂରାଜୀ ଓ ଓଡ଼ିଆ ମାଧ୍ୟମ।',
        })}
      />
      <Hero />
      <ConceptLab />
      <Practice />
      <About />
      <WhyChooseUs />
      <Courses />
      <Visit />
      <Subjects />
      <Faculty />
      <Lectures />
      <Methodology />
      <Performance />
      <Facilities />
      <Gallery />
      <Results />
      <Testimonials />
      <CTA />
      <Contact />
    </>
  );
}
