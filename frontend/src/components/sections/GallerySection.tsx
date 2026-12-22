import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../../utils/media';
import { Reveal } from '../common/Reveal';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    if (activeIndex !== null) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-line scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <p className="text-xs font-display font-bold uppercase tracking-[0.14em] text-primary">
              Campus Gallery
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-charcoal tracking-[-0.02em]">
              Inside our labs &amp; training sessions
            </h2>
          </div>
          <p className="text-sm text-muted">
            Click any photograph to view full size
          </p>
        </div>

        {/* Clean asymmetric editorial photo grid (5 items = 2+3 balanced layout) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx < 2 ? 'md:col-span-3 aspect-[16/10]' : 'md:col-span-2 aspect-[4/3]';
            return (
              <Reveal key={item.id} delay={idx * 65} variant="image" className={spanClass}>
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group relative w-full h-full overflow-hidden rounded-xl border border-line bg-charcoal text-left cursor-pointer focus:outline-none"
                aria-label={`View larger photo: ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-charcoal/85 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] font-display font-bold uppercase tracking-[0.12em] text-orange-300">
                      {item.category}
                    </p>
                    <p className="font-display font-semibold text-sm text-white truncate">
                      {item.title}
                    </p>
                  </div>
                  <Expand className="w-4 h-4 text-white/80 shrink-0 group-hover:text-primary transition-colors" />
                </div>
              </button>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-charcoal/90 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-line">
              <div>
                <p className="text-[11px] font-display font-bold uppercase tracking-wider text-primary">
                  {activeItem.category}
                </p>
                <h3 className="font-display font-bold text-base text-charcoal">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-line text-charcoal hover:bg-cream cursor-pointer"
                aria-label="Close gallery preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-charcoal flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activeItem.src}
                alt={activeItem.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) %
                      GALLERY_ITEMS.length
                  )
                }
                className="absolute left-3 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-white inline-flex items-center justify-center shadow cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                className="absolute right-3 w-10 h-10 rounded-full bg-white/90 text-charcoal hover:bg-white inline-flex items-center justify-center shadow cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
