import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './layouts/Navbar';
import { Footer } from './layouts/Footer';
import { MobileBar } from './layouts/MobileBar';
import { HomePage } from './pages/HomePage';
import { CoursePage } from './pages/CoursePage';
import { NotFound } from './pages/NotFound';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      const scrollToSection = () => {
        const section = document.getElementById(id);
        if (!section) return false;
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return true;
      };
      if (scrollToSection()) return;
      const timer = window.setTimeout(scrollToSection, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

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
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/courses/:courseId" element={<CoursePage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <MobileBar />
      </div>
    </BrowserRouter>
  );
}

export default App;
