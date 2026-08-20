import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';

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

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'od' : 'en');
  };

  const navLinks = [
    { name: t('navbar', 'home'), href: '#home' },
    { name: t('navbar', 'about'), href: '#about' },
    { name: t('navbar', 'courses'), href: '#courses' },
    { name: t('navbar', 'faculty'), href: '#faculty' },
    { name: t('navbar', 'results'), href: '#results' },
    { name: t('navbar', 'contact'), href: '#contact' },
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled ? 'bg-primary-950/80 backdrop-blur-md border-b border-white/10 py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:shadow-primary-500/50 transition-shadow">
              <span className="text-xl font-bold text-white">GC</span>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold leading-tight">Ganita Chatasali</h1>
              <p className="text-[10px] text-primary-300 tracking-wider uppercase">+2 Science</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-primary-100 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 text-sm font-medium text-primary-200 hover:text-white transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{language === 'en' ? 'EN | ଓଡ଼ିଆ' : 'ଓଡ଼ିଆ | EN'}</span>
              </button>
              <Button size="sm" asChild>
                <a href="#enroll">{t('navbar', 'enrollNow')}</a>
              </Button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-primary-100 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-primary-950 border-b border-white/10 shadow-2xl py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-base font-medium text-primary-100 hover:text-white py-2 border-b border-white/5"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex flex-col gap-4 pt-2">
            <button
              onClick={toggleLanguage}
              className="flex items-center justify-center gap-2 text-sm font-medium text-primary-200 hover:text-white transition-colors py-2 glass rounded-lg"
            >
              <Globe className="w-4 h-4" />
              <span>{language === 'en' ? 'Switch to Odia (ଓଡ଼ିଆ)' : 'Switch to English'}</span>
            </button>
            <Button size="md" asChild onClick={() => setIsMobileMenuOpen(false)}>
              <a href="#enroll">{t('navbar', 'enrollNow')}</a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};
