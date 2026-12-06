import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Calendar,
  ZoomIn,
} from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/salonData';

export default function GallerySection({ onBookWithStyle }) {
  const [activeFilter, setActiveFilter] = useState('Tout');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [likedIds, setLikedIds] = useState({});
  const scrollContainerRef = useRef(null);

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

  const scrollGallery = (direction) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: 'smooth' });
  };

  const toggleLike = (e, id) => {
    e.stopPropagation();
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeLightboxItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <section id="galerie" className="py-16 sm:py-24 bg-satin-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Editorial Column matching "Our Work / Real Clients Real Beauty" */}
          <div className="lg:col-span-4">
            <span className="font-script text-3xl sm:text-4xl text-satin-500 leading-none block">
              Nos Réalisations
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-ink leading-[1.12]">
              Vraies Clientes
              <br />
              Vraie Beauté
            </h2>
            <p className="mt-4 text-sm text-ink-muted leading-relaxed">
              Chaque pose est une œuvre d’art. Parcourez nos dernières créations et cliquez sur une
              photo pour l’agrandir ou réserver ce style.
            </p>

            {/* Pink Round Arrow + Carousel Controls matching reference */}
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label="Faire défiler les créations"
                className="w-10 h-10 rounded-full btn-satin flex items-center justify-center"
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => scrollGallery(-1)}
                aria-label="Créations précédentes"
                className="w-9 h-9 rounded-full bg-white text-ink-muted hover:text-ink border border-satin-200 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollGallery(1)}
                aria-label="Créations suivantes"
                className="w-9 h-9 rounded-full bg-white text-ink-muted hover:text-ink border border-satin-200 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Category Filter Pills */}
            <div
              className="mt-6 flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filtrer la galerie par style"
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
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-noir text-white shadow-sm'
                        : 'bg-white/90 text-ink-muted hover:bg-white hover:text-ink border border-satin-200'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Horizontal Swipeable Gallery Cards (matching the 3-up sleek visual cards) */}
          <div className="lg:col-span-8">
            <div
              ref={scrollContainerRef}
              className="flex gap-4 overflow-x-auto pb-3 snap-x snap-mandatory no-scrollbar"
            >
              {visibleItems.map((item, idx) => {
                const isLiked = Boolean(likedIds[item.id]);
                return (
                  <div
                    key={item.id}
                    onClick={() => setLightboxIndex(idx)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    className="group relative snap-start shrink-0 w-[225px] sm:w-[245px] aspect-[4/4.3] rounded-[20px] overflow-hidden bg-white border-2 border-white shadow-rosy-sm hover:shadow-rosy-md transition-all duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-satin-400"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {/* Category Chip */}
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-white/85 backdrop-blur-md text-ink">
                      {item.category}
                    </span>

                    {/* Like Button */}
                    <button
                      type="button"
                      onClick={(e) => toggleLike(e, item.id)}
                      aria-label="Aimer cette réalisation"
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/85 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          isLiked ? 'fill-satin-500 text-satin-500' : 'text-ink-muted'
                        }`}
                      />
                    </button>

                    {/* Subtle Hover Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                      <div className="flex items-end justify-between gap-2">
                        <div>
                          <p className="font-serif text-base font-semibold leading-tight">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-satin-200 mt-0.5">
                            {item.likes + (isLiked ? 1 : 0)} j’aime
                          </p>
                        </div>
                        <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                          <ZoomIn className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-noir/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Aperçu : ${activeLightboxItem.title}`}
        >
          <div
            className="relative max-w-3xl w-full bg-white rounded-[26px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Fermer l’aperçu"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-white/90 text-ink hover:text-satin-500 flex items-center justify-center shadow-sm transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="md:col-span-7 relative bg-satin-100 aspect-square md:aspect-auto">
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow-md"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Photo suivante"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-ink flex items-center justify-center shadow-md"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between bg-satin-50">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-satin-200 text-ink">
                  {activeLightboxItem.category}
                </span>
                <h3 className="mt-3 font-serif text-2xl font-semibold text-ink leading-tight">
                  {activeLightboxItem.title}
                </h3>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  {activeLightboxItem.description}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-ink-soft">
                  <Heart className="w-4 h-4 fill-satin-500 text-satin-500" />
                  <span>
                    {activeLightboxItem.likes + (likedIds[activeLightboxItem.id] ? 1 : 0)} coups de cœur
                  </span>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-satin-200 space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const { serviceId, title } = activeLightboxItem;
                    closeLightbox();
                    onBookWithStyle(serviceId, `Inspiration galerie : ${title}`);
                  }}
                  className="btn-satin w-full inline-flex items-center justify-center gap-2 text-sm font-semibold px-5 py-3.5 rounded-full"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Réserver ce style</span>
                </button>
                <p className="text-[11px] text-center text-ink-soft">
                  Image {lightboxIndex + 1} sur {visibleItems.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
