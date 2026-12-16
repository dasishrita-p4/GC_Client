import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { Seo } from '../components/Seo';
import { pageSeo } from '../lib/seo';
import { tx } from '../lib/text';

export function NotFound() {
  const { language } = useLanguage();

  return (
    <section className="pt-28 pb-20">
      <Seo page={pageSeo.notFound} />
      <div className="shell max-w-xl">
        <h1 className="text-4xl font-extrabold text-navy-950">{tx(language, { en: 'Page not found', od: 'ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ' })}</h1>
        <p className="mt-3 text-navy-600">
          {tx(language, { en: 'The address does not match a page on this site.', od: 'ଏହି ଠିକଣା ୱେବସାଇଟର କୌଣସି ପୃଷ୍ଠା ସହ ମେଳ ଖାଉନାହିଁ।' })}
        </p>
        <Link to="/" className="mt-6 inline-flex h-11 items-center px-5 rounded-full bg-gold-500 text-navy-950 font-semibold">
          {tx(language, { en: 'Back to home', od: 'ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ' })}
        </Link>
      </div>
    </section>
  );
}
