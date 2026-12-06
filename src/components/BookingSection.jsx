import React, { useState, useMemo, useEffect } from 'react';
import {
  Check,
  Clock,
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  User,
  Phone,
  Mail,
  MessageSquareHeart,
  MapPin,
  Download,
  ExternalLink,
  Pencil,
  CheckCircle2,
  AlertCircle,
  Plus,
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
  { id: 1, title: 'Prestations', subtitle: 'Vos soins' },
  { id: 2, title: 'Date & Heure', subtitle: 'Votre créneau' },
  { id: 3, title: 'Vos infos', subtitle: 'Préférences' },
  { id: 4, title: 'Validation', subtitle: 'Récapitulatif' },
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
    if (!client.firstName.trim()) errors.firstName = 'Veuillez indiquer votre prénom.';
    if (!client.lastName.trim()) errors.lastName = 'Veuillez indiquer votre nom.';
    const cleanedPhone = client.phone.replace(/\s+/g, '');
    if (!cleanedPhone || cleanedPhone.length < 8) {
      errors.phone = 'Veuillez indiquer un numéro de téléphone valide.';
    }
    if (!client.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(client.email.trim())) {
      errors.email = 'Veuillez indiquer une adresse email valide.';
    }
    if (!nailStateConfirmed) {
      errors.nailStateConfirmed =
        'Merci de confirmer l’état actuel de vos ongles avant de continuer.';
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

  const progressPercentage = confirmedBooking ? 100 : ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <section id="reservation" className="py-16 sm:py-24 bg-white scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Heading */}
        <div className="text-center max-w-xl mx-auto">
          <span className="font-script text-3xl sm:text-4xl text-satin-500 leading-none block">
            Rendez-vous en ligne
          </span>
          <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-ink">
            Réservez Votre Pose
          </h2>
          <p className="mt-2.5 text-sm text-ink-muted">
            Sélectionnez vos soins, votre jour et votre créneau horaire. Confirmation immédiate.
          </p>
        </div>

        {/* Booking Shell */}
        <div className="mt-9 rounded-[26px] bg-satin-50 border border-satin-200/90 shadow-rosy-md p-5 sm:p-8 lg:p-9">
          {editingBookingId && !confirmedBooking && (
            <div className="mb-6 flex items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-satin-100 border border-satin-300 text-xs sm:text-sm text-ink">
              <span className="flex items-center gap-2 font-medium">
                <Pencil className="w-4 h-4 text-satin-500 shrink-0" />
                Modification du rendez-vous <strong>{editingBookingId}</strong>
              </span>
              <button
                type="button"
                onClick={handleStartNewBooking}
                className="text-xs font-semibold text-satin-500 hover:underline"
              >
                Annuler
              </button>
            </div>
          )}

          {/* Stepper */}
          {!confirmedBooking && (
            <div className="mb-8">
              <div className="relative flex items-center justify-between">
                <div className="absolute left-4 right-4 top-5 h-[3px] bg-satin-200/80 rounded-full" />
                <div
                  className="absolute left-4 top-5 h-[3px] bg-gradient-to-r from-noir to-satin-400 rounded-full transition-all duration-500"
                  style={{
                    width: `calc(${progressPercentage}% - ${progressPercentage === 100 ? '32px' : '16px'})`,
                  }}
                />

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
                      className={`relative z-10 flex flex-col items-center ${
                        canJump ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <span
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                          completed
                            ? 'bg-noir text-satin-200 shadow-sm'
                            : current
                              ? 'bg-satin-400 text-white shadow-rosy-sm scale-105'
                              : 'bg-white text-ink-soft border border-satin-200'
                        }`}
                      >
                        {completed ? <Check className="w-4 h-4" /> : item.id}
                      </span>
                      <span
                        className={`mt-2 text-xs font-semibold ${
                          current || completed ? 'text-ink' : 'text-ink-soft'
                        }`}
                      >
                        {item.title}
                      </span>
                      <span className="hidden sm:block text-[11px] text-ink-soft">
                        {item.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= CONFIRMATION SCREEN ================= */}
          {confirmedBooking ? (
            <div className="text-center py-4 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto rounded-full bg-noir text-satin-200 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <p className="mt-4 font-script text-4xl text-satin-500 leading-none">
                Merci {confirmedBooking.client.firstName} !
              </p>
              <h3 className="mt-1 font-serif text-3xl font-semibold text-ink">
                Votre rendez-vous est confirmé
              </h3>
              <p className="mt-2 text-sm text-ink-muted">
                Référence :{' '}
                <span className="font-mono font-bold text-ink bg-satin-200/80 px-2.5 py-0.5 rounded-full">
                  {confirmedBooking.id}
                </span>
              </p>

              <div className="mt-7 text-left max-w-xl mx-auto rounded-2xl bg-white p-6 border border-satin-200 shadow-rosy-sm space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-satin-100">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ink-soft font-semibold">
                      Date &amp; Horaire
                    </p>
                    <p className="font-serif text-xl font-semibold text-ink capitalize mt-0.5">
                      {formatFrenchDateLong(confirmedBooking.date)} à {confirmedBooking.time}
                    </p>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-full bg-noir text-satin-200 text-xs font-semibold">
                    {formatDuration(confirmedBooking.totalDuration)} · {confirmedBooking.totalPrice}€
                  </span>
                </div>

                <div>
                  <p className="text-[11px] uppercase tracking-wider text-ink-soft font-semibold mb-2">
                    Prestations retenues
                  </p>
                  <ul className="space-y-1.5">
                    {confirmedBooking.services.map((s) => (
                      <li key={s.id} className="flex items-center justify-between text-sm text-ink">
                        <span className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-satin-500" />
                          {s.name}
                        </span>
                        <span className="font-semibold">{s.price}€</span>
                      </li>
                    ))}
                    {confirmedBooking.needsRemoval && (
                      <li className="flex items-center justify-between text-sm text-ink-muted">
                        <span className="flex items-center gap-2">
                          <Plus className="w-4 h-4 text-satin-500" />
                          {DEPOSE_SURCHARGE.label}
                        </span>
                        <span className="font-semibold">+{DEPOSE_SURCHARGE.price}€</span>
                      </li>
                    )}
                  </ul>
                </div>

                <div className="pt-3 border-t border-satin-100 flex items-start gap-2.5 text-xs sm:text-sm text-ink-muted">
                  <MapPin className="w-4 h-4 text-satin-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-ink">
                      {SALON_INFO.brandName} — {SALON_INFO.city}
                    </p>
                    <p className="text-xs text-ink-soft">{SALON_INFO.addressDetail}</p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => downloadBookingICS(confirmedBooking)}
                  className="btn-satin inline-flex items-center gap-2 text-sm font-semibold px-6 py-3.5 rounded-full"
                >
                  <Download className="w-4 h-4" />
                  <span>Ajouter à mon agenda (.ics)</span>
                </button>

                <a
                  href={getGoogleCalendarUrl(confirmedBooking)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-satin-100 text-ink text-sm font-semibold px-5 py-3.5 rounded-full border border-satin-200 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 text-satin-500" />
                  <span>Google Calendar</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-sm">
                <button
                  type="button"
                  onClick={handleEditConfirmedBooking}
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink font-medium transition-colors"
                >
                  <Pencil className="w-4 h-4 text-satin-500" />
                  <span>Modifier ma réservation</span>
                </button>

                <button
                  type="button"
                  onClick={handleStartNewBooking}
                  className="inline-flex items-center gap-1.5 text-ink-muted hover:text-ink font-medium transition-colors"
                >
                  <RotateCcw className="w-4 h-4 text-satin-500" />
                  <span>Réserver un autre créneau</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* ================= STEP 1: SERVICES ================= */}
              {step === 1 && (
                <div className="animate-fade-in-up">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-ink">
                        1. Choisissez vos prestations
                      </h3>
                      <p className="text-xs sm:text-sm text-ink-muted mt-0.5">
                        Sélectionnez une ou plusieurs prestations (calcul automatique du tarif et de
                        la durée).
                      </p>
                    </div>
                    {selectedServices.length > 0 && (
                      <button
                        type="button"
                        onClick={onClearServices}
                        className="self-start sm:self-auto text-xs font-semibold text-satin-500 hover:underline"
                      >
                        Tout désélectionner
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {SERVICES.map((service) => {
                      const active = selectedServiceIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => onToggleService(service.id)}
                          aria-pressed={active}
                          className={`text-left p-4 rounded-2xl transition-all duration-200 flex items-start justify-between gap-3 ${
                            active
                              ? 'bg-white border-2 border-satin-400 shadow-rosy-sm'
                              : 'bg-white/80 hover:bg-white border border-satin-200/80'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <span
                              className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                                active
                                  ? 'bg-noir text-satin-200'
                                  : 'border border-satin-300 bg-satin-50'
                              }`}
                            >
                              {active && <Check className="w-3.5 h-3.5" />}
                            </span>
                            <div>
                              <p className="font-semibold text-sm text-ink leading-snug">
                                {service.name}
                              </p>
                              <p className="text-xs text-ink-soft mt-1 flex items-center gap-1">
                                <Clock className="w-3 h-3 text-satin-500" />
                                {formatDuration(service.duration)}
                              </p>
                            </div>
                          </div>
                          <span className="font-serif text-xl font-bold text-ink shrink-0">
                            {service.price}€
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
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    2. Choisissez votre date et horaire
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Ouvert du mardi au samedi · Fermé le dimanche et le lundi. Les créneaux déjà
                    réservés sont automatiquement bloqués.
                  </p>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-5">
                    {/* Calendar */}
                    <div className="md:col-span-7 bg-white rounded-2xl p-5 border border-satin-200">
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={goPrevMonth}
                          disabled={isAtCurrentMonth}
                          aria-label="Mois précédent"
                          className="w-9 h-9 rounded-full flex items-center justify-center bg-satin-50 text-ink hover:bg-satin-100 disabled:opacity-35 disabled:cursor-not-allowed transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <h4 className="font-serif text-xl font-semibold text-ink">
                          {getMonthLabel(viewYear, viewMonth)}
                        </h4>
                        <button
                          type="button"
                          onClick={goNextMonth}
                          aria-label="Mois suivant"
                          className="w-9 h-9 rounded-full flex items-center justify-center bg-satin-50 text-ink hover:bg-satin-100 transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center mb-2">
                        {getWeekdaysShort().map((day) => (
                          <span
                            key={day}
                            className={`text-[11px] font-semibold uppercase tracking-wider py-1 ${
                              day === 'Dim' || day === 'Lun' ? 'text-ink-soft/50' : 'text-ink-muted'
                            }`}
                          >
                            {day}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1.5">
                        {monthGrid.map((cell, idx) => {
                          if (!cell) {
                            return <div key={`empty-${idx}`} className="aspect-square" />;
                          }
                          const isSelected = cell.iso === selectedDate;
                          const dayBookedCount = cell.isSelectable
                            ? getBookedSlotsForDate(bookings, cell.iso, editingBookingId).size
                            : 0;
                          const isDayFull = cell.isSelectable && dayBookedCount >= TIME_SLOTS.length;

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
                              className={`relative aspect-square rounded-xl flex flex-col items-center justify-center text-sm font-medium transition-all ${
                                isSelected
                                  ? 'bg-noir text-satin-200 font-bold shadow-sm'
                                  : !cell.isSelectable || isDayFull
                                    ? 'bg-satin-50/50 text-ink-soft/40 line-through cursor-not-allowed'
                                    : 'bg-satin-50 hover:bg-satin-200/70 text-ink'
                              } ${cell.isToday && !isSelected ? 'ring-1 ring-satin-400' : ''}`}
                            >
                              <span>{cell.dayNumber}</span>
                              {cell.isSelectable && dayBookedCount > 0 && !isDayFull && (
                                <span
                                  className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                                    isSelected ? 'bg-satin-200' : 'bg-satin-400'
                                  }`}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="mt-4 pt-3 border-t border-satin-100 flex flex-wrap items-center gap-4 text-[11px] text-ink-soft">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-noir" />
                          Sélectionné
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-ink-soft/30" />
                          Fermé / Passé
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-satin-400" />
                          Créneaux partiellement pris
                        </span>
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div className="md:col-span-5 bg-white rounded-2xl p-5 border border-satin-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-satin-500">
                          <CalendarIcon className="w-4 h-4" />
                          <span>Créneaux disponibles</span>
                        </div>
                        <p className="mt-1.5 font-serif text-xl font-semibold text-ink capitalize">
                          {formatFrenchDateLong(selectedDate)}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          {TIME_SLOTS.map((slot) => {
                            const isOccupied = bookedSlotsForSelectedDate.has(slot);
                            const isPicked = selectedTime === slot;

                            return (
                              <button
                                key={slot}
                                type="button"
                                disabled={isOccupied}
                                onClick={() => setSelectedTime(slot)}
                                className={`py-3 px-3 rounded-xl text-sm font-semibold transition-all flex flex-col items-center justify-center ${
                                  isOccupied
                                    ? 'bg-satin-50 text-ink-soft/45 border border-dashed border-satin-200 cursor-not-allowed'
                                    : isPicked
                                      ? 'btn-satin'
                                      : 'bg-satin-50 text-ink hover:bg-satin-100 border border-satin-200'
                                }`}
                              >
                                <span>{slot}</span>
                                <span
                                  className={`text-[10px] font-medium mt-0.5 ${
                                    isOccupied
                                      ? 'text-ink-soft/65'
                                      : isPicked
                                        ? 'text-white/90'
                                        : 'text-ink-soft'
                                  }`}
                                >
                                  {isOccupied ? 'Réservé' : 'Disponible'}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-6 p-3.5 rounded-xl bg-satin-100/75 text-xs text-ink-muted leading-relaxed">
                        Durée estimée :{' '}
                        <strong className="text-ink">{formatDuration(totalDuration)}</strong>. Merci
                        de vous présenter à l’heure pour votre rendez-vous.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 3: CLIENT INFO & OPTIONS ================= */}
              {step === 3 && (
                <div className="animate-fade-in-up">
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    3. Vos coordonnées &amp; inspirations
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Indiquez vos coordonnées ainsi que l’état actuel de vos ongles.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="client-firstname" className="block text-xs font-semibold text-ink mb-1.5">
                        Prénom *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-satin-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="client-firstname"
                          type="text"
                          value={client.firstName}
                          onChange={(e) => {
                            setClient({ ...client, firstName: e.target.value });
                            setFormErrors((prev) => ({ ...prev, firstName: undefined }));
                          }}
                          placeholder="Ex. Camille"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-satin-200 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-satin-400 focus:ring-2 focus:ring-satin-200"
                        />
                      </div>
                      {formErrors.firstName && (
                        <p className="mt-1 text-xs text-satin-500">{formErrors.firstName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="client-lastname" className="block text-xs font-semibold text-ink mb-1.5">
                        Nom *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-satin-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="client-lastname"
                          type="text"
                          value={client.lastName}
                          onChange={(e) => {
                            setClient({ ...client, lastName: e.target.value });
                            setFormErrors((prev) => ({ ...prev, lastName: undefined }));
                          }}
                          placeholder="Ex. Laurent"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-satin-200 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-satin-400 focus:ring-2 focus:ring-satin-200"
                        />
                      </div>
                      {formErrors.lastName && (
                        <p className="mt-1 text-xs text-satin-500">{formErrors.lastName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="client-phone" className="block text-xs font-semibold text-ink mb-1.5">
                        Téléphone *
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-satin-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="client-phone"
                          type="tel"
                          value={client.phone}
                          onChange={(e) => {
                            setClient({ ...client, phone: e.target.value });
                            setFormErrors((prev) => ({ ...prev, phone: undefined }));
                          }}
                          placeholder="06 12 34 56 78"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-satin-200 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-satin-400 focus:ring-2 focus:ring-satin-200"
                        />
                      </div>
                      {formErrors.phone && (
                        <p className="mt-1 text-xs text-satin-500">{formErrors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="client-email" className="block text-xs font-semibold text-ink mb-1.5">
                        Email *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-satin-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="client-email"
                          type="email"
                          value={client.email}
                          onChange={(e) => {
                            setClient({ ...client, email: e.target.value });
                            setFormErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="camille@exemple.fr"
                          className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-satin-200 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-satin-400 focus:ring-2 focus:ring-satin-200"
                        />
                      </div>
                      {formErrors.email && (
                        <p className="mt-1 text-xs text-satin-500">{formErrors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Inspiration Note */}
                  <div className="mt-4">
                    <label htmlFor="client-notes" className="block text-xs font-semibold text-ink mb-1.5">
                      Une envie particulière ou une inspiration ? (optionnel)
                    </label>
                    <div className="relative">
                      <MessageSquareHeart className="w-4 h-4 text-satin-500 absolute left-3.5 top-3.5" />
                      <textarea
                        id="client-notes"
                        rows={3}
                        value={client.notes}
                        onChange={(e) => setClient({ ...client, notes: e.target.value })}
                        placeholder="Ex. Amande courte, rose laiteux, fleurs 3D, micro-French..."
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-white border border-satin-200 text-sm text-ink placeholder:text-ink-soft/60 focus:outline-none focus:border-satin-400 focus:ring-2 focus:ring-satin-200 resize-none"
                      />
                    </div>
                  </div>

                  {/* Nail Condition */}
                  <div className="mt-5 p-5 rounded-2xl bg-white border border-satin-200 space-y-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-satin-500">
                      État de vos ongles le jour du rendez-vous
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setNeedsRemoval(false)}
                        className={`p-3.5 rounded-xl text-left transition-all ${
                          !needsRemoval
                            ? 'bg-satin-100 border-2 border-satin-400'
                            : 'bg-satin-50 border border-satin-200 hover:bg-satin-100/50'
                        }`}
                      >
                        <p className="text-sm font-semibold text-ink">Mes ongles seront nus</p>
                        <p className="text-xs text-ink-muted mt-0.5">
                          Aucun vernis semi-permanent ni gel à retirer
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNeedsRemoval(true)}
                        className={`p-3.5 rounded-xl text-left transition-all ${
                          needsRemoval
                            ? 'bg-satin-100 border-2 border-satin-400'
                            : 'bg-satin-50 border border-satin-200 hover:bg-satin-100/50'
                        }`}
                      >
                        <p className="text-sm font-semibold text-ink">
                          Besoin d’une dépose avant la pose
                        </p>
                        <p className="text-xs text-ink-muted mt-0.5">
                          {hasDeposeService
                            ? 'Dépose déjà incluse dans vos prestations'
                            : `+${DEPOSE_SURCHARGE.price}€ · +${DEPOSE_SURCHARGE.duration} min prévues`}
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
                        className="mt-0.5 w-4 h-4 rounded accent-satin-500 cursor-pointer"
                      />
                      <span className="text-xs sm:text-sm text-ink-muted leading-snug">
                        Je confirme avoir précisé si mes ongles sont nus ou nécessitent une dépose
                        le jour du rendez-vous. *
                      </span>
                    </label>
                    {formErrors.nailStateConfirmed && (
                      <p className="text-xs text-satin-500 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        {formErrors.nailStateConfirmed}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* ================= STEP 4: SUMMARY ================= */}
              {step === 4 && (
                <div className="animate-fade-in-up">
                  <h3 className="font-serif text-2xl font-semibold text-ink">
                    4. Récapitulatif de votre rendez-vous
                  </h3>
                  <p className="text-xs sm:text-sm text-ink-muted mt-1">
                    Vérifiez les informations ci-dessous avant de valider.
                  </p>

                  <div className="mt-6 grid grid-cols-1 md:grid-cols-12 gap-5">
                    <div className="md:col-span-7 bg-white rounded-2xl p-6 border border-satin-200 space-y-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-satin-500">
                          Prestations choisies
                        </p>
                        <ul className="mt-3 space-y-2.5">
                          {selectedServices.map((s) => (
                            <li
                              key={s.id}
                              className="flex items-center justify-between text-sm text-ink pb-2.5 border-b border-satin-100 last:border-b-0 last:pb-0"
                            >
                              <div>
                                <p className="font-semibold">{s.name}</p>
                                <p className="text-xs text-ink-soft">
                                  {formatDuration(s.duration)}
                                </p>
                              </div>
                              <span className="font-serif text-lg font-bold">{s.price}€</span>
                            </li>
                          ))}
                          {applyRemovalSurcharge && (
                            <li className="flex items-center justify-between text-sm text-ink pt-2 border-t border-satin-100">
                              <div>
                                <p className="font-semibold">{DEPOSE_SURCHARGE.label}</p>
                                <p className="text-xs text-ink-soft">
                                  +{DEPOSE_SURCHARGE.duration} min
                                </p>
                              </div>
                              <span className="font-serif text-lg font-bold">
                                +{DEPOSE_SURCHARGE.price}€
                              </span>
                            </li>
                          )}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-satin-200 flex items-center justify-between">
                        <div>
                          <p className="text-xs text-ink-soft">Durée estimée</p>
                          <p className="font-semibold text-ink">{formatDuration(totalDuration)}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xs text-ink-soft">Tarif total estimé</p>
                          <p className="font-serif text-3xl font-bold text-satin-500">
                            {totalPrice}€
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-5 bg-white rounded-2xl p-6 border border-satin-200 space-y-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-satin-500">
                          Date &amp; Horaire
                        </p>
                        <p className="mt-1 font-serif text-xl font-semibold text-ink capitalize">
                          {formatFrenchDateLong(selectedDate)}
                        </p>
                        <p className="text-sm font-semibold text-satin-500 mt-0.5">
                          à {selectedTime}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-satin-100">
                        <p className="text-xs font-semibold uppercase tracking-wider text-satin-500">
                          Vos coordonnées
                        </p>
                        <p className="mt-1 text-sm font-semibold text-ink">
                          {client.firstName} {client.lastName}
                        </p>
                        <p className="text-xs text-ink-muted">{client.phone}</p>
                        <p className="text-xs text-ink-muted">{client.email}</p>
                        {client.notes && (
                          <p className="mt-2 text-xs italic text-ink-muted bg-satin-50 p-2.5 rounded-xl">
                            « {client.notes} »
                          </p>
                        )}
                      </div>

                      <div className="pt-3 border-t border-satin-100 flex items-start gap-2 text-xs text-ink-muted">
                        <MapPin className="w-4 h-4 text-satin-500 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-ink">{SALON_INFO.brandName}</p>
                          <p>{SALON_INFO.city}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= LIVE FOOTER SUMMARY & ACTIONS ================= */}
              <div className="mt-8 pt-6 border-t border-satin-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-start bg-white px-4 py-3 rounded-2xl border border-satin-200">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ink-soft font-semibold">
                      Total estimé
                    </p>
                    <p className="font-serif text-2xl font-bold text-ink leading-none mt-0.5">
                      {totalPrice}€
                    </p>
                  </div>
                  <div className="h-7 w-px bg-satin-200" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-ink-soft font-semibold">
                      Durée
                    </p>
                    <p className="text-sm font-semibold text-satin-500 leading-none mt-1">
                      {formatDuration(totalDuration)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((s) => Math.max(1, s - 1))}
                      className="px-5 py-3.5 rounded-full bg-white text-ink-muted hover:text-ink text-sm font-semibold border border-satin-200 transition-colors"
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
                      className="btn-satin flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-sm font-semibold px-7 py-3.5 rounded-full disabled:opacity-45 disabled:pointer-events-none"
                    >
                      <span>Continuer</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleConfirmBooking}
                      className="btn-satin flex-1 sm:flex-none inline-flex items-center justify-center gap-2 text-sm font-semibold px-8 py-3.5 rounded-full"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {editingBookingId
                          ? 'Enregistrer les modifications'
                          : 'Confirmer mon rendez-vous'}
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
