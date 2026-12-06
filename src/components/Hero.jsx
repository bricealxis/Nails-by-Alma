import React from 'react';
import { Calendar, Play, Heart } from 'lucide-react';

export default function Hero({ onBookClick }) {
  return (
    <section
      id="accueil"
      className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] bg-noir text-white flex items-center overflow-hidden pt-24 pb-16 sm:pt-28 sm:pb-20"
    >
      {/* Full-bleed dark-glam background photograph positioned to the right */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-dark-glam.jpg"
          alt="Nails by ALMA — Beauté des mains et manucure gel sur mesure"
          className="w-full h-full object-cover object-center sm:object-right"
        />
        {/* Seamless velvety obsidian gradient fading right photo into deep black on left */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-noir via-noir/85 sm:via-noir/70 to-noir/25 sm:to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-noir via-transparent to-noir/50"
          aria-hidden="true"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 w-full">
        <div className="max-w-xl">
          {/* Dark subtle pill eyebrow matching reference */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 mb-6">
            <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-white/85">
              Studio Ongles &amp; Manucure Russe
            </span>
          </div>

          {/* Contrasting Editorial White Serif + Glossy Baby-Pink Script Headline */}
          <h1 className="leading-[1.06]">
            <span className="block font-serif text-4xl sm:text-5xl lg:text-[60px] font-semibold text-white tracking-tight">
              Sublimez Votre
            </span>
            <span className="mt-1 inline-flex items-center gap-2.5 font-script text-[52px] sm:text-[66px] lg:text-[74px] font-normal text-satin-200 leading-[0.95] drop-shadow-[0_2px_18px_rgba(244,171,199,0.35)]">
              <span>Beauté Naturelle</span>
              {/* Delicate hand-drawn outline heart matching reference */}
              <svg
                viewBox="0 0 32 32"
                fill="none"
                className="w-7 h-7 sm:w-9 sm:h-9 text-satin-200/90 -mt-2 shrink-0"
                aria-hidden="true"
              >
                <path
                  d="M16 26.5C16 26.5 5.5 19.6 5.5 11.8C5.5 8.2 8.2 5.5 11.4 5.5C13.6 5.5 15.2 6.8 16 8.3C16.8 6.8 18.4 5.5 20.6 5.5C23.8 5.5 26.5 8.2 26.5 11.8C26.5 19.6 16 26.5 16 26.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>

          {/* Soft Subtitle */}
          <p className="mt-5 text-sm sm:text-base text-white/80 max-w-md leading-relaxed font-light">
            Ongles impeccables. Finitions de rêve. Votre beauté, notre passion.{' '}
            <Heart className="inline w-3.5 h-3.5 text-satin-300 align-middle ml-0.5" />
          </p>

          {/* CTA Row matching reference */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onBookClick}
              className="btn-petal inline-flex items-center gap-2.5 text-sm font-semibold px-6 py-3.5 rounded-full"
            >
              <Calendar className="w-4 h-4" />
              <span>Réserver ma pose</span>
            </button>

            <a
              href="#galerie"
              className="group inline-flex items-center gap-3 text-sm font-medium text-white/90 hover:text-satin-200 transition-colors"
            >
              <span className="w-10 h-10 rounded-full border border-white/35 bg-white/5 group-hover:border-satin-200 group-hover:bg-satin-200/15 flex items-center justify-center transition-all">
                <Play className="w-3.5 h-3.5 fill-white text-white ml-0.5 group-hover:fill-satin-200 group-hover:text-satin-200" />
              </span>
              <span>Découvrir nos poses</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
