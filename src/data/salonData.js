export const SALON_INFO = {
  brandName: 'Nails by ALMA',
  tagline: 'Manucure soignée & minimaliste',
  city: '[Indique ta ville ou ton quartier ici]',
  addressDetail: 'Salon privé sur rendez-vous · Adresse confirmée par SMS',
  instagramHandle: '@nailsbyalma',
  instagramUrl: 'https://instagram.com/nailsbyalma',
  phone: '[Ton numéro]',
  email: 'contact@nailsbyalma.fr',
  // Days of week: 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  closedDays: [0, 1], // Fermé Dimanche et Lundi
  openingHours: [
    { day: 'Mar – Jeu', hours: '09h30 – 19h00' },
    { day: 'Vendredi', hours: '09h30 – 19h30' },
    { day: 'Samedi', hours: '09h30 – 18h00' },
    { day: 'Dim – Lun', hours: 'Fermé' },
  ],
};

export const TIME_SLOTS = ['09h30', '11h30', '14h00', '16h30', '18h00'];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'Tout' },
  { id: 'extensions', label: 'Gel & Extensions' },
  { id: 'naturel', label: 'Naturel' },
  { id: 'nailart', label: 'Nail Art' },
  { id: 'soin', label: 'Soins & Dépose' },
];

export const SERVICES = [
  {
    id: 'pose-complete-chablons',
    category: 'extensions',
    name: 'Pose complète Gel / Chablons',
    duration: 120,
    price: 68,
  },
  {
    id: 'remplissage-gel',
    category: 'extensions',
    name: 'Remplissage Gel (3–4 sem.)',
    duration: 90,
    price: 52,
  },
  {
    id: 'gainage-naturel',
    category: 'naturel',
    name: 'Gainage Ongle Naturel (BIAB)',
    duration: 75,
    price: 48,
  },
  {
    id: 'vernis-semi-permanent',
    category: 'naturel',
    name: 'Vernis Semi-Permanent Renforcé',
    duration: 60,
    price: 38,
  },
  {
    id: 'manucure-russe',
    category: 'soin',
    name: 'Manucure Russe & Soin',
    duration: 45,
    price: 32,
  },
  {
    id: 'french-babyboomer',
    category: 'nailart',
    name: 'Option French / Baby-Boomer / Chrome',
    duration: 20,
    price: 12,
  },
  {
    id: 'nail-art-strass',
    category: 'nailart',
    name: 'Nail Art Sur Mesure',
    duration: 30,
    price: 15,
  },
  {
    id: 'depose-soin',
    category: 'soin',
    name: 'Dépose Douce & Soin',
    duration: 30,
    price: 20,
  },
];

export const GALLERY_CATEGORIES = ['Tout', 'Nude', 'French', 'Nail Art'];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Baby-Boomer Lacté',
    category: 'Nude',
    image: '/images/gallery-nude-1.jpg',
    serviceId: 'gainage-naturel',
  },
  {
    id: 'gal-2',
    title: 'Micro-French Amande',
    category: 'French',
    image: '/images/gallery-french-1.jpg',
    serviceId: 'pose-complete-chablons',
  },
  {
    id: 'gal-3',
    title: 'Gainage Naturel Glossy',
    category: 'Nude',
    image: '/images/gallery-nude-2.jpg',
    serviceId: 'gainage-naturel',
  },
  {
    id: 'gal-4',
    title: 'French Perle Glacée',
    category: 'French',
    image: '/images/gallery-french-2.jpg',
    serviceId: 'french-babyboomer',
  },
  {
    id: 'gal-5',
    title: 'Fleurs Fines Minimalistes',
    category: 'Nail Art',
    image: '/images/gallery-nailart-1.jpg',
    serviceId: 'nail-art-strass',
  },
  {
    id: 'gal-6',
    title: 'Aura & Détails Chrome',
    category: 'Nail Art',
    image: '/images/gallery-nailart-2.jpg',
    serviceId: 'nail-art-strass',
  },
];

export const DEPOSE_SURCHARGE = {
  price: 10,
  duration: 20,
  label: 'Supplément dépose',
};
