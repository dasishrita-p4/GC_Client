import { Navbar } from './layouts/Navbar';
import { Hero } from './sections/Hero';
import { Stats } from './sections/Stats';
import { About } from './sections/About';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { Courses } from './sections/Courses';
import { Subjects } from './sections/Subjects';
import { Faculty } from './sections/Faculty';
import { Lectures } from './sections/Lectures';
import { Methodology } from './sections/Methodology';
import { Performance } from './sections/Performance';
import { Facilities } from './sections/Facilities';
import { Gallery } from './sections/Gallery';
import { Results } from './sections/Results';
import { Testimonials } from './sections/Testimonials';
import { CTA } from './sections/CTA';
import { Contact } from './sections/Contact';
import { Footer } from './layouts/Footer';

function App() {
  return (
    <div className="bg-primary-950 min-h-screen text-foreground selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <About />
        <WhyChooseUs />
        <Courses />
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
      </main>
      <Footer />
    </div>
  );
}

export default App;
