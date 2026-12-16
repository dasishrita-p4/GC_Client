import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, Quote } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { testimonials } from '../data/testimonials';
import { whatsappLink } from '../lib/contact';
import { tx } from '../lib/text';
import { cn } from '../lib/utils';

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

export const Testimonials = () => {
  const { language } = useLanguage();
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const measure = () =>
      setEdges({
        start: node.scrollLeft <= 4,
        end: node.scrollLeft + node.clientWidth >= node.scrollWidth - 4,
      });
    // ResizeObserver reports the first size straight away, so this also sets the initial state.
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    node.addEventListener('scroll', measure, { passive: true });
    return () => {
      observer.disconnect();
      node.removeEventListener('scroll', measure);
    };
  }, []);

  const scroll = (direction: 1 | -1) => {
    const node = track.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollBy({ left: direction * node.clientWidth * 0.9, behavior: reduce ? 'auto' : 'smooth' });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scroll(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scroll(-1);
    }
  };

  const scrollable = !(edges.start && edges.end);
  const label = (en: string, od: string) => tx(language, { en, od });

  return (
    <section id="testimonials" className="section bg-white border-y border-slate-200">
      <div className="shell">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-navy-900">
              {label('From students and parents', 'ଛାତ୍ର ଓ ଅଭିଭାବକଙ୍କଠାରୁ')}
            </h2>
            <div className="mt-3 h-1 w-12 rounded-full bg-gold-500" />
          </div>
          {testimonials.length > 0 && scrollable && (
            <div className="flex gap-2">
              <button
                type="button"
                aria-label={label('Previous testimonials', 'ପୂର୍ବ ମତାମତ')}
                aria-controls="testimonial-track"
                disabled={edges.start}
                onClick={() => scroll(-1)}
                className="w-11 h-11 rounded-full border border-slate-300 bg-white inline-flex items-center justify-center cursor-pointer hover:border-navy-400 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label={label('Next testimonials', 'ପରବର୍ତ୍ତୀ ମତାମତ')}
                aria-controls="testimonial-track"
                disabled={edges.end}
                onClick={() => scroll(1)}
                className="w-11 h-11 rounded-full border border-slate-300 bg-white inline-flex items-center justify-center cursor-pointer hover:border-navy-400 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        {testimonials.length === 0 ? (
          <div className="mt-8 card p-8 text-center">
            <Quote className="w-9 h-9 mx-auto text-gold-700" aria-hidden="true" />
            <p className="mt-3 text-lg font-bold text-navy-900">
              {label('Feedback is published here with permission', 'ମତାମତ ଅନୁମତି ସହ ଏଠାରେ ପ୍ରକାଶିତ ହୁଏ')}
            </p>
            <p className="mt-2 max-w-xl mx-auto text-navy-600 leading-relaxed">
              {label(
                'We only show words that a student or parent has confirmed and agreed to share. If you study here, or your child does, you are welcome to share your experience.',
                'ଛାତ୍ର କିମ୍ବା ଅଭିଭାବକ ନିଜେ ନିଶ୍ଚିତ କରି ଅନୁମତି ଦେଇଥିବା କଥା ହିଁ ଆମେ ଦେଖାଉ। ଆପଣ ଏଠାରେ ପଢ଼ିଛନ୍ତି, କିମ୍ବା ଆପଣଙ୍କ ପିଲା ପଢ଼ୁଛି? ଆପଣଙ୍କ ଅଭିଜ୍ଞତା ଜଣାଇବାକୁ ସ୍ୱାଗତ।',
              )}
            </p>
            <a
              href={whatsappLink('Hello, I would like to share my feedback about Ganita Chatasali.')}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-gold-500 text-navy-950 text-sm font-semibold hover:bg-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              {label('Share your feedback', 'ଆପଣଙ୍କ ମତାମତ ଜଣାନ୍ତୁ')}
            </a>
          </div>
        ) : (
          <div role="region" aria-roledescription="carousel" aria-label={label('Student and parent feedback', 'ଛାତ୍ର ଓ ଅଭିଭାବକଙ୍କ ମତାମତ')} className="mt-8">
            <ul
              id="testimonial-track"
              ref={track}
              tabIndex={0}
              onKeyDown={onKeyDown}
              aria-label={label('Use the arrow keys to move between testimonials', 'ମତାମତ ମଧ୍ୟରେ ଯିବାକୁ ତୀର କୀ ବ୍ୟବହାର କରନ୍ତୁ')}
              className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded-2xl [scrollbar-width:thin]"
            >
              {testimonials.map((item, index) => (
                <li
                  key={item.id}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${testimonials.length}`}
                  className={cn('snap-start shrink-0 w-full md:w-[calc(50%-0.5rem)] lg:w-[calc((100%-2rem)/3)]')}
                >
                  <figure className="card h-full p-6 flex flex-col">
                    <Quote className="w-7 h-7 text-gold-700" aria-hidden="true" />
                    <blockquote className="mt-3 text-navy-900 leading-relaxed flex-1">“{tx(language, item.quote)}”</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3">
                      <span className="w-11 h-11 rounded-full bg-navy-900 text-gold-400 font-bold inline-flex items-center justify-center" aria-hidden="true">
                        {initialsOf(item.name.en)}
                      </span>
                      <span>
                        <span className="block font-bold text-navy-900">{tx(language, item.name)}</span>
                        <span className="block text-sm text-navy-500">{tx(language, item.role)}</span>
                      </span>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
};
