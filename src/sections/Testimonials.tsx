import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { tx } from '../lib/text';

const quotes = [
  {
    initials: 'SD',
    name: { en: 'Sandeep Das', od: 'ସନ୍ଦୀପ ଦାସ' },
    role: { en: 'JEE aspirant', od: 'JEE ଇଚ୍ଛୁକ' },
    content: {
      en: 'The teachers stay on the idea behind a chapter, and the doubt sessions are where the stuck questions finally move.',
      od: 'ଶିକ୍ଷକମାନେ ଅଧ୍ୟାୟ ପଛର ଧାରଣାରେ ରୁହନ୍ତି, ଆଉ ସନ୍ଦେହ କ୍ଲାସ୍ ରେ ଅଟକିଥିବା ପ୍ରଶ୍ନ ଆଗେଇ ଯାଏ।',
    },
  },
  {
    initials: 'RP',
    name: { en: 'Ramesh Patnaik', od: 'ରମେଶ ପଟ୍ଟନାୟକ' },
    role: { en: 'Parent of a Class 10 student', od: 'କକ୍ଷା ୧୦ ଛାତ୍ରର ଅଭିଭାବକ' },
    content: {
      en: 'The weekly tests showed me the chapters my child still had to revisit. The faculty are easy to speak with.',
      od: 'ସାପ୍ତାହିକ ପରୀକ୍ଷା ଦେଖାଇଲା କେଉଁ ଅଧ୍ୟାୟରେ ପିଲାକୁ ଆଉ ଥରେ ପଢ଼ିବାକୁ ପଡ଼ିବ। ଶିକ୍ଷକଙ୍କ ସହ କଥା ହେବା ସହଜ।',
    },
  },
  {
    initials: 'SM',
    name: { en: 'Smriti Mohanty', od: 'ସ୍ମୃତି ମହାନ୍ତି' },
    role: { en: '+2 Science', od: '+୨ ବିଜ୍ଞାନ' },
    content: {
      en: 'Physics started to make sense once the board work was slow enough to copy and then try alone.',
      od: 'ବୋର୍ଡ କାମ ଧୀରେ ହେଲା ପରେ ପଦାର୍ଥ ବିଜ୍ଞାନ ବୁଝାଗଲା, ନକଲ କରି ପରେ ନିଜେ କରିବା ଯାଏ।',
    },
  },
];

export const Testimonials = () => {
  const { language } = useLanguage();
  const [index, setIndex] = useState(0);
  const quote = quotes[index];

  return (
    <section id="testimonials" className="section bg-white border-y border-slate-200">
      <div className="shell max-w-3xl">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900 text-center">
          {tx(language, { en: 'From students and parents', od: 'ଛାତ୍ର ଓ ଅଭିଭାବକଙ୍କଠାରୁ' })}
        </h2>
        <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-gold-500" />
        <blockquote className="card mt-8 p-6 sm:p-10 text-center">
          <p className="text-lg sm:text-2xl text-navy-900 leading-relaxed">“{tx(language, quote.content)}”</p>
          <footer className="mt-6 flex items-center justify-center gap-3">
            <span className="w-12 h-12 rounded-full bg-navy-900 text-gold-400 font-bold inline-flex items-center justify-center">
              {quote.initials}
            </span>
            <span className="text-left">
              <span className="block font-bold text-navy-900">{tx(language, quote.name)}</span>
              <span className="block text-sm text-navy-500">{tx(language, quote.role)}</span>
            </span>
          </footer>
          <div className="mt-6 flex justify-center gap-2">
            <button
              type="button"
              aria-label="Previous quote"
              className="w-10 h-10 rounded-full border border-slate-200 inline-flex items-center justify-center cursor-pointer"
              onClick={() => setIndex((index - 1 + quotes.length) % quotes.length)}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next quote"
              className="w-10 h-10 rounded-full border border-slate-200 inline-flex items-center justify-center cursor-pointer"
              onClick={() => setIndex((index + 1) % quotes.length)}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </blockquote>
      </div>
    </section>
  );
};
