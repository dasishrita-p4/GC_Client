import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './layouts/Navbar';
import { Footer } from './layouts/Footer';
import { MobileBar } from './layouts/MobileBar';
import { HomePage } from './pages/HomePage';
import { CoursePage } from './pages/CoursePage';
import { NotFound } from './pages/NotFound';
import { BackToTop } from './components/BackToTop';

const DailyChallengePage = lazy(() => import('./pages/DailyChallengePage').then((m) => ({ default: m.DailyChallengePage })));
const QuizPage = lazy(() => import('./pages/QuizPage').then((m) => ({ default: m.QuizPage })));
const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })));
const FormulaLibraryPage = lazy(() => import('./pages/FormulaLibraryPage').then((m) => ({ default: m.FormulaLibraryPage })));

function PageFallback() {
  return <div className="min-h-[60vh] pt-28" aria-busy="true" />;
}

function ScrollManager() {
  const { pathname, hash, search } = useLocation();
  // A prefilled enquiry link only changes the query string, so it must still scroll to the form.
  const hashSearch = hash ? search : '';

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
      const timer = window.setTimeout(scrollToSection, 60);
      return () => window.clearTimeout(timer);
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
      <div className="min-h-screen bg-paper text-navy-900 pb-20 md:pb-0">
        <Navbar />
        <main>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses/:courseId" element={<CoursePage />} />
              <Route path="/daily-challenge" element={<DailyChallengePage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/formulas" element={<FormulaLibraryPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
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
