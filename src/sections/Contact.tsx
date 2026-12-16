import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { EMAIL, MAPS_EMBED, MAPS_URL, PHONE_TEL, phoneDisplay, whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';

export const Contact = () => {
  const { language } = useLanguage();

  const cards = [
    {
      icon: MapPin,
      title: tx(language, { en: 'Campus', od: 'କ୍ୟାମ୍ପସ୍' }),
      body: (
        <p>
          Ganita Chatasali
          <br />
          Madhuban, Trisulia, Barang
          <br />
          Cuttack, Odisha 754005
        </p>
      ),
    },
    {
      icon: Phone,
      title: tx(language, { en: 'Phone', od: 'ଫୋନ୍' }),
      body: (
        <a href={`tel:${PHONE_TEL}`} className="font-semibold text-navy-900 hover:text-gold-700">
          {phoneDisplay(language)}
        </a>
      ),
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      body: (
        <a
          href={whatsappLink(tx(language, { en: 'Hello, I want admission details for Ganita Chatasali.', od: 'ନମସ୍କାର, ମୁଁ ଗଣିତ ଚଟଶାଳୀରେ ନାମ ଲେଖାଇବା ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।' }))}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-navy-900 hover:text-gold-700"
        >
          {tx(language, { en: 'Chat with a counsellor', od: 'ପରାମର୍ଶଦାତାଙ୍କ ସହ କଥା ହୁଅନ୍ତୁ' })}
        </a>
      ),
    },
    {
      icon: Mail,
      title: tx(language, { en: 'Email', od: 'ଇମେଲ୍' }),
      body: (
        <a href={`mailto:${EMAIL}`} className="font-semibold text-navy-900 hover:text-gold-700">
          {EMAIL}
        </a>
      ),
    },
  ];

  return (
    <section id="contact" className="section bg-white border-t border-slate-200">
      <div className="shell grid lg:grid-cols-2 gap-8 items-stretch">
        <div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
            {tx(language, { en: 'Get in touch', od: 'ଯୋଗାଯୋଗ କରନ୍ତୁ' })}
          </h2>
          <div className="mt-3 h-1 w-12 rounded-full bg-gold-500" />
          <p className="mt-4 text-navy-600 max-w-md">
            {tx(language, {
              en: 'Call, message, or visit the campus near Trisulia bridge for admission and batch timings.',
              od: 'ନାମ ଲେଖା ଓ ବ୍ୟାଚ୍ ସମୟ ପାଇଁ ଫୋନ୍ କରନ୍ତୁ, ମେସେଜ୍ କରନ୍ତୁ, କିମ୍ବା ତ୍ରିଶୁଳିଆ ବ୍ରିଜ୍ ପାଖ କ୍ୟାମ୍ପସ୍ କୁ ଆସନ୍ତୁ।',
            })}
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="rounded-2xl border border-slate-200 p-4">
                  <Icon className="w-5 h-5 text-gold-700" />
                  <h3 className="mt-2 font-bold text-navy-900">{card.title}</h3>
                  <div className="mt-1 text-sm text-navy-600 leading-relaxed">{card.body}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="card overflow-hidden min-h-[320px] flex flex-col">
          <iframe
            title="Ganita Chatasali, Madhuban, Trisulia, Cuttack"
            src={MAPS_EMBED}
            className="w-full flex-1 min-h-[280px] border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={MAPS_URL} target="_blank" rel="noreferrer" className="px-4 py-3 text-sm font-semibold text-navy-900 hover:text-gold-700">
            {tx(language, { en: 'Open in Google Maps', od: 'Google Maps ରେ ଖୋଲନ୍ତୁ' })}
          </a>
        </div>
      </div>
    </section>
  );
};
