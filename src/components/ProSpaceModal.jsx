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
  MessageSquare,
} from 'lucide-react';
import { formatDuration, formatFrenchDateLong } from '../utils/dateUtils';

const STATUS_BADGES = {
  confirmed: {
    label: 'Confirmé',
    classes: 'bg-sage-soft text-sage-deep border border-sage/40',
  },
  completed: {
    label: 'Honoré',
    classes: 'bg-linen text-taupe border border-hairline',
  },
  cancelled: {
    label: 'Annulé',
    classes: 'bg-cream text-espresso-soft border border-hairline',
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
      className="fixed inset-0 z-50 bg-espresso/55 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Gestion des rendez-vous Nails by ALMA"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-cream rounded-[12px] overflow-hidden border border-hairline flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white px-4 sm:px-6 py-4 border-b border-hairline flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-espresso-soft">
              Espace Gestion
            </p>
            <h2 className="text-lg sm:text-xl font-semibold text-espresso">
              Mes rendez-vous
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-10 h-10 rounded-[10px] bg-cream border border-hairline hover:bg-linen text-espresso flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* KPIs & Filters */}
        <div className="px-4 sm:px-6 py-4 bg-linen/70 border-b border-hairline space-y-3.5">
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white rounded-[10px] p-3 border border-hairline">
              <p className="text-[11px] text-espresso-soft">Confirmés</p>
              <p className="text-xl font-semibold text-sage-deep mt-0.5 tabular-nums">
                {stats.confirmedCount}
              </p>
            </div>
            <div className="bg-white rounded-[10px] p-3 border border-hairline">
              <p className="text-[11px] text-espresso-soft">Total</p>
              <p className="text-xl font-semibold text-espresso mt-0.5 tabular-nums">
                {stats.totalCount}
              </p>
            </div>
            <div className="bg-white rounded-[10px] p-3 border border-hairline">
              <p className="text-[11px] text-espresso-soft">CA estimé</p>
              <p className="text-xl font-semibold text-espresso mt-0.5 tabular-nums">
                {stats.estimatedRevenue} €
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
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
                  className={`min-h-[40px] px-3.5 py-1.5 rounded-[8px] text-xs font-medium transition-colors shrink-0 border ${
                    filterStatus === tab.id
                      ? 'bg-taupe text-white border-taupe'
                      : 'bg-white text-espresso-muted border-hairline hover:bg-sand'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative sm:w-60">
              <Search className="w-4 h-4 text-espresso-soft absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher..."
                className="w-full min-h-[40px] pl-9 pr-3 py-2 rounded-[8px] bg-white border border-hairline text-xs text-espresso focus:outline-none focus:border-sage-dark"
              />
            </div>
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
          {sortedAndFiltered.length === 0 ? (
            <div className="text-center py-10 bg-white rounded-[10px] border border-hairline">
              <Calendar className="w-8 h-8 text-espresso-soft mx-auto" />
              <p className="mt-2.5 text-sm font-semibold text-espresso">
                Aucun rendez-vous
              </p>
            </div>
          ) : (
            sortedAndFiltered.map((booking) => {
              const badge = STATUS_BADGES[booking.status] || STATUS_BADGES.confirmed;
              return (
                <article
                  key={booking.id}
                  className="bg-white rounded-[10px] p-4 border border-hairline space-y-3"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-taupe bg-linen px-2 py-0.5 rounded-[6px] border border-hairline">
                          {booking.id}
                        </span>
                        <span
                          className={`text-[11px] font-medium px-2 py-0.5 rounded-[6px] ${badge.classes}`}
                        >
                          {badge.label}
                        </span>
                      </div>

                      <h3 className="mt-1.5 text-base font-semibold text-espresso">
                        {booking.client.firstName} {booking.client.lastName}
                      </h3>

                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-espresso-muted">
                        <span className="inline-flex items-center gap-1 font-medium text-espresso capitalize">
                          <Calendar className="w-3.5 h-3.5 text-sage-dark" />
                          {formatFrenchDateLong(booking.date)} à {booking.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-espresso-soft" />
                          {formatDuration(booking.totalDuration)}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-semibold text-espresso tabular-nums">
                        {booking.totalPrice} €
                      </span>
                      <p className="text-[11px] text-espresso-soft">
                        {booking.needsRemoval ? 'Avec dépose' : 'Ongles nus'}
                      </p>
                    </div>
                  </div>

                  <div className="bg-cream rounded-[8px] p-3 border border-hairline space-y-2">
                    <div className="flex flex-wrap gap-1.5">
                      {booking.services.map((s) => (
                        <span
                          key={s.id}
                          className="text-xs bg-white text-espresso px-2.5 py-1 rounded-[6px] border border-hairline"
                        >
                          {s.name} ({s.price} €)
                        </span>
                      ))}
                      {booking.needsRemoval && (
                        <span className="text-xs bg-sand text-taupe px-2.5 py-1 rounded-[6px] border border-hairline">
                          + Dépose
                        </span>
                      )}
                    </div>

                    {booking.client.notes && (
                      <p className="text-xs text-espresso-muted flex items-start gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-taupe shrink-0 mt-0.5" />
                        <span>« {booking.client.notes} »</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-espresso-muted">
                      <a
                        href={`tel:${booking.client.phone}`}
                        className="inline-flex items-center gap-1 hover:text-espresso"
                      >
                        <Phone className="w-3.5 h-3.5 text-espresso-soft" />
                        {booking.client.phone}
                      </a>
                      <a
                        href={`mailto:${booking.client.email}`}
                        className="inline-flex items-center gap-1 hover:text-espresso"
                      >
                        <Mail className="w-3.5 h-3.5 text-espresso-soft" />
                        {booking.client.email}
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {booking.status !== 'completed' && booking.status !== 'cancelled' && (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(booking.id, 'completed')}
                          className="inline-flex items-center gap-1 min-h-[38px] text-xs font-medium px-3 rounded-[8px] bg-sage-soft text-sage-deep hover:bg-sage/25 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Honoré
                        </button>
                      )}

                      {booking.status === 'cancelled' ? (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(booking.id, 'confirmed')}
                          className="inline-flex items-center gap-1 min-h-[38px] text-xs font-medium px-3 rounded-[8px] bg-sage-soft text-sage-deep hover:bg-sage/25 transition-colors"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Rétablir
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onUpdateStatus(booking.id, 'cancelled')}
                          className="inline-flex items-center gap-1 min-h-[38px] text-xs font-medium px-3 rounded-[8px] bg-linen text-espresso-muted border border-hairline hover:bg-sand transition-colors"
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Annuler
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onDeleteBooking(booking.id)}
                        className="inline-flex items-center gap-1 min-h-[38px] text-xs font-medium px-3 rounded-[8px] bg-white text-[#9B4D3E] border border-hairline hover:bg-cream transition-colors"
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
