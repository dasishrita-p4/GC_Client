import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { EMAIL, MAPS_URL, YOUTUBE_URL, homeHash, phoneDisplay, whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';
import { practiceLinks } from '../data/practiceLinks';
import logoImg from '../assets/optimized/logo-96.webp';

export const Footer = () => {
  const { language, t } = useLanguage();

  const links = [
    { label: t('navbar', 'home') as string, href: homeHash('home') },
    { label: t('navbar', 'about') as string, href: homeHash('about') },
    { label: t('navbar', 'courses') as string, href: homeHash('courses') },
    { label: t('navbar', 'faculty') as string, href: homeHash('faculty') },
    { label: t('navbar', 'lectures') as string, href: homeHash('lectures') },
    { label: t('navbar', 'results') as string, href: homeHash('results') },
    { label: t('navbar', 'gallery') as string, href: homeHash('gallery') },
    { label: t('navbar', 'contact') as string, href: homeHash('contact') },
  ];

  const courseLinks = [
    { to: '/courses/plus-two', en: '+2 Science', od: '+୨ ବିଜ୍ଞାନ' },
    { to: '/courses/jee', en: 'JEE', od: 'JEE' },
    { to: '/courses/neet', en: 'NEET', od: 'NEET' },
    { to: '/courses/chse', en: 'CHSE Odisha', od: 'CHSE ଓଡ଼ିଶା' },
    { to: '/courses/graduate', en: 'Graduate Mathematics', od: 'ସ୍ନାତକ ଗଣିତ' },
  ];

  return (
    <footer className="bg-navy-950 text-navy-100 print:hidden">
      <div className="shell py-12 sm:py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
        <div>
          <div className="flex items-center gap-2.5 mb-4">
            <img src={logoImg} alt="" width={40} height={40} className="w-10 h-10 rounded-lg object-cover bg-white" />
            <div>
              <p className="text-white font-bold leading-tight">Ganita Chatasali</p>
              <p className="text-xs text-gold-400">+2 Science Coaching</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-navy-200">{t('footer', 'description')}</p>
        </div>

        <nav aria-labelledby="footer-quick">
          <h2 id="footer-quick" className="text-white text-sm font-bold tracking-wide mb-4">{t('footer', 'quickLinks')}</h2>
          <ul className="space-y-2.5 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-white">{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-courses">
          <h2 id="footer-courses" className="text-white text-sm font-bold tracking-wide mb-4">{t('footer', 'courses')}</h2>
          <ul className="space-y-2.5 text-sm">
            {courseLinks.map((course) => (
              <li key={course.to}>
                <Link to={course.to} className="hover:text-white">
                  {tx(language, course)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="footer-practice">
          <h2 id="footer-practice" className="text-white text-sm font-bold tracking-wide mb-4">{t('navbar', 'practice')}</h2>
          <ul className="space-y-2.5 text-sm">
            {practiceLinks.map((link) => (
              <li key={link.id}>
                {link.hash ? (
                  <a href={homeHash(link.hash)} className="hover:text-white">{tx(language, link.label)}</a>
                ) : (
                  <Link to={link.to} className="hover:text-white">{tx(language, link.label)}</Link>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-white text-sm font-bold tracking-wide mb-4">{t('footer', 'contact')}</h2>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="hover:text-white">
                {t('footer', 'address')}
              </a>
            </li>
            <li>
              <a href="tel:+917978430977" className="text-gold-400 hover:text-white font-medium">
                {phoneDisplay(language)}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
            </li>
            <li className="flex gap-4 pt-1">
              <a href={whatsappLink('Hello, I want admission details for Ganita Chatasali.')} className="hover:text-white" target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={YOUTUBE_URL} className="hover:text-white" target="_blank" rel="noreferrer">
                YouTube
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="shell py-5 text-xs text-navy-300">{t('footer', 'rights')}</p>
      </div>
    </footer>
  );
};
