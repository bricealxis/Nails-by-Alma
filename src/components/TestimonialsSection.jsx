import React, { useState } from 'react';
import {
  Star,
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Phone,
  Instagram,
  Heart,
} from 'lucide-react';
import { TESTIMONIALS, SALON_INFO } from '../data/salonData';
import { PinkBowIcon } from './BrandLogo';

export default function TestimonialsSection({ onBookClick }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () =>
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const nextReview = () => setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="avis" className="relative bg-noir-soft text-white overflow-hidden">
      {/* Dark-glam testimonial band matching "What Our Clients Say" */}
      <div className="relative pt-16 pb-28 sm:pt-20 sm:pb-32">
        {/* Background Moody Portrait Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/testimonials-dark-bg.jpg"
            alt="Beauté des ongles Nails by ALMA"
            loading="lazy"
            className="w-full h-full object-cover object-left opacity-75"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-noir/35 via-noir-soft/90 to-noir-soft"
            aria-hidden="true"
          />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Spacer over left editorial image on desktop */}
            <div className="hidden lg:block lg:col-span-5" />

            {/* Right Quote Column */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white">
                  Ce Que Disent Nos Clientes
                </h2>

                {/* 5 Pink Stars */}
                <div className="mt-3 flex items-center gap-1">
                  {Array.from({ length: current.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-4 h-4 fill-satin-300 text-satin-300"
                    />
                  ))}
                  <span className="ml-2 text-xs text-white/60">
                    {activeIndex + 1} / {TESTIMONIALS.length}
                  </span>
                </div>

                {/* Quote */}
                <blockquote className="mt-4 text-sm sm:text-base text-white/85 leading-relaxed font-light min-h-[84px]">
                  « {current.comment} »{' '}
                  <Heart className="inline w-3.5 h-3.5 fill-satin-300 text-satin-300 ml-1" />
                </blockquote>

                <p className="mt-3 text-xs sm:text-sm text-satin-200 font-medium">
                  — {current.name} · <span className="text-white/65">{current.service}</span>
                </p>

                {/* Mobile Dots */}
                <div className="mt-5 flex items-center gap-2 sm:hidden">
                  {TESTIMONIALS.map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Avis ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === activeIndex ? 'w-6 bg-satin-300' : 'w-1.5 bg-white/30'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Prev / Next Circular Translucent Arrows (matching right side of reference) */}
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={prevReview}
                  aria-label="Avis précédent"
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-satin-300/20 hover:border-satin-200 flex items-center justify-center text-white transition-all"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextReview}
                  aria-label="Avis suivant"
                  className="w-10 h-10 rounded-full border border-white/25 bg-white/5 hover:bg-satin-300/20 hover:border-satin-200 flex items-center justify-center text-white transition-all"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= FLOATING PINK SATIN "READY TO GLOW?" CTA CARD ================= */}
      <div className="relative z-20 bg-white pt-1 pb-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-20">
          <div className="relative satin-banner-bg rounded-[24px] px-6 py-7 sm:px-10 sm:py-8 shadow-rosy-lg border border-satin-200/90 overflow-hidden">
            {/* Decorative Pink Satin Bow on the right edge like reference */}
            <PinkBowIcon className="pointer-events-none hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 w-24 h-16 opacity-90 rotate-6" />

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              {/* Left Script Heading */}
              <div className="md:col-span-4 text-center md:text-left">
                <p className="font-script text-4xl sm:text-[42px] text-satin-500 leading-none">
                  Prête à Briller ?
                </p>
                <p className="mt-1.5 text-xs sm:text-sm text-ink-muted leading-snug">
                  Réservez votre rendez-vous dès aujourd’hui et donnons vie à vos ongles de rêve.
                </p>
              </div>

              {/* Center Rose Pill Button */}
              <div className="md:col-span-4 flex justify-center">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="btn-satin inline-flex items-center gap-2.5 text-sm font-semibold px-7 py-3.5 rounded-full"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Réserver ma pose</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Right Quick Contact Info */}
              <div className="md:col-span-4 flex flex-col items-center md:items-start gap-2 text-xs text-ink font-medium md:pr-14">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-satin-500 shrink-0" />
                  <span>{SALON_INFO.city}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-satin-500 shrink-0" />
                  <span>{SALON_INFO.phone}</span>
                </span>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 hover:text-satin-500 transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5 text-satin-500 shrink-0" />
                  <span>{SALON_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
