import { Phone, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { PHONE_TEL, phoneDisplay, whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';

export const MobileBar = () => {
  const { language } = useLanguage();
  const message = tx(language, {
    en: 'Hello, I want admission details for Ganita Chatasali.',
    od: 'ନମସ୍କାର, ମୁଁ ଗଣିତ ଚଟଶାଳୀରେ ନାମ ଲେଖାଇବା ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।',
  });

  return (
    <div className="md:hidden print:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-3 py-2.5 flex gap-2 shadow-[0_-8px_24px_rgba(18,38,60,0.08)]">
      <a
        href={`tel:${PHONE_TEL}`}
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-full bg-navy-900 text-white text-sm font-semibold"
      >
        <Phone className="w-4 h-4" />
        {tx(language, { en: 'Call', od: 'ଫୋନ୍' })}
        <span className="sr-only">{phoneDisplay(language)}</span>
      </a>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noreferrer"
        className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-full bg-[#128C7E] text-white text-sm font-semibold"
      >
        <MessageCircle className="w-4 h-4" />
        WhatsApp
      </a>
    </div>
  );
};
