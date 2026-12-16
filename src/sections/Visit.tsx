import { MapPin, Clock, IndianRupee, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';

const items = [
  {
    icon: IndianRupee,
    title: { en: 'Fees on enquiry', od: 'ଫି ପଚାରିଲେ ଜଣାଯିବ' },
    text: {
      en: 'Fees depend on the class and the batch. The counsellor shares what is included before you join.',
      od: 'ଫି କକ୍ଷା ଓ ବ୍ୟାଚ୍ ଉପରେ ନିର୍ଭର କରେ। ଯୋଗ ଦେବା ଆଗରୁ ପରାମର୍ଶଦାତା କହିବେ କଣ ଅନ୍ତର୍ଭୁକ୍ତ।',
    },
  },
  {
    icon: Clock,
    title: { en: 'Batch timings', od: 'ବ୍ୟାଚ୍ ସମୟ' },
    text: {
      en: 'Morning and evening batches vary by class. Ask for the current timetable when you enquire.',
      od: 'ସକାଳ ଓ ସନ୍ଧ୍ୟା ବ୍ୟାଚ୍ କକ୍ଷା ଅନୁସାରେ ବଦଳେ। ପଚାରିବା ସମୟରେ ଏବେର ସମୟସାରଣୀ ନିଅନ୍ତୁ।',
    },
  },
  {
    icon: MessageCircle,
    title: { en: 'Demo class', od: 'ଡେମୋ କ୍ଲାସ୍' },
    text: {
      en: 'A demo class can be booked on WhatsApp so a student can sit in before admission.',
      od: 'ନାମ ଲେଖାଇବା ଆଗରୁ ବସିବା ପାଇଁ WhatsApp ରେ ଡେମୋ କ୍ଲାସ୍ ବୁକ୍ କରାଯାଇପାରିବ।',
    },
  },
  {
    icon: MapPin,
    title: { en: 'Near Trisulia bridge', od: 'ତ୍ରିଶୁଳିଆ ବ୍ରିଜ୍ ପାଖରେ' },
    text: {
      en: 'Madhuban, Trisulia, Barang, Cuttack. Students come from Cuttack and the nearby Bhubaneswar side.',
      od: 'ମଧୁବନ, ତ୍ରିଶୁଳିଆ, ବାରଙ୍ଗ, କଟକ। ଛାତ୍ରଛାତ୍ରୀ କଟକ ଓ ପାଖ ଭୁବନେଶ୍ୱର ପଟୁ ଆସନ୍ତି।',
    },
  },
];

export const Visit = () => {
  const { language } = useLanguage();
  const message = tx(language, {
    en: 'Hello, I would like the fee, batch timing, and a demo class at Ganita Chatasali.',
    od: 'ନମସ୍କାର, ମୁଁ ଗଣିତ ଚଟଶାଳୀର ଫି, ବ୍ୟାଚ୍ ସମୟ ଓ ଡେମୋ କ୍ଲାସ୍ ବିଷୟରେ ଜାଣିବାକୁ ଚାହୁଁଛି।',
  });

  return (
    <section id="visit" className="pb-16 sm:pb-20">
      <div className="shell">
        <div className="rounded-3xl bg-navy-900 text-white p-6 sm:p-8 lg:p-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            {tx(language, { en: 'Before you visit', od: 'ଆସିବା ଆଗରୁ' })}
          </h2>
          <p className="mt-2 text-navy-100 max-w-2xl">
            {tx(language, {
              en: 'These are the questions parents ask first. Message us and the counsellor replies with the current batch.',
              od: 'ଅଭିଭାବକ ପ୍ରଥମେ ଏହି ପ୍ରଶ୍ନ ପଚାରନ୍ତି। ମେସେଜ୍ କଲେ ପରାମର୍ଶଦାତା ଏବେର ବ୍ୟାଚ୍ କହିବେ।',
            })}
          </p>
          <div className="mt-6 grid sm:grid-cols-2 gap-4">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title.en} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                  <Icon className="w-5 h-5 text-gold-400" />
                  <h3 className="mt-3 font-bold">{tx(language, item.title)}</h3>
                  <p className="mt-1 text-sm text-navy-100 leading-relaxed">{tx(language, item.text)}</p>
                </div>
              );
            })}
          </div>
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center justify-center h-11 px-5 rounded-full bg-gold-500 text-navy-950 font-semibold"
          >
            {tx(language, { en: 'Ask on WhatsApp', od: 'WhatsApp ରେ ପଚାରନ୍ତୁ' })}
          </a>
        </div>
      </div>
    </section>
  );
};
