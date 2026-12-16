import { useLocation } from 'react-router-dom';
import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from '../components/Button';
import { EnquiryForm } from '../components/EnquiryForm';
import { PHONE_TEL, phoneDisplay, whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';

const steps = [
  {
    en: 'Fill in the form. It opens WhatsApp with your details written for you.',
    od: 'ଫର୍ମ ପୂରଣ କରନ୍ତୁ। ଏହା ଆପଣଙ୍କ ବିବରଣୀ ଲେଖି WhatsApp ଖୋଲେ।',
  },
  {
    en: 'Press Send in WhatsApp. A counsellor replies with batch timing and fees.',
    od: 'WhatsApp ରେ Send ଦବାନ୍ତୁ। ପରାମର୍ଶଦାତା ବ୍ୟାଚ୍ ସମୟ ଓ ଫି ଜଣାଇବେ।',
  },
  {
    en: 'Choose a free demo class, or enrol in the batch that suits you.',
    od: 'ମାଗଣା ଡେମୋ କ୍ଲାସ୍ ବାଛନ୍ତୁ, କିମ୍ବା ଆପଣଙ୍କ ପାଇଁ ଉପଯୁକ୍ତ ବ୍ୟାଚ୍ ରେ ନାମ ଲେଖାନ୍ତୁ।',
  },
];

export const CTA = () => {
  const { language, t } = useLanguage();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const initialCourse = params.get('course') ?? undefined;
  const initialIntent = params.get('intent') === 'demo' ? 'demo' : 'admission';

  return (
    <section id="enroll" className="section">
      <div className="shell grid lg:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-navy-950 tracking-tight">{t('cta', 'heading')}</h2>
          <div className="mt-3 h-1 w-12 rounded-full bg-gold-500" />
          <p className="mt-4 text-lg text-navy-600 max-w-md">{t('cta', 'text')}</p>
          <ol className="mt-6 space-y-3 max-w-md">
            {steps.map((step, index) => (
              <li key={step.en} className="flex gap-3 text-navy-700">
                <span className="w-7 h-7 shrink-0 rounded-full bg-navy-900 text-gold-400 text-sm font-bold inline-flex items-center justify-center" aria-hidden="true">
                  {index + 1}
                </span>
                <span className="pt-0.5">{tx(language, step)}</span>
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              href={whatsappLink('Hello, I want admission details for Ganita Chatasali.')}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              {tx(language, { en: 'Chat on WhatsApp', od: 'WhatsApp ରେ କଥା ହୁଅନ୍ତୁ' })}
            </Button>
            <Button href={`tel:${PHONE_TEL}`} variant="secondary" size="lg">
              <Phone className="w-5 h-5" aria-hidden="true" />
              {phoneDisplay(language)}
            </Button>
          </div>
        </div>

        <div id="enroll-form" className="card p-6 sm:p-8">
          <EnquiryForm key={search} initialCourse={initialCourse} initialIntent={initialIntent} />
        </div>
      </div>
    </section>
  );
};
