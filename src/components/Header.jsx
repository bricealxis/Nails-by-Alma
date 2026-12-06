import React, { useState, useEffect } from 'react';
import { Menu, X, Calendar, Sparkles } from 'lucide-react';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { href: '#accueil', label: 'Accueil' },
  { href: '#prestations', label: 'Prestations' },
  { href: '#galerie', label: 'Galerie' },
  { href: '#a-propos', label: 'À propos' },
  { href: '#avis', label: 'Avis' },
  { href: '#reservation', label: 'Contact' },
];

export default function Header({ selectedCount = 0, onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#accueil');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-nav-dark py-2.5' : 'bg-gradient-to-b from-noir/85 via-noir/40 to-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left Logo */}
        <a
          href="#accueil"
          onClick={() => handleLinkClick('#accueil')}
          aria-label="Nails by ALMA — Accueil"
          className="focus:outline-none"
        >
          <BrandLogo size="sm" light />
        </a>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center gap-7 lg:gap-9" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className={`relative text-xs lg:text-[13px] font-medium tracking-wide transition-colors py-1.5 ${
                  isActive ? 'text-white' : 'text-white/75 hover:text-satin-200'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-satin-300 transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right Pink Pill CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBookClick}
            className="btn-petal inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold px-4 sm:px-5 py-2.5 rounded-full"
          >
            <Calendar className="w-3.5 h-3.5 shrink-0" />
            <span>Réserver</span>
            {selectedCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 text-[10px] font-bold bg-noir text-satin-200 rounded-full">
                {selectedCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 border border-satin-200/25 text-white hover:text-satin-200 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dark Glass Drawer */}
      {mobileOpen && (
        <div className="md:hidden mt-3 mx-4 rounded-3xl bg-noir-soft/95 backdrop-blur-xl border border-satin-200/20 p-3 shadow-2xl animate-fade-in-up">
          <nav className="flex flex-col gap-1" aria-label="Navigation mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-medium text-white/90 hover:bg-white/10 hover:text-satin-200 transition-colors"
              >
                <span>{link.label}</span>
                <Sparkles className="w-3.5 h-3.5 text-satin-300" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
