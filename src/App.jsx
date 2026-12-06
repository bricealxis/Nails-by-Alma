import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import ServicesSection from './components/ServicesSection';
import GallerySection from './components/GallerySection';
import AboutSection from './components/AboutSection';
import TestimonialsSection from './components/TestimonialsSection';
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
    const timer = setTimeout(() => setToastMessage(''), 3200);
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
        setToastMessage(`« ${service?.name} » retiré de votre sélection`);
      } else {
        setSelectedServiceIds((prev) => [...prev, serviceId]);
        setToastMessage(`« ${service?.name} » pré-sélectionné dans la réservation`);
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
      setToastMessage('Inspiration ajoutée à votre réservation');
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
    <div className="min-h-screen flex flex-col bg-white text-ink">
      <Header
        selectedCount={selectedServiceIds.length}
        onBookClick={scrollToBooking}
      />

      <main className="flex-1">
        <Hero onBookClick={scrollToBooking} />

        <TrustStrip />

        <ServicesSection
          selectedServiceIds={selectedServiceIds}
          onChooseService={handleChooseServiceFromCatalog}
          onGoToBooking={scrollToBooking}
        />

        <GallerySection onBookWithStyle={handleBookWithStyle} />

        <AboutSection />

        <TestimonialsSection onBookClick={scrollToBooking} />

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
          className="fixed bottom-5 right-5 z-40 max-w-xs sm:max-w-sm bg-noir text-white border border-satin-200/30 px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 text-xs sm:text-sm font-medium animate-fade-in-up"
        >
          <span className="w-7 h-7 rounded-full bg-satin-200/20 text-satin-200 flex items-center justify-center shrink-0">
            <Sparkles className="w-4 h-4" />
          </span>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
