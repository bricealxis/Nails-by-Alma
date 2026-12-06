import React from 'react';
import { Instagram, Phone, MapPin, Lock, Heart, MessageCircle } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SALON_INFO } from '../data/salonData';

export default function Footer({ activeBookingsCount, onOpenProSpace, onOpenLegal }) {
  return (
    <footer className="bg-noir-deep text-white pt-14 pb-9 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top Row matching the sleek black reference footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-9 pb-10 border-b border-white/10 items-center">
          {/* Left Logo */}
          <div className="md:col-span-3 flex flex-col items-center md:items-start">
            <BrandLogo size="md" light />
            <p className="mt-3 text-xs text-white/55 text-center md:text-left">
              Mar – Ven : 09h30 – 19h00 · Sam : 09h30 – 18h00
            </p>
          </div>

          {/* Center Navigation Links */}
          <div className="md:col-span-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-xs text-white/75">
            <a href="#accueil" className="hover:text-satin-200 transition-colors">
              Accueil
            </a>
            <a href="#prestations" className="hover:text-satin-200 transition-colors">
              Prestations
            </a>
            <a href="#galerie" className="hover:text-satin-200 transition-colors">
              Galerie
            </a>
            <a href="#a-propos" className="hover:text-satin-200 transition-colors">
              À propos
            </a>
            <a href="#avis" className="hover:text-satin-200 transition-colors">
              Avis
            </a>
            <a href="#reservation" className="hover:text-satin-200 transition-colors">
              Réserver
            </a>
          </div>

          {/* Right Signature Pink Script Tagline + Minimalist Social Icons */}
          <div className="md:col-span-4 flex flex-col sm:flex-row items-center justify-center md:justify-end gap-5">
            <div className="text-center sm:text-right font-script text-2xl leading-tight text-satin-200">
              <p>Jolis Ongles</p>
              <p>Mains Sublimes</p>
              <p className="inline-flex items-center gap-1">
                <span>Douceur Infinie</span>
                <Heart className="w-3.5 h-3.5 text-satin-300" />
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={SALON_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${SALON_INFO.instagramHandle}`}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-satin-400 text-white flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={`tel:${SALON_INFO.phone}`}
                aria-label="Téléphone"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-satin-400 text-white flex items-center justify-center transition-colors"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="#reservation"
                aria-label="Prendre rendez-vous"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-satin-400 text-white flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Location, Legal & Discreet Pro Space */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/50">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span>
              © {new Date().getFullYear()} {SALON_INFO.brandName}. Tous droits réservés.
            </span>
            <span className="hidden sm:inline text-white/20">•</span>
            <span className="inline-flex items-center gap-1 text-white/65">
              <MapPin className="w-3 h-3 text-satin-300" />
              {SALON_INFO.city}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenLegal}
              className="hover:text-white transition-colors"
            >
              Mentions légales
            </button>

            <span className="text-white/20">|</span>

            <button
              type="button"
              onClick={onOpenProSpace}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.07] hover:bg-white/15 text-satin-200 hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Espace Pro / Mes RDV</span>
              <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-satin-400 text-white text-[10px] font-bold">
                {activeBookingsCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
