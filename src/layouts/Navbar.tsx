import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';
import logoImg from '../assets/Gallary/logo.jpeg';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'od' : 'en');
  };

  const navLinks = [
    { name: t('navbar', 'home'), href: '#home' },
    { name: t('navbar', 'about'), href: '#about' },
    { name: t('navbar', 'courses'), href: '#courses' },
    { name: t('navbar', 'faculty'), href: '#faculty' },
    { name: t('navbar', 'lectures') || "Lectures", href: '#lectures' },
    { name: t('navbar', 'gallery') || "Gallery", href: '#gallery' },
    { name: t('navbar', 'results'), href: '#results' },
    { name: t('navbar', 'contact'), href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-primary-950/90 backdrop-blur-xl border-b border-white/10 py-2.5 sm:py-3 shadow-lg shadow-black/20'
          : 'bg-gradient-to-b from-primary-950/80 to-transparent py-3.5 sm:py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-primary-900 border border-white/20 flex items-center justify-center shadow-lg shadow-primary-500/20 group-hover:border-cyan-400 transition-all shrink-0">
              <img 
                src={logoImg} 
                alt="Ganita Chatasali Logo" 
                className="w-full h-full object-contain p-0.5"
              />
            </div>
            <div>
              <h1 className="text-base sm:text-lg lg:text-xl font-bold leading-tight text-white group-hover:text-cyan-300 transition-colors">
                Ganita Chatasali
              </h1>
              <p className="text-[10px] text-primary-300 tracking-wider uppercase font-semibold">
                +2 Science Coaching
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <div className="flex items-center gap-4 xl:gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs xl:text-sm font-medium text-primary-100 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-cyan-400 hover:after:w-full after:transition-all after:duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-3 border-l border-white/10 pl-5">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-1.5 text-xs xl:text-sm font-medium text-primary-200 hover:text-white transition-colors px-2.5 py-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
                title="Switch Language"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>{language === 'en' ? 'EN | ଓଡ଼ିଆ' : 'ଓଡ଼ିଆ | EN'}</span>
              </button>
              <Button href="#enroll" size="sm">
                {t('navbar', 'enrollNow')}
              </Button>
            </div>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center gap-2.5 lg:hidden">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 text-xs font-semibold text-primary-200 px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{language === 'en' ? 'ଓଡ଼ିଆ' : 'EN'}</span>
            </button>
            <button
              className="p-2 rounded-xl text-primary-100 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-white" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden fixed inset-0 top-[65px] bg-black/60 backdrop-blur-sm z-40"
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Slide-down Menu */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-primary-950/98 backdrop-blur-2xl border-b border-white/15 shadow-2xl py-6 px-6 z-50 flex flex-col gap-3"
            >
              <div className="flex flex-col divide-y divide-white/5">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-base font-medium text-primary-100 hover:text-cyan-400 py-2.5 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-3 border-t border-white/10">
                <Button
                  href="#enroll"
                  size="md"
                  className="w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {t('navbar', 'enrollNow')}
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};
