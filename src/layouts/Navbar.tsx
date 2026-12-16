import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Monitor, Moon, Sun, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { Button } from '../components/Button';
import { cn } from '../lib/utils';
import { homeHash } from '../lib/contact';
import { tx } from '../lib/text';
import { practiceLinks, type PracticeLink } from '../data/practiceLinks';
import logoImg from '../assets/optimized/logo-96.webp';

const practiceRoutes = practiceLinks.filter((link) => !link.hash).map((link) => link.to);

function PracticeItem({ link, className, onNavigate }: { link: PracticeLink; className: string; onNavigate: () => void }) {
  const { language } = useLanguage();
  const content = tx(language, link.label);
  if (link.hash) {
    return (
      <a href={homeHash(link.hash)} className={className} onClick={onNavigate}>
        {content}
      </a>
    );
  }
  return (
    <Link to={link.to} className={className} onClick={onNavigate}>
      {content}
    </Link>
  );
}

function PracticeMenu({ active }: { active: boolean }) {
  const { language, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('mousedown', onPointer);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapper} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'practice-menu' : undefined}
        onClick={() => setOpen((value) => !value)}
        className={cn('inline-flex items-center gap-1 text-sm font-medium hover:text-white cursor-pointer', active ? 'text-gold-400' : 'text-navy-100')}
      >
        {t('navbar', 'practice')}
        <ChevronDown className={cn('w-4 h-4 transition-transform', open && 'rotate-180')} />
      </button>
      {open && (
        <div id="practice-menu" className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-72 rounded-2xl bg-navy-900 border border-white/10 shadow-xl p-2">
          {practiceLinks.map((link) => (
            <PracticeItem
              key={link.id}
              link={link}
              onNavigate={() => setOpen(false)}
              className={cn(
                'block rounded-xl px-3 py-2.5 text-sm font-semibold hover:bg-white/10',
                !link.hash && pathname === link.to ? 'text-gold-400' : 'text-white',
              )}
            />
          ))}
          <p className="px-3 pt-1 pb-2 text-xs text-navy-200">
            {tx(language, { en: 'Free tools. Progress stays on your device.', od: 'ମାଗଣା ଉପକରଣ। ପ୍ରଗତି ଆପଣଙ୍କ ଡିଭାଇସରେ ରହେ।' })}
          </p>
        </div>
      )}
    </div>
  );
}

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const { language, setLanguage, t } = useLanguage();
  const { preference, cyclePreference } = useTheme();
  const { hash, pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsMobileMenuOpen(false);
      menuButton.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: t('navbar', 'home'), href: homeHash('home') },
    { name: t('navbar', 'courses'), href: homeHash('courses') },
    { name: t('navbar', 'faculty'), href: homeHash('faculty') },
    { name: t('navbar', 'results'), href: homeHash('results') },
    { name: t('navbar', 'contact'), href: homeHash('contact') },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);
  const practiceActive = practiceRoutes.includes(pathname) || hash === '#practice' || hash === '#concept-lab';

  const renderDesktopLink = (link: (typeof navLinks)[number]) => (
    <a
      key={link.href}
      href={link.href}
      aria-current={isActive(link.href) ? 'true' : undefined}
      className={cn('text-sm font-medium hover:text-white', isActive(link.href) ? 'text-gold-400' : 'text-navy-100')}
    >
      {link.name}
    </a>
  );

  const isActive = (href: string) => {
    const id = href.split('#')[1];
    if (!id) return false;
    if (id === 'courses') return hash === '#courses' || pathname.startsWith('/courses');
    if (id === 'home') return (pathname === '/' || pathname === '') && (hash === '' || hash === '#home');
    return (pathname === '/' || pathname === '') && hash === `#${id}`;
  };

  const themeLabel =
    preference === 'dark'
      ? (t('navbar', 'themeDark') as string)
      : preference === 'light'
        ? (t('navbar', 'themeLight') as string)
        : (t('navbar', 'themeSystem') as string);
  const navLabel = tx(language, { en: 'Main menu', od: 'ମୁଖ୍ୟ ମେନୁ' });
  const languageSwitch =
    language === 'en' ? (
      <>
        <span lang="or">ଓଡ଼ିଆ</span>
        <span className="sr-only">: switch to Odia</span>
      </>
    ) : (
      <span lang="en">
        EN<span className="sr-only">: switch to English</span>
      </span>
    );
  const ThemeIcon = preference === 'dark' ? Moon : preference === 'light' ? Sun : Monitor;

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 bg-navy-950 text-white print:hidden', isScrolled ? 'shadow-lg shadow-navy-950/20' : '')}>
      <div className="shell">
        <div className="flex items-center justify-between h-16 sm:h-[4.25rem]">
          <a href={homeHash('home')} className="flex items-center gap-2.5 min-w-0">
            <img src={logoImg} alt="" width={40} height={40} className="w-10 h-10 rounded-lg object-cover bg-white shrink-0" />
            <span className="min-w-0">
              <span className="block text-sm sm:text-base font-bold leading-tight truncate">Ganita Chatasali</span>
              <span className="block text-[10px] sm:text-xs text-gold-400 font-medium tracking-wide">+2 Science Coaching</span>
            </span>
          </a>

          <nav aria-label={navLabel} className="hidden lg:flex items-center gap-6">
            {navLinks.slice(0, 2).map(renderDesktopLink)}
            <PracticeMenu active={practiceActive} />
            {navLinks.slice(2).map(renderDesktopLink)}
            <button
              type="button"
              onClick={cyclePreference}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-gold-400 hover:bg-white/10 cursor-pointer"
              aria-label={themeLabel}
              title={themeLabel}
            >
              <ThemeIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setLanguage(language === 'en' ? 'od' : 'en')}
              className="text-sm font-semibold text-gold-400 hover:text-white cursor-pointer"
            >
              {languageSwitch}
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
              {languageSwitch}
            </button>
            <button
              type="button"
              onClick={cyclePreference}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full text-gold-400 cursor-pointer"
              aria-label={themeLabel}
              title={themeLabel}
            >
              <ThemeIcon className="w-4 h-4" />
            </button>
            <button
              ref={menuButton}
              type="button"
              className="p-2 rounded-lg text-white cursor-pointer"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-expanded={isMobileMenuOpen}
              aria-controls={isMobileMenuOpen ? 'mobile-menu' : undefined}
              aria-label={isMobileMenuOpen ? (t('navbar', 'closeMenu') as string) : (t('navbar', 'openMenu') as string)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <nav id="mobile-menu" aria-label={navLabel} className="lg:hidden border-t border-white/10 bg-navy-950 px-4 py-3 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-4.25rem)] overflow-y-auto overscroll-contain">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              aria-current={isActive(link.href) ? 'true' : undefined}
              className={cn(
                'block py-3 text-base font-medium border-b border-white/10',
                isActive(link.href) ? 'text-gold-400' : 'text-white',
              )}
            >
              {link.name}
            </a>
          ))}
          <p className="pt-4 pb-1 text-xs font-semibold uppercase tracking-wide text-gold-400">{t('navbar', 'practice')}</p>
          <div className="grid grid-cols-2 gap-2">
            {practiceLinks.map((link) => (
              <PracticeItem
                key={link.id}
                link={link}
                onNavigate={closeMenu}
                className={cn(
                  'rounded-xl bg-white/5 border border-white/10 px-3 py-2.5 text-sm font-semibold',
                  !link.hash && pathname === link.to ? 'text-gold-400' : 'text-white',
                )}
              />
            ))}
          </div>
          <Button href={homeHash('enroll')} size="md" className="w-full mt-3" onClick={closeMenu}>
            {t('navbar', 'enrollNow')}
          </Button>
        </nav>
      )}
    </header>
  );
};
