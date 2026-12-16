import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { SALON_INFO } from '../data/salonData';

export default function LegalModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-espresso/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mentions légales"
    >
      <div
        className="w-full max-w-lg bg-white rounded-[12px] p-5 sm:p-6 border border-hairline max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-hairline">
          <h2 className="text-lg sm:text-xl font-semibold text-espresso">
            Mentions légales
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-10 h-10 rounded-[10px] bg-cream border border-hairline hover:bg-linen flex items-center justify-center text-espresso transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4 text-sm text-espresso-muted leading-relaxed">
          <div>
            <h3 className="font-semibold text-espresso">Éditeur</h3>
            <p className="mt-1">
              {SALON_INFO.brandName} · {SALON_INFO.city}
              <br />
              Instagram : {SALON_INFO.instagramHandle}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-espresso">Rendez-vous &amp; retard</h3>
            <p className="mt-1">
              Merci de prévenir au moins 24h à l’avance en cas d’empêchement. Au-delà de 15 minutes
              de retard, la prestation pourra être adaptée ou reportée.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-espresso">Données personnelles</h3>
            <p className="mt-1">
              Les coordonnées saisies lors de la réservation sont utilisées uniquement pour la
              gestion de votre rendez-vous chez {SALON_INFO.brandName}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
