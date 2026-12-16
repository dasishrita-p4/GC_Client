import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { SectionTitle } from '../components/SectionTitle';
import { galleryData } from '../data/gallery';
import { tx } from '../lib/text';

export const Gallery = () => {
  const { language, t } = useLanguage();
  const [active, setActive] = useState<'all' | 'classroom' | 'campus'>('all');
  const [selected, setSelected] = useState<number | null>(null);

  const filters = [
    { id: 'all' as const, en: 'All', od: 'ସବୁ' },
    { id: 'classroom' as const, en: 'Classroom', od: 'ଶ୍ରେଣୀଗୃହ' },
    { id: 'campus' as const, en: 'Campus', od: 'କ୍ୟାମ୍ପସ୍' },
  ];

  const items = galleryData.filter((item) => {
    if (active === 'all') return true;
    return item.category.en.toLowerCase() === active;
  });

  const current = selected !== null ? items[selected] : null;

  return (
    <section id="gallery" className="section bg-white border-y border-slate-200">
      <div className="shell">
        <SectionTitle title={t('gallery', 'heading') as string} subtitle={t('gallery', 'subtitle') as string} />
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => {
                setActive(filter.id);
                setSelected(null);
              }}
              className={`px-4 py-2 rounded-full text-sm font-semibold cursor-pointer ${
                active === filter.id ? 'bg-navy-900 text-white' : 'bg-paper text-navy-700 border border-slate-200'
              }`}
            >
              {tx(language, filter)}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(index)}
              className="card overflow-hidden text-left cursor-pointer"
            >
              <img src={item.image} alt={tx(language, item.title)} className="aspect-[4/3] w-full object-cover" />
              <span className="block p-4">
                <span className="block font-bold text-navy-900">{tx(language, item.title)}</span>
                <span className="block mt-1 text-xs text-navy-500">{tx(language, item.category)}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {current && selected !== null && (
        <div className="fixed inset-0 z-50 bg-navy-950/80 p-4 flex items-center justify-center" onClick={() => setSelected(null)}>
          <div className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden" onClick={(event) => event.stopPropagation()}>
            <img src={current.image} alt={tx(language, current.title)} className="w-full max-h-[70vh] object-contain bg-navy-950" />
            <div className="p-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-bold text-navy-900">{tx(language, current.title)}</h3>
                <p className="text-sm text-navy-600 mt-1">{tx(language, current.description)}</p>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="p-2 cursor-pointer" aria-label="Close">
                <X className="w-5 h-5" />
              </button>
            </div>
            {items.length > 1 && (
              <div className="px-4 pb-4 flex gap-2">
                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-slate-200 inline-flex items-center justify-center cursor-pointer"
                  aria-label="Previous photo"
                  onClick={() => setSelected((selected - 1 + items.length) % items.length)}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="w-10 h-10 rounded-full border border-slate-200 inline-flex items-center justify-center cursor-pointer"
                  aria-label="Next photo"
                  onClick={() => setSelected((selected + 1) % items.length)}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
