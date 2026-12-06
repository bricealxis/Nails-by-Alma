import React, { useState } from 'react';
import { Clock, Check, Plus, ArrowRight, ArrowDown, Calendar } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';
import { formatDuration } from '../utils/dateUtils';

const FEATURE_CARDS = [
  {
    id: 'extensions',
    title: 'GEL & EXTENSIONS',
    highlights: 'Chablons • Gainage BIAB • Remplissage • Semi-Permanent',
    image: '/images/gallery-french-1.jpg',
    targetCategory: 'extensions',
  },
  {
    id: 'nailart',
    title: 'NAIL ART & MANUCURE',
    highlights: 'Manucure Russe • Micro-French • Chrome • Strass',
    image: '/images/gallery-nailart-1.jpg',
    targetCategory: 'nailart',
  },
];

export default function ServicesSection({ selectedServiceIds, onChooseService, onGoToBooking }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const jumpToCategory = (catId) => {
    setActiveCategory(catId);
    const el = document.getElementById('carte-tarifs');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="prestations" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* ================= TOP EDITORIAL SPLIT (MATCHING REFERENCE) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-4">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-satin-500">
              Nos Prestations
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-[42px] font-semibold text-ink leading-[1.1]">
              Ongles &amp; Soins
            </h2>
            <p className="mt-4 text-sm text-ink-muted leading-relaxed">
              Du nude délicat et naturel aux extensions glamour et nail art sur mesure — nous
              créons des poses à votre image, avec une tenue irréprochable.
            </p>
            <button
              type="button"
              onClick={() => jumpToCategory('all')}
              className="btn-satin mt-6 inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold px-6 py-3 rounded-full"
            >
              <Calendar className="w-4 h-4" />
              <span>Voir tous les tarifs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right 2 Dark-Overlay Visual Category Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {FEATURE_CARDS.map((card) => (
              <div
                key={card.id}
                role="button"
                tabIndex={0}
                onClick={() => jumpToCategory(card.targetCategory)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    jumpToCategory(card.targetCategory);
                  }
                }}
                className="group relative aspect-[4/3] sm:aspect-[1/1] rounded-[22px] overflow-hidden shadow-rosy-md cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-satin-400"
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Bottom dark velvet gradient exactly like reference */}
                <div className="absolute inset-0 bg-gradient-to-t from-noir via-noir/45 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-white font-semibold text-sm sm:text-base tracking-[0.08em] uppercase">
                      {card.title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-white/75 leading-snug">
                      {card.highlights}
                    </p>
                  </div>

                  <span className="w-9 h-9 rounded-full bg-white text-noir flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-satin-200">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================= DETAILED INTERACTIVE PRICING MENU ================= */}
        <div id="carte-tarifs" className="mt-16 sm:mt-20 pt-12 border-t border-satin-200/70 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div>
              <span className="font-script text-3xl text-satin-500 leading-none">
                Carte &amp; Tarifs
              </span>
              <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-ink">
                Choisissez vos soins
              </h3>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              role="tablist"
              aria-label="Catégories de prestations"
            >
              {SERVICE_CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      active
                        ? 'bg-noir text-white shadow-sm'
                        : 'bg-satin-50 text-ink-muted hover:bg-satin-100 hover:text-ink border border-satin-200/80'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {filteredServices.map((service) => {
              const isSelected = selectedServiceIds.includes(service.id);

              return (
                <article
                  key={service.id}
                  className={`group rounded-2xl p-5 sm:p-6 transition-all duration-300 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-satin-100/80 border-2 border-satin-400 shadow-rosy-md'
                      : 'bg-satin-50/70 hover:bg-white border border-satin-200/80 hover:shadow-rosy-sm'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {service.shortTag && (
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              service.popular
                                ? 'bg-satin-200 text-ink'
                                : 'bg-white text-ink-muted border border-satin-200'
                            }`}
                          >
                            {service.shortTag}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-xs text-ink-soft">
                          <Clock className="w-3.5 h-3.5 text-satin-500" />
                          {formatDuration(service.duration)}
                        </span>
                      </div>

                      <span className="font-serif text-2xl font-bold text-ink shrink-0">
                        {service.price}€
                      </span>
                    </div>

                    <h4 className="mt-3 font-serif text-xl font-semibold text-ink">
                      {service.name}
                    </h4>

                    <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-satin-200/60 flex items-center justify-between gap-3">
                    <span className="text-[11px] text-ink-soft">
                      Finition glossy &amp; huile cuticules incluses
                    </span>

                    <button
                      type="button"
                      onClick={() => onChooseService(service.id)}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-noir text-satin-200'
                          : 'bg-white text-ink border border-satin-300 hover:bg-satin-400 hover:text-white hover:border-satin-400'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Sélectionné</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Choisir</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {selectedServiceIds.length > 0 && (
            <div className="mt-8 rounded-2xl bg-noir text-white p-5 sm:px-7 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-rosy-lg">
              <div className="text-center sm:text-left">
                <p className="text-sm font-semibold">
                  {selectedServiceIds.length}{' '}
                  {selectedServiceIds.length > 1
                    ? 'prestations ajoutées'
                    : 'prestation ajoutée'}{' '}
                  à votre rendez-vous
                </p>
                <p className="text-xs text-white/70 mt-0.5">
                  Finalisez en choisissant votre date et votre créneau horaire.
                </p>
              </div>
              <button
                type="button"
                onClick={onGoToBooking}
                className="btn-petal inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shrink-0"
              >
                <span>Choisir mon créneau</span>
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
