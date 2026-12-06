import React, { useState, useMemo, useEffect } from 'react';
import {
  X,
  Calendar,
  Clock,
  Phone,
  Mail,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Sparkles,
  Euro,
  MessageSquare,
} from 'lucide-react';
import { formatDuration, formatFrenchDateLong } from '../utils/dateUtils';

const STATUS_BADGES = {
  confirmed: {
    label: 'Confirmé',
    classes: 'bg-blush-100 text-berry border border-berry/25',
  },
  completed: {
    label: 'Honoré',
    classes: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
  },
  cancelled: {
    label: 'Annulé',
    classes: 'bg-gray-100 text-gray-500 border border-gray-200',
  },
};

export default function ProSpaceModal({
  isOpen,
  onClose,
  bookings,
  onUpdateStatus,
  onDeleteBooking,
}) {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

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

  const sortedAndFiltered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...bookings]
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
      .filter((b) => {
        if (filterStatus !== 'all' && b.status !== filterStatus) return false;
        if (!q) return true;
        const haystack = [
          b.id,
          b.client.firstName,
          b.client.lastName,
          b.client.phone,
          b.client.email,
          ...b.services.map((s) => s.name),
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });
  }, [bookings, filterStatus, searchQuery]);

  const stats = useMemo(() => {
    const active = bookings.filter((b) => b.status === 'confirmed');
    const revenue = bookings
      .filter((b) => b.status !== 'cancelled')
      .reduce((sum, b) => sum + (b.totalPrice || 0), 0);
    return {
      confirmedCount: active.length,
      totalCount: bookings.length,
      estimatedRevenue: revenue,
    };
  }, [bookings]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Espace Pro — Gestion des rendez-vous Nails by ALMA"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-blush-50 rounded-[28px] overflow-hidden shadow-rosy-lg border border-rosegold flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="bg-noir text-white px-5 sm:px-7 py-5 border-b border-satin-200/20 flex items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-satin-200">
              <Sparkles className="w-3.5 h-3.5" />
              Espace Pro · Nails by ALMA
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              Mes Rendez-vous Clients
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer l’espace pro"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-satin-400 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* KPI Bar & Controls */}
        <div className="px-5 sm:px-7 py-4 bg-white/60 border-b border-rosegold/30 space-y-4">
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl p-3.5 rosegold-border">
              <p className="text-[11px] font-semibold text-ink-soft uppercase">RDV Confirmés</p>
              <p className="font-serif text-2xl font-bold text-berry mt-0.5">
                {stats.confirmedCount}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-3.5 rosegold-border">
              <p className="text-[11px] font-semibold text-ink-soft uppercase">Total Réservations</p>
              <p className="font-serif text-2xl font-bold text-ink mt-0.5">{stats.totalCount}</p>
            </div>
            <div className="bg-white rounded-2xl p-3.5 rosegold-border">
              <p className="text-[11px] font-semibold text-ink-soft uppercase flex items-center gap-1">
                <Euro className="w-3 h-3 text-berry" />
                CA Estimé
              </p>
              <p className="font-serif text-2xl font-bold text-ink mt-0.5">
                {stats.estimatedRevenue}€
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'all', label: 'Tous' },
                { id: 'confirmed', label: 'Confirmés' },
                { id: 'completed', label: 'Honorés' },
                { id: 'cancelled', label: 'Annulés' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterStatus(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors shrink-0 ${
                    filterStatus === tab.id
                      ? 'bg-berry text-white'
                      : 'bg-white text-ink-muted hover:text-berry rosegold-border'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative sm:w-64">
              <Search className="w-4 h-4 text-ink-soft absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher cliente ou réf..."
                className="w-full pl-9 pr-3 py-2 rounded-full bg-white rosegold-border text-xs text-ink focus:outline-none focus:border-berry"
              />
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-4">
          {sortedAndFiltered.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-3xl rosegold-border">
              <Calendar className="w-10 h-10 text-rosegold mx-auto" />
              <p className="mt-3 font-serif text-xl font-semibold text-ink">
                Aucun rendez-vous trouvé
              </p>
              <p className="text-xs text-ink-muted mt-1">
                Les nouvelles réservations effectuées sur le site apparaîtront ici automatiquement.
              </p>
            </div>
          ) : (
            sortedAndFiltered.map((booking) => {
              const badge = STATUS_BADGES[booking.status] || STATUS_BADGES.confirmed;
              return (
                <article
                  key={booking.id}
                  className="bg-white rounded-3xl p-5 rosegold-border shadow-rosy-sm space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-berry bg-blush-50 px-2.5 py-0.5 rounded-full border border-rosegold/50">
                          {booking.id}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${badge.classes}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-xl font-semibold text-ink">
                        {booking.client.firstName} {booking.client.lastName}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-ink-muted">
                        <span className="inline-flex items-center gap-1 font-semibold text-ink capitalize">
                          <Calendar className="w-3.5 h-3.5 text-berry" />
                          {formatFrenchDateLong(booking.date)} à {booking.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-rosegold-dark" />
                          {formatDuration(booking.totalDuration)}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="font-serif text-2xl font-bold text-berry">
                        {booking.totalPrice}€
                      </span>
                      <p className="text-[11px] text-ink-soft">
                        {booking.needsRemoval ? 'Dépose à prévoir' : 'Ongles nus'}
                      </p>
                    </div>
                  </div>

                  {/* Services & Notes */}
                  <div className="bg-blush-50/80 rounded-2xl p-3.5 space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {booking.services.map((s) => (
                        <span
                          key={s.id}
                          className="text-xs font-medium bg-white text-ink px-3 py-1 rounded-full rosegold-border"
                        >
                          {s.name} ({s.price}€)
                        </span>
                      ))}
                      {booking.needsRemoval && (
                        <span className="text-xs font-medium bg-peach-soft text-berry px-3 py-1 rounded-full">
                          + Supplément dépose
                        </span>
                      )}
                    </div>

                    {booking.client.notes && (
                      <p className="text-xs text-ink-muted flex items-start gap-1.5 pt-1">
                        <MessageSquare className="w-3.5 h-3.5 text-berry shrink-0 mt-0.5" />
                        <span>« {booking.client.notes} »</span>
                      </p>
                    )}
                  </div>

                  {/* Contact + Quick Actions */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
                      <a
                        href={`tel:${booking.client.phone}`}
                        className="inline-flex items-center gap-1 hover:text-berry"
                      >
                        <Phone className="w-3.5 h-3.5 text-rosegold-dark" />
                        {booking.client.phone}
                      </a>
                      <a
                        href={`mailto:${booking.client.email}`}
                        className="inline-flex items-center gap-1 hover:text-berry"
                      >
                        <Mail className="w-3.5 h-3.5 text-rosegold-dark" />
                        {booking.client.email}
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(booking.id, 'completed')}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Honoré
                        </button>
                      )}

                      {booking.status === 'cancelled' ? (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-blush-100 text-berry hover:bg-blush-200 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Rétablir
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(booking.id, 'cancelled')}
                          title="Annuler (libère le créneau sur le calendrier)"
                          className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Annuler
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onDeleteBooking(booking.id)}
                        title="Supprimer définitivement"
                        className="inline-flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 hover:bg-rose-100 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Supprimer
                      </button>
                    </div>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
