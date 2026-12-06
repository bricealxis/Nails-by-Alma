import { SALON_INFO, SERVICES } from '../data/salonData.js';
import { getNextOpenDateISO } from './dateUtils.js';

const STORAGE_KEY = 'nails_by_alma_bookings_v1';

function createInitialSeedBookings() {
  const date1 = getNextOpenDateISO(1);
  const date2 = getNextOpenDateISO(2);
  const gelService = SERVICES.find((s) => s.id === 'pose-complete-chablons');
  const frenchService = SERVICES.find((s) => s.id === 'french-babyboomer');
  const gainageService = SERVICES.find((s) => s.id === 'gainage-naturel');

  return [
    {
      id: 'ALMA-2041',
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      status: 'confirmed',
      date: date1,
      time: '11h30',
      services: [
        { id: gelService.id, name: gelService.name, price: gelService.price, duration: gelService.duration },
        { id: frenchService.id, name: frenchService.name, price: frenchService.price, duration: frenchService.duration },
      ],
      needsRemoval: false,
      totalPrice: gelService.price + frenchService.price,
      totalDuration: gelService.duration + frenchService.duration,
      client: {
        firstName: 'Léa',
        lastName: 'Martin',
        phone: '06 42 18 90 12',
        email: 'lea.martin@exemple.fr',
        notes: 'Micro-French très fine sur base rose laiteux, forme amande courte.',
      },
    },
    {
      id: 'ALMA-2042',
      createdAt: new Date(Date.now() - 86400000).toISOString(),
      status: 'confirmed',
      date: date2,
      time: '14h00',
      services: [
        { id: gainageService.id, name: gainageService.name, price: gainageService.price, duration: gainageService.duration },
      ],
      needsRemoval: true,
      totalPrice: gainageService.price + 10,
      totalDuration: gainageService.duration + 20,
      client: {
        firstName: 'Manon',
        lastName: 'Rousseau',
        phone: '07 81 55 34 09',
        email: 'manon.rousseau@exemple.fr',
        notes: 'Teinte rose poudré ou nude pêche doux.',
      },
    },
  ];
}

export function loadBookings() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seeded = createInitialSeedBookings();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveBookings(bookings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function generateBookingCode() {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `ALMA-${num}`;
}

/**
 * Returns a Set of occupied time strings ("09h30", etc.) for a given ISO date,
 * ignoring cancelled bookings and optionally ignoring a specific bookingId (when editing).
 */
export function getBookedSlotsForDate(bookings, dateISO, excludeBookingId = null) {
  const occupied = new Set();
  for (const b of bookings) {
    if (b.status === 'cancelled') continue;
    if (excludeBookingId && b.id === excludeBookingId) continue;
    if (b.date === dateISO) {
      occupied.add(b.time);
    }
  }
  return occupied;
}

/**
 * Parse time string like "14h00" into { hours: 14, minutes: 0 }
 */
function parseTimeSlot(timeStr) {
  const [h, m] = timeStr.split('h').map(Number);
  return { hours: h || 9, minutes: m || 0 };
}

function formatICSDate(dateObj) {
  const y = dateObj.getFullYear();
  const mo = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  const h = String(dateObj.getHours()).padStart(2, '0');
  const mi = String(dateObj.getMinutes()).padStart(2, '0');
  return `${y}${mo}${d}T${h}${mi}00`;
}

export function downloadBookingICS(booking) {
  const [y, m, d] = booking.date.split('-').map(Number);
  const { hours, minutes } = parseTimeSlot(booking.time);
  const start = new Date(y, m - 1, d, hours, minutes);
  const end = new Date(start.getTime() + (booking.totalDuration || 60) * 60000);

  const servicesList = booking.services.map((s) => s.name).join(', ');
  const description = [
    `Référence : ${booking.id}`,
    `Prestation(s) : ${servicesList}`,
    booking.needsRemoval ? 'Dépose prévue avant la pose' : 'Ongles nus',
    `Tarif estimé : ${booking.totalPrice} €`,
    booking.client.notes ? `Inspiration : ${booking.client.notes}` : '',
    `Contact salon : ${SALON_INFO.phone} · ${SALON_INFO.instagramHandle}`,
  ]
    .filter(Boolean)
    .join('\\n');

  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Nails by ALMA//Reservation//FR',
    'BEGIN:VEVENT',
    `UID:${booking.id}@nailsbyalma.fr`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:RDV ${SALON_INFO.brandName} — ${servicesList}`,
    `LOCATION:${SALON_INFO.brandName}, ${SALON_INFO.city}`,
    `DESCRIPTION:${description}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `rdv-nails-by-alma-${booking.date}.ics`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function getGoogleCalendarUrl(booking) {
  const [y, m, d] = booking.date.split('-').map(Number);
  const { hours, minutes } = parseTimeSlot(booking.time);
  const start = new Date(y, m - 1, d, hours, minutes);
  const end = new Date(start.getTime() + (booking.totalDuration || 60) * 60000);
  const servicesList = booking.services.map((s) => s.name).join(', ');

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `RDV ${SALON_INFO.brandName} — ${servicesList}`,
    dates: `${formatICSDate(start)}/${formatICSDate(end)}`,
    details: `Référence ${booking.id}\nPrestations : ${servicesList}\nTarif estimé : ${booking.totalPrice} €\nInstagram : ${SALON_INFO.instagramHandle}`,
    location: `${SALON_INFO.brandName}, ${SALON_INFO.city}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
