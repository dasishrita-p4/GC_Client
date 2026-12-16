import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { Photo } from '../components/Photo';
import { SectionTitle } from '../components/SectionTitle';
import { Segmented } from '../components/learn/Segmented';
import { galleryData, type GalleryItem } from '../data/gallery';
import { tx } from '../lib/text';

type Filter = 'all' | 'classroom' | 'campus';

/** A native modal dialog: the browser keeps focus inside, closes it on Escape and returns focus to the photo. */
function PhotoDialog({ items, index, onMove, onClose }: { items: GalleryItem[]; index: number; onMove: (index: number) => void; onClose: () => void }) {
  const { language } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const current = items[index];
  const step = (by: number) => onMove((index + by + items.length) % items.length);

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => node?.close();
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  return (
    <dialog
      ref={dialog}
      aria-labelledby="gallery-photo-title"
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        // The dialog itself is only hit when the click lands on the backdrop.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-4xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-2xl bg-white p-0 backdrop:bg-black/80"
    >
      <div>
        <Photo photo={current.image} sizes="(min-width: 900px) 56rem, 100vw" loading="eager" alt={tx(language, current.title)} className="w-full max-h-[70vh] object-contain bg-navy-950" />
        <div className="p-4 flex items-start justify-between gap-4">
          <div aria-live="polite">
            <h3 id="gallery-photo-title" className="font-bold text-navy-900">
              {tx(language, current.title)}
            </h3>
            <p className="text-sm text-navy-600 mt-1">{tx(language, current.description)}</p>
          </div>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="w-11 h-11 shrink-0 rounded-full inline-flex items-center justify-center text-navy-900 hover:bg-navy-50 cursor-pointer"
            aria-label={tx(language, { en: 'Close photo', od: 'ଫଟୋ ବନ୍ଦ କରନ୍ତୁ' })}
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        {items.length > 1 && (
          <div className="px-4 pb-4 flex gap-2">
            <button
              type="button"
              className="w-11 h-11 rounded-full border border-slate-300 text-navy-900 inline-flex items-center justify-center cursor-pointer"
              aria-label={tx(language, { en: 'Previous photo', od: 'ପୂର୍ବ ଫଟୋ' })}
              onClick={() => step(-1)}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              className="w-11 h-11 rounded-full border border-slate-300 text-navy-900 inline-flex items-center justify-center cursor-pointer"
              aria-label={tx(language, { en: 'Next photo', od: 'ପରବର୍ତ୍ତୀ ଫଟୋ' })}
              onClick={() => step(1)}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

export const Gallery = () => {
  const { language, t } = useLanguage();
  const [active, setActive] = useState<Filter>('all');
  const [selected, setSelected] = useState<number | null>(null);
  const items = active === 'all' ? galleryData : galleryData.filter((item) => item.category.en.toLowerCase() === active);

  return (
    <section id="gallery" className="section bg-white border-y border-slate-200">
      <div className="shell">
        <SectionTitle title={t('gallery', 'heading') as string} subtitle={t('gallery', 'subtitle') as string} />
        <div className="mb-6 flex justify-center">
          <Segmented<Filter>
            label={tx(language, { en: 'Filter photos', od: 'ଫଟୋ ଛାଣନ୍ତୁ' })}
            value={active}
            onChange={setActive}
            options={[
              { id: 'all', label: tx(language, { en: 'All', od: 'ସବୁ' }) },
              { id: 'classroom', label: tx(language, { en: 'Classroom', od: 'ଶ୍ରେଣୀଗୃହ' }) },
              { id: 'campus', label: tx(language, { en: 'Campus', od: 'କ୍ୟାମ୍ପସ୍' }) },
            ]}
          />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {items.map((item, index) => (
            <button key={item.id} type="button" aria-haspopup="dialog" onClick={() => setSelected(index)} className="card overflow-hidden text-left cursor-pointer">
              {/* The title is printed below, so the image adds nothing for screen readers. */}
              <Photo photo={item.image} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" alt="" className="aspect-[4/3] w-full object-cover" />
              <span className="block p-4">
                <span className="block font-bold text-navy-900">{tx(language, item.title)}</span>
                <span className="block mt-1 text-xs text-navy-500">{tx(language, item.category)}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && <PhotoDialog items={items} index={selected} onMove={setSelected} onClose={() => setSelected(null)} />}
    </section>
  );
};
