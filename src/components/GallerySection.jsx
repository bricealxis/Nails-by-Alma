import React, { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/salonData';

export default function GallerySection({ onBookWithStyle }) {
  const [activeFilter, setActiveFilter] = useState('Tout');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const visibleItems =
    activeFilter === 'Tout'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeFilter);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
    );
  }, [visibleItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % visibleItems.length
    );
  }, [visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section
      id="galerie"
      className="py-10 sm:py-14 bg-cream border-b border-hairline scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold text-espresso tracking-tight">
            Galerie
          </h2>

          {/* Quick Filters: Tout, Nude, French, Nail Art */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
            role="tablist"
            aria-label="Filtrer la galerie"
          >
            {GALLERY_CATEGORIES.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveFilter(category);
                    setLightboxIndex(null);
                  }}
                  className={`shrink-0 min-h-[40px] px-4 py-2 rounded-[8px] text-xs font-medium transition-colors border ${
                    active
                      ? 'bg-taupe text-white border-taupe'
                      : 'bg-white text-espresso-muted border-hairline hover:bg-linen hover:text-espresso'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Simple Grid: 2 columns on mobile, 3 on desktop */}
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`Voir ${item.title}`}
              className="group text-left rounded-[10px] overflow-hidden bg-linen border border-hairline focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-dark"
            >
              <div className="aspect-square w-full overflow-hidden bg-sand">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="px-3 py-2.5 bg-white border-t border-hairline flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-espresso truncate">
                  {item.title}
                </span>
                <span className="text-[11px] text-espresso-soft shrink-0">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Lightbox */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-espresso/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
        >
          <div
            className="relative w-full max-w-md bg-white rounded-[12px] border border-hairline overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fermer"
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-[10px] bg-white/95 border border-hairline text-espresso flex items-center justify-center hover:bg-linen transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative bg-sand aspect-square">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full object-cover"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Photo précédente"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[10px] bg-white/95 border border-hairline text-espresso flex items-center justify-center hover:bg-linen transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Photo suivante"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-[10px] bg-white/95 border border-hairline text-espresso flex items-center justify-center hover:bg-linen transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-4 sm:p-5 bg-white border-t border-hairline space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-semibold text-espresso">
                    {activeLightboxItem.title}
                  </h3>
                  <p className="text-xs text-espresso-soft mt-0.5">
                    {activeLightboxItem.category} · {lightboxIndex + 1}/{visibleItems.length}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const { serviceId, title } = activeLightboxItem;
                  closeLightbox();
                  onBookWithStyle(serviceId, `Inspiration : ${title}`);
                }}
                className="btn-primary w-full"
              >
                <Calendar className="w-4 h-4" />
                <span>Réserver ce style</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
