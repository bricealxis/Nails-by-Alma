import React, { useState } from 'react';
import { Check, ArrowDown } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES } from '../data/salonData';
import { formatDuration } from '../utils/dateUtils';

export default function ServicesSection({
  selectedServiceIds,
  onChooseService,
  onGoToBooking,
}) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section
      id="prestations"
      className="py-10 sm:py-14 bg-white border-b border-hairline scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold text-espresso tracking-tight">
            Prestations &amp; Tarifs
          </h2>

          {/* Compact category tabs */}
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar"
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
                  className={`shrink-0 min-h-[40px] px-3.5 py-2 rounded-[8px] text-xs font-medium transition-colors border ${
                    active
                      ? 'bg-taupe text-white border-taupe'
                      : 'bg-cream text-espresso-muted border-hairline hover:bg-linen hover:text-espresso'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean minimal list */}
        <div className="mt-6 rounded-[12px] border border-hairline bg-cream/40 divide-y divide-hairline overflow-hidden">
          {filteredServices.map((service) => {
            const isSelected = selectedServiceIds.includes(service.id);

            return (
              <div
                key={service.id}
                className={`p-4 sm:px-5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 transition-colors ${
                  isSelected ? 'bg-sage-soft/55' : 'bg-white'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm sm:text-[15px] font-medium text-espresso leading-snug">
                    {service.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-2.5 text-xs text-espresso-soft">
                    <span>{formatDuration(service.duration)}</span>
                    <span className="text-hairline" aria-hidden="true">·</span>
                    <span className="font-semibold text-espresso text-sm tabular-nums">
                      {service.price} €
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onChooseService(service.id)}
                  aria-pressed={isSelected}
                  className={`shrink-0 inline-flex items-center justify-center gap-1.5 min-h-[48px] min-w-[104px] px-4 rounded-[10px] text-xs sm:text-sm font-medium transition-colors border ${
                    isSelected
                      ? 'bg-sage-dark text-white border-sage-dark'
                      : 'bg-linen text-espresso border-hairline hover:bg-sand'
                  }`}
                >
                  {isSelected ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Choisi</span>
                    </>
                  ) : (
                    <span>Choisir</span>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {selectedServiceIds.length > 0 && (
          <div className="mt-4 rounded-[12px] bg-sand border border-hairline p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <p className="text-sm font-medium text-espresso text-center sm:text-left">
              {selectedServiceIds.length}{' '}
              {selectedServiceIds.length > 1
                ? 'prestations sélectionnées'
                : 'prestation sélectionnée'}
            </p>
            <button
              type="button"
              onClick={onGoToBooking}
              className="btn-primary w-full sm:w-auto"
            >
              <span>Choisir un créneau</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
