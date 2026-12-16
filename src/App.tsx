import { Suspense, lazy, useEffect, useRef } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './layouts/Navbar';
import { Footer } from './layouts/Footer';
import { MobileBar } from './layouts/MobileBar';
import { HomePage } from './pages/HomePage';
import { NotFound } from './pages/NotFound';
import { BackToTop } from './components/BackToTop';
import { useLanguage } from './contexts/LanguageContext';
import { tx } from './lib/text';

const CoursePage = lazy(() => import('./pages/CoursePage').then((m) => ({ default: m.CoursePage })));
const DailyChallengePage = lazy(() => import('./pages/DailyChallengePage').then((m) => ({ default: m.DailyChallengePage })));
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })));
const FormulaLibraryPage = lazy(() => import('./pages/FormulaLibraryPage').then((m) => ({ default: m.FormulaLibraryPage })));
const ExamCountdownPage = lazy(() => import('./pages/ExamCountdownPage').then((m) => ({ default: m.ExamCountdownPage })));
const StudyPlannerPage = lazy(() => import('./pages/StudyPlannerPage').then((m) => ({ default: m.StudyPlannerPage })));

function PageFallback() {
  return <div className="min-h-screen" aria-busy="true" />;
}

function SkipLink() {
  const { language } = useLanguage();
  return (
    <a
      href="#main-content"
      onClick={(event) => {
        // Moves focus without adding a hash, which the router would treat as a section link.
        event.preventDefault();
        const main = document.getElementById('main-content');
        main?.focus();
        main?.scrollIntoView({ block: 'start' });
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-navy-950"
    >
      {tx(language, { en: 'Skip to main content', od: 'ମୁଖ୍ୟ ବିଷୟବସ୍ତୁକୁ ଯାଆନ୍ତୁ' })}
    </a>
  );
}

function ScrollManager() {
  const { pathname, hash, search } = useLocation();
  // A prefilled enquiry link only changes the query string, so it must still scroll to the form.
  const hashSearch = hash ? search : '';
  const lastPath = useRef(pathname);

  // After a page change, keyboard and screen-reader users start at the new page, not at the old link.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const scrollToSection = () => {
        const section = document.getElementById(id);
        if (!section) return false;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        section.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        return true;
      };
      if (scrollToSection()) return;
      // Most home sections arrive a moment after the page, so wait for the one that was asked for.
      const observer = new MutationObserver(() => {
        if (scrollToSection()) observer.disconnect();
      });
      observer.observe(document.body, { childList: true, subtree: true });
      const timer = window.setTimeout(() => observer.disconnect(), 10_000);
      return () => {
        observer.disconnect();
        window.clearTimeout(timer);
      };
    }
    window.scrollTo(0, 0);
  }, [pathname, hash, hashSearch]);

  return null;
}

function App() {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

  return (
    <BrowserRouter basename={basename}>
      <ScrollManager />
      <SkipLink />
      <div className="min-h-screen bg-paper text-navy-900 pb-20 md:pb-0">
        <Navbar />
        <p id="route-status" role="status" className="sr-only" />
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses/:courseId" element={<CoursePage />} />
              <Route path="/daily-challenge" element={<DailyChallengePage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/formulas" element={<FormulaLibraryPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/exam-countdown" element={<ExamCountdownPage />} />
              <Route path="/study-planner" element={<StudyPlannerPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <MobileBar />
        <BackToTop />
      </div>
    </BrowserRouter>
  );
}

export default App;
