import { SALON_INFO } from '../data/salonData.js';

const MONTHS_FR = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
];

const WEEKDAYS_SHORT_FR = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];

const WEEKDAYS_LONG_FR = [
  'Dimanche',
  'Lundi',
  'Mardi',
  'Mercredi',
  'Jeudi',
  'Vendredi',
  'Samedi',
];

export function getMonthLabel(year, monthIndex) {
  return `${MONTHS_FR[monthIndex]} ${year}`;
}

export function getWeekdaysShort() {
  return WEEKDAYS_SHORT_FR;
}

export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseISODate(isoStr) {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function formatFrenchDateLong(isoStr) {
  if (!isoStr) return '';
  const date = parseISODate(isoStr);
  const weekday = WEEKDAYS_LONG_FR[date.getDay()];
  const day = date.getDate();
  const month = MONTHS_FR[date.getMonth()].toLowerCase();
  const year = date.getFullYear();
  return `${weekday} ${day} ${month} ${year}`;
}

export function formatDuration(minutes) {
  if (!minutes) return '0 min';
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h${String(m).padStart(2, '0')}`;
}

export function isClosedDay(date) {
  return SALON_INFO.closedDays.includes(date.getDay());
}

export function isPastDate(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const candidate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return candidate < today;
}

export function isDateSelectable(date) {
  return !isPastDate(date) && !isClosedDay(date);
}

export function getNextOpenDateISO(offsetOpenDays = 1) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  let found = 0;
  for (let i = 0; i < 45; i++) {
    d.setDate(d.getDate() + 1);
    if (!isClosedDay(d)) {
      found += 1;
      if (found >= offsetOpenDays) {
        return toISODate(d);
      }
    }
  }
  return toISODate(d);
}

/**
 * Returns an array of cells for a Monday-first calendar grid.
 * Each cell is either null (leading/trailing padding) or { date, iso, dayNumber, isClosed, isPast, isToday, isSelectable }.
 */
export function buildMonthGrid(year, monthIndex) {
  const firstDay = new Date(year, monthIndex, 1);
  const lastDay = new Date(year, monthIndex + 1, 0);
  // Convert JS getDay() (0=Sun..6=Sat) to Monday-first index (0=Mon..6=Sun)
  const startOffset = (firstDay.getDay() + 6) % 7;
  const totalDays = lastDay.getDate();
  const todayISO = toISODate(new Date());

  const cells = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    const date = new Date(year, monthIndex, day);
    const iso = toISODate(date);
    const closed = isClosedDay(date);
    const past = isPastDate(date);
    cells.push({
      date,
      iso,
      dayNumber: day,
      isClosed: closed,
      isPast: past,
      isToday: iso === todayISO,
      isSelectable: !closed && !past,
    });
  }

  // Pad trailing cells to complete the last week cleanly
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return cells;
}
