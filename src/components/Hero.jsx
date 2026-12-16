import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function Hero({ onBookClick }) {
  return (
    <section id="accueil" className="bg-cream pt-6 pb-10 sm:pt-12 sm:pb-14 border-b border-hairline">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Copy */}
          <div className="md:col-span-7">
            <h1 className="text-[30px] sm:text-4xl lg:text-[42px] font-semibold text-espresso tracking-tight leading-[1.15]">
              Manucure soignée &amp; minimaliste
            </h1>

            <p className="mt-3 text-sm sm:text-[15px] text-espresso-muted flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-sage-dark shrink-0" />
                <span>{SALON_INFO.city}</span>
              </span>
              <span className="text-hairline" aria-hidden="true">·</span>
              <span>Prise de RDV en ligne</span>
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onBookClick}
                className="btn-primary w-full sm:w-auto"
              >
                <span>Prendre rendez-vous</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clean framed photo */}
          <div className="md:col-span-5">
            <div className="rounded-[12px] overflow-hidden border border-hairline bg-linen aspect-[16/10] md:aspect-[4/4.2]">
              <img
                src="/images/gallery-nude-1.jpg"
                alt="Manucure minimaliste nude par Nails by ALMA"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
