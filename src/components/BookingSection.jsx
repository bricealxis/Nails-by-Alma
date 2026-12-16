import React, { useState, useMemo, useEffect } from 'react';
import {
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Download,
  ExternalLink,
  Pencil,
  CheckCircle2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';
import {
  SERVICES,
  TIME_SLOTS,
  SALON_INFO,
  DEPOSE_SURCHARGE,
} from '../data/salonData';
import {
  buildMonthGrid,
  formatDuration,
  formatFrenchDateLong,
  getMonthLabel,
  getWeekdaysShort,
  getNextOpenDateISO,
  parseISODate,
} from '../utils/dateUtils';
import {
  downloadBookingICS,
  generateBookingCode,
  getBookedSlotsForDate,
  getGoogleCalendarUrl,
} from '../utils/bookingStorage';

const STEPS = [
  { id: 1, title: 'Soins' },
  { id: 2, title: 'Créneau' },
  { id: 3, title: 'Infos' },
  { id: 4, title: 'Validation' },
];

export default function BookingSection({
  selectedServiceIds,
  onToggleService,
  onClearServices,
  presetNotes,
  bookings,
  onSaveBooking,
  bookingStepSignal,
}) {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState(() => getNextOpenDateISO(1));
  const [selectedTime, setSelectedTime] = useState('');

  const initialCalDate = useMemo(() => parseISODate(getNextOpenDateISO(1)), []);
  const [viewYear, setViewYear] = useState(initialCalDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialCalDate.getMonth());

  const [client, setClient] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    notes: '',
  });
  const [needsRemoval, setNeedsRemoval] = useState(false);
  const [nailStateConfirmed, setNailStateConfirmed] = useState(false);
  const [formErrors, setFormErrors] = useState({});

  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [editingBookingId, setEditingBookingId] = useState(null);

  useEffect(() => {
    if (presetNotes) {
      setClient((prev) => ({
        ...prev,
        notes: prev.notes && prev.notes.includes(presetNotes) ? prev.notes : presetNotes,
      }));
    }
  }, [presetNotes]);

  useEffect(() => {
    if (bookingStepSignal > 0 && confirmedBooking) {
      setConfirmedBooking(null);
      setEditingBookingId(null);
      setStep(1);
    }
  }, [bookingStepSignal, confirmedBooking]);

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds]
  );

  const hasDeposeService = selectedServiceIds.includes('depose-soin');
  const applyRemovalSurcharge = needsRemoval && !hasDeposeService;

  const totalPrice = useMemo(() => {
    const base = selectedServices.reduce((sum, s) => sum + s.price, 0);
    return base + (applyRemovalSurcharge ? DEPOSE_SURCHARGE.price : 0);
  }, [selectedServices, applyRemovalSurcharge]);

  const totalDuration = useMemo(() => {
    const base = selectedServices.reduce((sum, s) => sum + s.duration, 0);
    return base + (applyRemovalSurcharge ? DEPOSE_SURCHARGE.duration : 0);
  }, [selectedServices, applyRemovalSurcharge]);

  const monthGrid = useMemo(
    () => buildMonthGrid(viewYear, viewMonth),
    [viewYear, viewMonth]
  );

  const bookedSlotsForSelectedDate = useMemo(
    () => getBookedSlotsForDate(bookings, selectedDate, editingBookingId),
    [bookings, selectedDate, editingBookingId]
  );

  useEffect(() => {
    if (selectedTime && bookedSlotsForSelectedDate.has(selectedTime)) {
      setSelectedTime('');
    }
  }, [bookedSlotsForSelectedDate, selectedTime]);

  const goPrevMonth = () => {
    if (viewMonth === 0) {
      setViewYear((y) => y - 1);
      setViewMonth(11);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (viewMonth === 11) {
      setViewYear((y) => y + 1);
      setViewMonth(0);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const now = new Date();
  const isAtCurrentMonth =
    viewYear === now.getFullYear() && viewMonth === now.getMonth();

  const validateStep3 = () => {
    const errors = {};
    if (!client.firstName.trim()) errors.firstName = 'Prénom requis.';
    if (!client.lastName.trim()) errors.lastName = 'Nom requis.';
    const cleanedPhone = client.phone.replace(/\s+/g, '');
    if (!cleanedPhone || cleanedPhone.length < 8) {
      errors.phone = 'Numéro de téléphone valide requis.';
    }
    if (!client.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(client.email.trim())) {
      errors.email = 'Adresse email valide requise.';
    }
    if (!nailStateConfirmed) {
      errors.nailStateConfirmed = 'Merci de confirmer l’état de vos ongles.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && selectedServices.length === 0) return;
    if (step === 2 && (!selectedDate || !selectedTime)) return;
    if (step === 3 && !validateStep3()) return;
    setStep((s) => Math.min(4, s + 1));
  };

  const handleConfirmBooking = () => {
    const bookingRecord = {
      id: editingBookingId || generateBookingCode(),
      createdAt: new Date().toISOString(),
      status: 'confirmed',
      date: selectedDate,
      time: selectedTime,
      services: selectedServices.map((s) => ({
        id: s.id,
        name: s.name,
        price: s.price,
        duration: s.duration,
      })),
      needsRemoval: applyRemovalSurcharge,
      totalPrice,
      totalDuration,
      client: {
        firstName: client.firstName.trim(),
        lastName: client.lastName.trim(),
        phone: client.phone.trim(),
        email: client.email.trim(),
        notes: client.notes.trim(),
      },
    };

    onSaveBooking(bookingRecord, Boolean(editingBookingId));
    setConfirmedBooking(bookingRecord);
    setEditingBookingId(null);
  };

  const handleEditConfirmedBooking = () => {
    if (!confirmedBooking) return;
    setEditingBookingId(confirmedBooking.id);
    setSelectedDate(confirmedBooking.date);
    setSelectedTime(confirmedBooking.time);
    setNeedsRemoval(confirmedBooking.needsRemoval);
    setNailStateConfirmed(true);
    const parsed = parseISODate(confirmedBooking.date);
    setViewYear(parsed.getFullYear());
    setViewMonth(parsed.getMonth());
    setConfirmedBooking(null);
    setStep(2);
  };

  const handleStartNewBooking = () => {
    setConfirmedBooking(null);
    setEditingBookingId(null);
    onClearServices();
    setSelectedTime('');
    setNeedsRemoval(false);
    setNailStateConfirmed(false);
    setClient((prev) => ({ ...prev, notes: '' }));
    setStep(1);
  };

  return (
    <section id="reservation" className="py-10 sm:py-14 bg-white scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl sm:text-[28px] font-semibold text-espresso tracking-tight">
            Réservation
          </h2>
          {!confirmedBooking && (
            <span className="text-xs font-medium text-espresso-soft">
              Étape {step} / {STEPS.length}
            </span>
          )}
        </div>

        <div className="mt-5 rounded-[12px] bg-cream border border-hairline p-4 sm:p-6">
          {editingBookingId && !confirmedBooking && (
            <div className="mb-5 flex items-center justify-between gap-3 px-4 py-3 rounded-[10px] bg-linen border border-hairline text-xs sm:text-sm text-espresso">
              <span className="flex items-center gap-2 font-medium">
                <Pencil className="w-4 h-4 text-taupe shrink-0" />
                Modification · <strong>{editingBookingId}</strong>
              </span>
              <button
                type="button"
                onClick={handleStartNewBooking}
                className="text-xs font-medium text-taupe underline underline-offset-2"
              >
                Annuler
              </button>
            </div>
          )}

          {/* Compact Mobile-First Stepper */}
          {!confirmedBooking && (
            <div className="mb-6 grid grid-cols-4 gap-2" aria-label="Étapes de réservation">
              {STEPS.map((item) => {
                const completed = step > item.id;
                const current = step === item.id;
                const canJump = completed;

                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!canJump}
                    onClick={() => canJump && setStep(item.id)}
                    className={`flex flex-col items-start gap-1.5 text-left transition-colors ${
                      canJump ? 'cursor-pointer' : 'cursor-default'
                    }`}
                  >
                    <div
                      className={`h-1.5 w-full rounded-full transition-colors ${
                        completed
                          ? 'bg-taupe'
                          : current
                            ? 'bg-sage-dark'
                            : 'bg-hairline'
                      }`}
                    />
                    <span
                      className={`text-[11px] sm:text-xs font-medium truncate w-full ${
                        current
                          ? 'text-espresso'
                          : completed
                            ? 'text-taupe'
                            : 'text-espresso-soft'
                      }`}
                    >
                      {item.id}. {item.title}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* ================= CONFIRMATION SCREEN ================= */}
          {confirmedBooking ? (
            <div className="py-2 space-y-5 animate-fade-in-up">
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-[10px] bg-sage-soft text-sage-deep flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold text-espresso">
                    Rendez-vous confirmé, {confirmedBooking.client.firstName}
                  </h3>
                  <p className="mt-0.5 text-xs text-espresso-muted">
                    Référence :{' '}
                    <span className="font-mono font-semibold text-espresso bg-sand px-2 py-0.5 rounded-md border border-hairline">
                      {confirmedBooking.id}
                    </span>
                  </p>
                </div>
              </div>

              <div className="rounded-[10px] bg-white border border-hairline p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-hairline">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-espresso-soft font-medium">
                      Date &amp; Horaire
                    </p>
                    <p className="text-base font-semibold text-espresso capitalize mt-0.5">
                      {formatFrenchDateLong(confirmedBooking.date)} à {confirmedBooking.time}
                    </p>
                  </div>
                  <span className="px-3 py-1.5 rounded-[8px] bg-linen border border-hairline text-xs font-semibold text-espresso tabular-nums">
                    {formatDuration(confirmedBooking.totalDuration)} · {confirmedBooking.totalPrice} €
                  </span>
                </div>

                <ul className="space-y-2">
                  {confirmedBooking.services.map((s) => (
                    <li
                      key={s.id}
                      className="flex items-center justify-between text-sm text-espresso"
                    >
                      <span>{s.name}</span>
                      <span className="font-semibold tabular-nums">{s.price} €</span>
                    </li>
                  ))}
                  {confirmedBooking.needsRemoval && (
                    <li className="flex items-center justify-between text-sm text-espresso-muted">
                      <span>{DEPOSE_SURCHARGE.label}</span>
                      <span className="font-semibold tabular-nums">
                        +{DEPOSE_SURCHARGE.price} €
                      </span>
                    </li>
                  )}
                </ul>

                <div className="pt-3 border-t border-hairline flex items-start gap-2 text-xs text-espresso-muted">
                  <MapPin className="w-4 h-4 text-sage-dark shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-espresso">
                      {SALON_INFO.brandName} · {SALON_INFO.city}
                    </p>
                    <p className="text-espresso-soft mt-0.5">{SALON_INFO.addressDetail}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => downloadBookingICS(confirmedBooking)}
                  className="btn-primary w-full"
                >
                  <Download className="w-4 h-4" />
                  <span>Ajouter à l’agenda (.ics)</span>
                </button>

                <a
                  href={getGoogleCalendarUrl(confirmedBooking)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary w-full"
                >
                  <ExternalLink className="w-4 h-4 text-taupe" />
                  <span>Google Calendar</span>
                </a>
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={handleEditConfirmedBooking}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-espresso-muted hover:text-espresso font-medium transition-colors"
                >
                  <Pencil className="w-4 h-4" />
                  <span>Modifier le rendez-vous</span>
                </button>

                <button
                  type="button"
                  onClick={handleStartNewBooking}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-espresso-muted hover:text-espresso font-medium transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Nouveau rendez-vous</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* ================= STEP 1: SERVICES ================= */}
              {step === 1 && (
                <div className="animate-fade-in-up">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-base sm:text-lg font-semibold text-espresso">
                      Choisissez vos soins
                    </h3>
                    {selectedServices.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearServices}
                        className="text-xs font-medium text-taupe underline underline-offset-2"
                      >
                        Effacer
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SERVICES.map((service) => {
                      const active = selectedServiceIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onToggleService(service.id)}
                          aria-pressed={active}
                          className={`text-left min-h-[60px] p-3.5 rounded-[10px] border transition-colors flex items-center justify-between gap-3 ${
                            active
                              ? 'bg-sage-soft/65 border-sage-dark'
                              : 'bg-white border-hairline hover:bg-linen/70'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-5 h-5 rounded-[6px] flex items-center justify-center shrink-0 border transition-colors ${
                                active
                                  ? 'bg-sage-dark border-sage-dark text-white'
                                  : 'bg-cream border-hairline'
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5" />}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-medium text-espresso leading-snug">
                                {service.name}
                              </p>
                              <p className="text-xs text-espresso-soft mt-0.5 flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {formatDuration(service.duration)}
                              </p>
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-espresso shrink-0 tabular-nums">
                            {service.price} €
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* ================= STEP 2: DATE & TIME ================= */}
              {step === 2 && (
                <div className="animate-fade-in-up">
                  <h3 className="text-base sm:text-lg font-semibold text-espresso">
                    Date et horaire
                  </h3>
                  <p className="text-xs text-espresso-soft mt-0.5">
                    Mar – Sam · Fermé dimanche et lundi
                  </p>

                  <div className="mt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
                    {/* Calendar */}
                    <div className="md:col-span-7 bg-white rounded-[10px] p-4 border border-hairline">
                      <div className="flex items-center justify-between mb-3">
                        <button
                          type="button"
                          onClick={goPrevMonth}
                          disabled={isAtCurrentMonth}
                          aria-label="Mois précédent"
                          className="w-10 h-10 rounded-[8px] flex items-center justify-center bg-cream border border-hairline text-espresso hover:bg-linen disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <h4 className="text-sm sm:text-base font-semibold text-espresso">
                          {getMonthLabel(viewYear, viewMonth)}
                        </h4>
                        <button
                          type="button"
                          onClick={goNextMonth}
                          aria-label="Mois suivant"
                          className="w-10 h-10 rounded-[8px] flex items-center justify-center bg-cream border border-hairline text-espresso hover:bg-linen transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
                        {getWeekdaysShort().map((day) => (
                          <span
                            key={day}
                            className={`text-[11px] font-medium py-1 ${
                              day === 'Dim' || day === 'Lun'
                                ? 'text-espresso-soft/50'
                                : 'text-espresso-muted'
                            }`}
                          >
                            {day}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {monthGrid.map((cell, idx) => {
                          if (!cell) {
                            return <div key={`empty-${idx}`} className="aspect-square" />;
                          }
                          const isSelected = cell.iso === selectedDate;
                          const dayBookedCount = cell.isSelectable
                            ? getBookedSlotsForDate(bookings, cell.iso, editingBookingId).size
                            : 0;
                          const isDayFull =
                            cell.isSelectable && dayBookedCount >= TIME_SLOTS.length;

                          return (
                            <button
                              key={cell.iso}
                              type="button"
                              disabled={!cell.isSelectable || isDayFull}
                              onClick={() => {
                                setSelectedDate(cell.iso);
                                setSelectedTime('');
                              }}
                              title={
                                cell.isClosed
                                  ? 'Jour fermé'
                                  : isDayFull
                                    ? 'Complet'
                                    : formatFrenchDateLong(cell.iso)
                              }
                              className={`relative aspect-square rounded-[8px] flex flex-col items-center justify-center text-sm font-medium transition-colors ${
                                isSelected
                                  ? 'bg-taupe text-white font-semibold'
                                  : !cell.isSelectable || isDayFull
                                    ? 'bg-cream/60 text-espresso-soft/40 line-through cursor-not-allowed'
                                    : 'bg-cream hover:bg-sand text-espresso'
                              } ${cell.isToday && !isSelected ? 'ring-1 ring-sage-dark' : ''}`}
                            >
                              <span>{cell.dayNumber}</span>
                              {cell.isSelectable && dayBookedCount > 0 && !isDayFull && (
                                <span
                                  className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                                    isSelected ? 'bg-white' : 'bg-sage-dark'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div className="md:col-span-5 bg-white rounded-[10px] p-4 border border-hairline flex flex-col justify-between gap-4">
                      <div>
                        <p className="text-xs font-medium text-espresso-soft">
                          Créneaux disponibles
                        </p>
                        <p className="mt-0.5 text-sm sm:text-base font-semibold text-espresso capitalize">
                          {formatFrenchDateLong(selectedDate)}
                        </p>

                        <div className="mt-4 grid grid-cols-2 gap-2">
                          {TIME_SLOTS.map((slot) => {
                            const isOccupied = bookedSlotsForSelectedDate.has(slot);
                            const isPicked = selectedTime === slot;

                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isOccupied}
                                onClick={() => setSelectedTime(slot)}
                                className={`min-h-[48px] px-3 py-2 rounded-[10px] text-sm font-medium transition-colors border flex flex-col items-center justify-center ${
                                  isOccupied
                                    ? 'bg-cream text-espresso-soft/50 border-dashed border-hairline cursor-not-allowed'
                                    : isPicked
                                      ? 'bg-sage-dark text-white border-sage-dark'
                                      : 'bg-cream text-espresso border-hairline hover:bg-linen'
                                }`}
                              >
                                <span className="tabular-nums">{slot}</span>
                                <span
                                  className={`text-[10px] ${
                                    isOccupied
                                      ? 'text-espresso-soft/60'
                                      : isPicked
                                        ? 'text-white/90'
                                        : 'text-espresso-soft'
                                  }`}
                                >
                                  {isOccupied ? 'Complet' : 'Libre'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="p-3 rounded-[8px] bg-linen text-xs text-espresso-muted">
                        Durée estimée :{' '}
                        <strong className="text-espresso">{formatDuration(totalDuration)}</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 3: CLIENT INFO ================= */}
              {step === 3 && (
                <div className="animate-fade-in-up space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold text-espresso">
                    Vos coordonnées
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label
                        htmlFor="client-firstname"
                        className="block text-xs font-medium text-espresso mb-1.5"
                      >
                        Prénom *
                      </label>
                      <input
                        id="client-firstname"
                        type="text"
                        value={client.firstName}
                        onChange={(e) => {
                          setClient({ ...client, firstName: e.target.value });
                          setFormErrors((prev) => ({ ...prev, firstName: undefined }));
                        }}
                        placeholder="Camille"
                        className="input-clean"
                      />
                      {formErrors.firstName && (
                        <p className="mt-1 text-xs text-[#9B4D3E]">{formErrors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-lastname"
                        className="block text-xs font-medium text-espresso mb-1.5"
                      >
                        Nom *
                      </label>
                      <input
                        id="client-lastname"
                        type="text"
                        value={client.lastName}
                        onChange={(e) => {
                          setClient({ ...client, lastName: e.target.value });
                          setFormErrors((prev) => ({ ...prev, lastName: undefined }));
                        }}
                        placeholder="Laurent"
                        className="input-clean"
                      />
                      {formErrors.lastName && (
                        <p className="mt-1 text-xs text-[#9B4D3E]">{formErrors.lastName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-phone"
                        className="block text-xs font-medium text-espresso mb-1.5"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="client-phone"
                        type="tel"
                        value={client.phone}
                        onChange={(e) => {
                          setClient({ ...client, phone: e.target.value });
                          setFormErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="06 12 34 56 78"
                        className="input-clean"
                      />
                      {formErrors.phone && (
                        <p className="mt-1 text-xs text-[#9B4D3E]">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="client-email"
                        className="block text-xs font-medium text-espresso mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="client-email"
                        type="email"
                        value={client.email}
                        onChange={(e) => {
                          setClient({ ...client, email: e.target.value });
                          setFormErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="camille@exemple.fr"
                        className="input-clean"
                      />
                      {formErrors.email && (
                        <p className="mt-1 text-xs text-[#9B4D3E]">{formErrors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="client-notes"
                      className="block text-xs font-medium text-espresso mb-1.5"
                    >
                      Inspiration ou note (optionnel)
                    </label>
                    <textarea
                      id="client-notes"
                      rows={2}
                      value={client.notes}
                      onChange={(e) => setClient({ ...client, notes: e.target.value })}
                      placeholder="Ex. Amande courte, nude lacté, micro-French..."
                      className="w-full px-4 py-3 rounded-[10px] bg-white border border-hairline text-sm text-espresso placeholder:text-espresso-soft/70 focus:outline-none focus:border-sage-dark focus:ring-1 focus:ring-sage-dark resize-none"
                    />
                  </div>

                  {/* Nail Condition */}
                  <div className="p-4 rounded-[10px] bg-white border border-hairline space-y-3">
                    <p className="text-xs font-semibold text-espresso">
                      État actuel de vos ongles
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setNeedsRemoval(false)}
                        className={`min-h-[56px] p-3.5 rounded-[10px] text-left border transition-colors ${
                          !needsRemoval
                            ? 'bg-sage-soft/65 border-sage-dark'
                            : 'bg-cream border-hairline hover:bg-linen'
                        }`}
                      >
                        <p className="text-sm font-medium text-espresso">Ongles nus</p>
                        <p className="text-xs text-espresso-soft mt-0.5">
                          Aucune dépose nécessaire
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNeedsRemoval(true)}
                        className={`min-h-[56px] p-3.5 rounded-[10px] text-left border transition-colors ${
                          needsRemoval
                            ? 'bg-sage-soft/65 border-sage-dark'
                            : 'bg-cream border-hairline hover:bg-linen'
                        }`}
                      >
                        <p className="text-sm font-medium text-espresso">Dépose à prévoir</p>
                        <p className="text-xs text-espresso-soft mt-0.5">
                          {hasDeposeService
                            ? 'Déjà incluse'
                            : `+${DEPOSE_SURCHARGE.price} € · +${DEPOSE_SURCHARGE.duration} min`}
                        </p>
                      </button>
                    </div>

                    <label className="flex items-start gap-3 cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={nailStateConfirmed}
                        onChange={(e) => {
                          setNailStateConfirmed(e.target.checked);
                          setFormErrors((prev) => ({
                            ...prev,
                            nailStateConfirmed: undefined,
                          }));
                        }}
                        className="mt-0.5 w-4 h-4 rounded accent-sage-dark cursor-pointer"
                      />
                      <span className="text-xs text-espresso-muted leading-snug">
                        Je confirme l’état actuel de mes ongles pour le jour du rendez-vous. *
                      </span>
                    </label>
                    {formErrors.nailStateConfirmed && (
                      <p className="text-xs text-[#9B4D3E] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {formErrors.nailStateConfirmed}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* ================= STEP 4: SUMMARY ================= */}
              {step === 4 && (
                <div className="animate-fade-in-up space-y-4">
                  <h3 className="text-base sm:text-lg font-semibold text-espresso">
                    Récapitulatif
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-7 bg-white rounded-[10px] p-4 sm:p-5 border border-hairline space-y-4">
                      <ul className="space-y-2.5">
                        {selectedServices.map((s) => (
                          <li
                            key={s.id}
                            className="flex items-center justify-between text-sm text-espresso pb-2.5 border-b border-hairline last:border-b-0 last:pb-0"
                          >
                            <div>
                              <p className="font-medium">{s.name}</p>
                              <p className="text-xs text-espresso-soft">
                                {formatDuration(s.duration)}
                              </p>
                            </div>
                            <span className="font-semibold tabular-nums">{s.price} €</span>
                          </li>
                        ))}
                        {applyRemovalSurcharge && (
                          <li className="flex items-center justify-between text-sm text-espresso pt-2 border-t border-hairline">
                            <div>
                              <p className="font-medium">{DEPOSE_SURCHARGE.label}</p>
                              <p className="text-xs text-espresso-soft">
                                +{DEPOSE_SURCHARGE.duration} min
                              </p>
                            </div>
                            <span className="font-semibold tabular-nums">
                              +{DEPOSE_SURCHARGE.price} €
                            </span>
                          </li>
                        )}
                      </ul>

                      <div className="pt-3 border-t border-hairline flex items-center justify-between">
                        <span className="text-xs text-espresso-soft">
                          Durée : <strong className="text-espresso">{formatDuration(totalDuration)}</strong>
                        </span>
                        <span className="text-xl font-semibold text-espresso tabular-nums">
                          {totalPrice} €
                        </span>
                      </div>
                    </div>

                    <div className="md:col-span-5 bg-white rounded-[10px] p-4 sm:p-5 border border-hairline space-y-3.5 text-sm">
                      <div>
                        <p className="text-[11px] uppercase tracking-wider text-espresso-soft font-medium">
                          Créneau
                        </p>
                        <p className="mt-0.5 font-semibold text-espresso capitalize">
                          {formatFrenchDateLong(selectedDate)}
                        </p>
                        <p className="text-xs font-medium text-sage-deep">à {selectedTime}</p>
                      </div>

                      <div className="pt-3 border-t border-hairline">
                        <p className="text-[11px] uppercase tracking-wider text-espresso-soft font-medium">
                          Client
                        </p>
                        <p className="mt-0.5 font-medium text-espresso">
                          {client.firstName} {client.lastName}
                        </p>
                        <p className="text-xs text-espresso-muted">{client.phone}</p>
                        <p className="text-xs text-espresso-muted">{client.email}</p>
                        {client.notes && (
                          <p className="mt-2 text-xs text-espresso-muted bg-cream p-2.5 rounded-[8px] border border-hairline">
                            « {client.notes} »
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= LIVE FOOTER SUMMARY & ACTIONS ================= */}
              <div className="mt-6 pt-5 border-t border-hairline flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                <div className="flex items-center justify-between sm:justify-start gap-4 bg-white px-4 py-3 rounded-[10px] border border-hairline">
                  <div>
                    <p className="text-[11px] text-espresso-soft">Total estimé</p>
                    <p className="text-lg font-semibold text-espresso leading-tight tabular-nums">
                      {totalPrice} €
                    </p>
                  </div>
                  <div className="h-6 w-px bg-hairline" />
                  <div>
                    <p className="text-[11px] text-espresso-soft">Durée</p>
                    <p className="text-sm font-medium text-taupe leading-tight">
                      {formatDuration(totalDuration)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      className="btn-secondary flex-1 sm:flex-none"
                    >
                      Retour
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      disabled={
                        (step === 1 && selectedServices.length === 0) ||
                        (step === 2 && (!selectedDate || !selectedTime))
                      }
                      className="btn-primary flex-1 sm:flex-none"
                    >
                      <span>Continuer</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleConfirmBooking}
                      className="btn-primary flex-1 sm:flex-none"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {editingBookingId ? 'Enregistrer' : 'Confirmer'}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
