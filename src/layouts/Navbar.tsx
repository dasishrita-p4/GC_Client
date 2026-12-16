import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';
import { homeHash } from '../lib/contact';
import logoImg from '../assets/Gallary/logo.jpeg';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { name: t('navbar', 'home'), href: homeHash('home') },
    { name: t('navbar', 'courses'), href: homeHash('courses') },
    { name: t('navbar', 'faculty'), href: homeHash('faculty') },
    { name: t('navbar', 'results'), href: homeHash('results') },
    { name: t('navbar', 'contact'), href: homeHash('contact') },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 bg-navy-950 text-white', isScrolled ? 'shadow-lg shadow-navy-950/20' : '')}>
      <div className="shell">
        <div className="flex items-center justify-between h-16 sm:h-[4.25rem]">
          <a href={homeHash('home')} className="flex items-center gap-2.5 min-w-0">
            <img src={logoImg} alt="" className="w-10 h-10 rounded-lg object-cover bg-white shrink-0" />
            <span className="min-w-0">
              <span className="block text-sm sm:text-base font-bold leading-tight truncate">Ganita Chatasali</span>
              <span className="block text-[10px] sm:text-xs text-gold-400 font-medium tracking-wide">+2 Science Coaching</span>
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-sm font-medium text-navy-100 hover:text-white">
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'od' : 'en')}
              className="text-sm font-semibold text-gold-400 hover:text-gold-300 cursor-pointer"
            >
              {language === 'en' ? 'ଓଡ଼ିଆ' : 'EN'}
            </button>
            <Button href={homeHash('enroll')} size="sm">
              {t('navbar', 'enrollNow')}
            </Button>
          </nav>

          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'od' : 'en')}
              className="text-xs font-semibold text-gold-400 px-2.5 py-1.5 cursor-pointer"
            >
              {language === 'en' ? 'ଓଡ଼ିଆ' : 'EN'}
            </button>
            <button
              type="button"
              className="p-2 rounded-lg text-white cursor-pointer"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav className="lg:hidden border-t border-white/10 bg-navy-950 px-4 py-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="block py-3 text-base font-medium text-white border-b border-white/10"
            >
              {link.name}
            </a>
          ))}
          <Button href={homeHash('enroll')} size="md" className="w-full mt-3" onClick={closeMenu}>
            {t('navbar', 'enrollNow')}
          </Button>
        </nav>
      )}
    </header>
  );
};
