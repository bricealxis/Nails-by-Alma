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
      className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Mentions légales"
    >
      <div
        className="w-full max-w-xl bg-white rounded-[28px] p-6 sm:p-8 shadow-rosy-lg rosegold-border max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-blush-100">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-ink">
            Mentions légales &amp; Conditions
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-9 h-9 rounded-full bg-blush-50 hover:bg-blush-100 flex items-center justify-center text-ink hover:text-berry"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-4 text-sm text-ink-muted leading-relaxed">
          <div>
            <h3 className="font-semibold text-ink">Éditeur du site</h3>
            <p className="mt-1">
              {SALON_INFO.brandName} — Prothésie ongulaire &amp; Manucure russe.
              <br />
              Secteur : {SALON_INFO.city}
              <br />
              Téléphone : {SALON_INFO.phone} · Instagram : {SALON_INFO.instagramHandle}
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-ink">Politique de rendez-vous &amp; retard</h3>
            <p className="mt-1">
              Merci de prévenir au moins 24 heures à l’avance en cas d’empêchement ou de report. Au-delà
              de 15 minutes de retard, la prestation pourra être adaptée ou reportée afin de respecter
              les clientes suivantes.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-ink">Données personnelles</h3>
            <p className="mt-1">
              Les informations renseignées dans le module de réservation (nom, prénom, téléphone,
              email et préférences) sont utilisées exclusivement pour la gestion de votre rendez-vous
              chez {SALON_INFO.brandName}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
