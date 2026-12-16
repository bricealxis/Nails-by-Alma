import React, { useState, useEffect, useCallback } from 'react';
import { Check, Calendar } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import BookingSection from './components/BookingSection';
import Footer from './components/Footer';
import ProSpaceModal from './components/ProSpaceModal';
import LegalModal from './components/LegalModal';
import { SERVICES } from './data/salonData';
import { loadBookings, saveBookings } from './utils/bookingStorage';

export default function App() {
  const [selectedServiceIds, setSelectedServiceIds] = useState([]);
  const [presetNotes, setPresetNotes] = useState('');
  const [bookings, setBookings] = useState(() => loadBookings());
  const [proModalOpen, setProModalOpen] = useState(false);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [bookingStepSignal, setBookingStepSignal] = useState(0);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const scrollToBooking = useCallback(() => {
    setBookingStepSignal((n) => n + 1);
    const el = document.getElementById('reservation');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleService = useCallback((serviceId) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  }, []);

  const handleChooseServiceFromCatalog = useCallback(
    (serviceId) => {
      const service = SERVICES.find((s) => s.id === serviceId);
      const alreadySelected = selectedServiceIds.includes(serviceId);
      if (alreadySelected) {
        setSelectedServiceIds((prev) => prev.filter((id) => id !== serviceId));
        setToastMessage(`${service?.name} retiré`);
      } else {
        setSelectedServiceIds((prev) => [...prev, serviceId]);
        setToastMessage(`${service?.name} ajouté`);
        scrollToBooking();
      }
    },
    [selectedServiceIds, scrollToBooking]
  );

  const handleBookWithStyle = useCallback(
    (serviceId, styleNote) => {
      if (serviceId) {
        setSelectedServiceIds((prev) =>
          prev.includes(serviceId) ? prev : [...prev, serviceId]
        );
      }
      if (styleNote) {
        setPresetNotes(styleNote);
      }
      setToastMessage('Style ajouté à votre réservation');
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSaveBooking = useCallback((bookingRecord, isEdit) => {
    setBookings((prev) => {
      if (isEdit) {
        return prev.map((b) => (b.id === bookingRecord.id ? bookingRecord : b));
      }
      return [bookingRecord, ...prev];
    });
  }, []);

  const handleUpdateBookingStatus = useCallback((bookingId, nextStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: nextStatus } : b))
    );
  }, []);

  const handleDeleteBooking = useCallback((bookingId) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));
  }, []);

  const activeBookingsCount = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen flex flex-col bg-cream text-espresso">
      <Header
        selectedCount={selectedServiceIds.length}
        onBookClick={scrollToBooking}
      />

      <main className="flex-1">
        <Hero onBookClick={scrollToBooking} />

        <ServicesSection
          selectedServiceIds={selectedServiceIds}
          onChooseService={handleChooseServiceFromCatalog}
          onGoToBooking={scrollToBooking}
        />

        <GallerySection onBookWithStyle={handleBookWithStyle} />

        <BookingSection
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onClearServices={() => setSelectedServiceIds([])}
          presetNotes={presetNotes}
          bookings={bookings}
          onSaveBooking={handleSaveBooking}
          bookingStepSignal={bookingStepSignal}
        />
      </main>

      <Footer
        activeBookingsCount={activeBookingsCount}
        onOpenProSpace={() => setProModalOpen(true)}
        onOpenLegal={() => setLegalModalOpen(true)}
      />

      {/* Discreet Mobile Fixed Bottom Action Bar */}
      <nav
        aria-label="Navigation rapide mobile"
        className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-cream/95 backdrop-blur-md border-t border-hairline px-3 py-2"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <a
              href="#prestations"
              className="inline-flex items-center justify-center min-h-[48px] px-3 rounded-[8px] text-xs font-medium text-espresso-muted active:bg-sand"
            >
              Tarifs
            </a>
            <a
              href="#galerie"
              className="inline-flex items-center justify-center min-h-[48px] px-3 rounded-[8px] text-xs font-medium text-espresso-muted active:bg-sand"
            >
              Galerie
            </a>
            <a
              href="#infos"
              className="inline-flex items-center justify-center min-h-[48px] px-3 rounded-[8px] text-xs font-medium text-espresso-muted active:bg-sand"
            >
              Infos
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToBooking}
            className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-[10px] bg-sage-dark active:bg-sage-deep text-white text-sm font-medium shrink-0"
          >
            <Calendar className="w-4 h-4" />
            <span>Réserver</span>
          </button>
        </div>
      </nav>

      <ProSpaceModal
        isOpen={proModalOpen}
        onClose={() => setProModalOpen(false)}
        bookings={bookings}
        onUpdateStatus={handleUpdateBookingStatus}
        onDeleteBooking={handleDeleteBooking}
      />

      <LegalModal
        isOpen={legalModalOpen}
        onClose={() => setLegalModalOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-5 right-4 left-4 sm:left-auto sm:max-w-sm z-40 bg-espresso text-cream border border-espresso px-4 py-3 rounded-[10px] flex items-center gap-2.5 text-xs sm:text-sm font-medium animate-fade-in-up"
        >
          <span className="w-6 h-6 rounded-[6px] bg-sage-dark text-white flex items-center justify-center shrink-0">
            <Check className="w-3.5 h-3.5" />
          </span>
          <span className="truncate">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
