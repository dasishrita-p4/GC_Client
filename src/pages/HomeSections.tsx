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

/** Everything below the first screen of the home page. Loaded separately so the top appears sooner. */
export default function HomeSections() {
  return (
    <>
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
