import React from 'react';
import { Instagram, MapPin, Clock, Lock } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SALON_INFO } from '../data/salonData';

export default function Footer({
  activeBookingsCount,
  onOpenProSpace,
  onOpenLegal,
}) {
  return (
    <footer
      id="infos"
      className="bg-linen text-espresso border-t border-hairline pt-10 pb-24 md:pb-10 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Infos pratiques */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-hairline">
          {/* Secteur */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-espresso-soft flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-sage-dark" />
              Secteur
            </p>
            <p className="text-sm font-medium text-espresso">{SALON_INFO.city}</p>
            <p className="text-xs text-espresso-muted leading-relaxed">
              {SALON_INFO.addressDetail}
            </p>
          </div>

          {/* Horaires */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-espresso-soft flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-sage-dark" />
              Horaires
            </p>
            <ul className="space-y-1 text-xs sm:text-sm text-espresso-muted">
              {SALON_INFO.openingHours.map((row) => (
                <li key={row.day} className="flex items-center justify-between gap-2">
                  <span>{row.day}</span>
                  <span className="font-medium text-espresso">{row.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / Instagram */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-espresso-soft">
              Instagram
            </p>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-[10px] bg-white border border-hairline text-sm font-medium text-espresso hover:bg-sand transition-colors"
            >
              <Instagram className="w-4 h-4 text-taupe" />
              <span>{SALON_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        {/* Minimal Bottom Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-espresso-soft">
          <div className="flex flex-wrap items-center gap-3">
            <BrandLogo size="sm" />
            <span className="text-hairline" aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenLegal}
              className="min-h-[40px] hover:text-espresso transition-colors"
            >
              Mentions légales
            </button>

            <button
              type="button"
              onClick={onOpenProSpace}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3 rounded-[8px] bg-sand border border-hairline text-espresso-muted hover:text-espresso transition-colors"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Gestion RDV</span>
              <span className="px-1.5 py-0.5 rounded bg-white text-espresso text-[10px] font-semibold tabular-nums border border-hairline">
                {activeBookingsCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
