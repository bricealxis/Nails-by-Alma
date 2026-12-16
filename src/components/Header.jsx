import React from 'react';
import BrandLogo from './BrandLogo';

export default function Header({ selectedCount = 0, onBookClick }) {
  return (
    <header className="sticky top-0 z-40 bg-cream/95 backdrop-blur-md border-b border-hairline">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <a
          href="#accueil"
          aria-label="Nails by ALMA — Accueil"
          className="inline-flex items-center min-h-[48px] focus:outline-none"
        >
          <BrandLogo size="sm" />
        </a>

        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[10px] bg-sage-dark hover:bg-sage-deep text-white text-sm font-medium transition-colors"
        >
          <span>Réserver</span>
          {selectedCount > 0 && (
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-white/20 text-white text-xs font-semibold tabular-nums">
              {selectedCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
