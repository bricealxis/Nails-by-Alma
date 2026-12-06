export const SALON_INFO = {
  brandName: 'Nails by ALMA',
  tagline: 'Prothésie Ongulaire & Manucure Russe',
  city: '[Indique ta ville ou ton quartier ici]',
  addressDetail: 'Salon privé sur rendez-vous uniquement — adresse exacte confirmée par SMS',
  instagramHandle: '@nailsbyalma',
  instagramUrl: 'https://instagram.com/nailsbyalma',
  phone: '[Ton numéro]',
  email: 'contact@nailsbyalma.fr',
  // Days of week: 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  closedDays: [0, 1], // Fermé Dimanche et Lundi
  openingHours: [
    { day: 'Lundi', hours: 'Fermé' },
    { day: 'Mardi', hours: '09h30 – 19h00' },
    { day: 'Mercredi', hours: '09h30 – 19h00' },
    { day: 'Jeudi', hours: '09h30 – 19h00' },
    { day: 'Vendredi', hours: '09h30 – 19h30' },
    { day: 'Samedi', hours: '09h30 – 18h00' },
    { day: 'Dimanche', hours: 'Fermé' },
  ],
};

export const TIME_SLOTS = ['09h30', '11h30', '14h00', '16h30', '18h00'];

export const SERVICE_CATEGORIES = [
  { id: 'all', label: 'Toutes les prestations' },
  { id: 'extensions', label: 'Extensions & Gel' },
  { id: 'naturel', label: 'Ongles Naturels' },
  { id: 'nailart', label: 'Nail Art & Strass' },
  { id: 'soin', label: 'Manucure & Dépose' },
];

export const SERVICES = [
  {
    id: 'pose-complete-chablons',
    category: 'extensions',
    name: 'Pose complète Gel / Chablons',
    shortTag: 'Best-seller',
    description:
      'Extension sur mesure au chablon (forme amande, carré ou ballerine), préparation russe des cuticules et couleur unie ou baby-boomer léger.',
    duration: 120,
    price: 68,
    popular: true,
  },
  {
    id: 'remplissage-gel',
    category: 'extensions',
    name: 'Remplissage Gel (3 à 4 semaines)',
    shortTag: 'Entretien',
    description:
      'Remise en forme complète, correction de l’architecture, soin minutieux des cuticules et nouvelle couleur haute brillance.',
    duration: 90,
    price: 52,
    popular: false,
  },
  {
    id: 'gainage-naturel',
    category: 'naturel',
    name: 'Gainage Ongle Naturel (BIAB / Rubber)',
    shortTag: 'Coup de cœur',
    description:
      'Renforcement fin et ultra-résistant sur votre longueur naturelle pour des ongles forts, galbés et brillants jusqu’à 4 semaines.',
    duration: 75,
    price: 48,
    popular: true,
  },
  {
    id: 'vernis-semi-permanent',
    category: 'naturel',
    name: 'Vernis Semi-Permanent Renforcé',
    shortTag: 'Classique chic',
    description:
      'Préparation des cuticules, base gainante protectrice et pose de couleur glossy à tenue longue durée (3 semaines).',
    duration: 60,
    price: 38,
    popular: false,
  },
  {
    id: 'manucure-russe',
    category: 'soin',
    name: 'Manucure Russe & Soin Éclat',
    shortTag: 'Précision',
    description:
      'Travail ultra-précis des cuticules à la ponceuse douce, polissage naturel miroir, huile précieuse de camélia et massage des mains.',
    duration: 45,
    price: 32,
    popular: false,
  },
  {
    id: 'french-babyboomer',
    category: 'nailart',
    name: 'Option French / Baby-Boomer / Chrome',
    shortTag: 'Signature',
    description:
      'Micro-French dessinée à main levée, dégradé baby-boomer fondant ou effet perle glacée (glazed donut) sur les 10 doigts.',
    duration: 20,
    price: 12,
    popular: true,
  },
  {
    id: 'nail-art-strass',
    category: 'nailart',
    name: 'Nail Art Sur Mesure & Strass',
    shortTag: 'Créatif',
    description:
      'Motifs délicats peints à la main, effet aura, feuilles d’or rose, reliefs 3D ou pose de cristaux scintillants (tarif selon complexité).',
    duration: 30,
    price: 15,
    popular: false,
  },
  {
    id: 'depose-soin',
    category: 'soin',
    name: 'Dépose Douce & Soin Fortifiant',
    shortTag: 'Soin',
    description:
      'Retrait tout en douceur de votre ancienne pose gel ou semi-permanent, limage soigné, sérum kératine et huile cuticules.',
    duration: 30,
    price: 20,
    popular: false,
  },
];

export const GALLERY_CATEGORIES = [
  'Tout',
  'French',
  'Nail Art',
  'Nude & Chic',
  'Couleurs Pop',
];

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Micro-French Amande Lactée',
    category: 'French',
    image: '/images/gallery-french-1.jpg',
    serviceId: 'pose-complete-chablons',
    likes: 184,
    description: 'Extension gel sur chablon avec base rose lacté translucide et trait micro-French blanc pur.',
  },
  {
    id: 'gal-2',
    title: 'Aura Rose & Étoiles Chrome',
    category: 'Nail Art',
    image: '/images/gallery-nailart-2.jpg',
    serviceId: 'nail-art-strass',
    likes: 241,
    description: 'Effet blush aura vaporeux rehaussé d’étoiles chrome rose gold et gouttes gel 3D.',
  },
  {
    id: 'gal-3',
    title: 'Baby-Boomer Velours',
    category: 'Nude & Chic',
    image: '/images/gallery-nude-1.jpg',
    serviceId: 'gainage-naturel',
    likes: 219,
    description: 'Manucure russe impeccable et dégradé baby-boomer ultra-fondu pour un rendu naturel et sophistiqué.',
  },
  {
    id: 'gal-4',
    title: 'Framboise Glossy Signature',
    category: 'Couleurs Pop',
    image: '/images/gallery-pop-1.jpg',
    serviceId: 'vernis-semi-permanent',
    likes: 168,
    description: 'Rose framboise intense finition miroir sur forme amande effilée — le twist glamour parfait.',
  },
  {
    id: 'gal-5',
    title: 'French Perle Glacée & Rose Gold',
    category: 'French',
    image: '/images/gallery-french-2.jpg',
    serviceId: 'french-babyboomer',
    likes: 205,
    description: 'Base nacrée glazed pearl et liseré chrome rose doré sur forme ballerine douce.',
  },
  {
    id: 'gal-6',
    title: 'Fleurs Délicates & Feuilles d’Or',
    category: 'Nail Art',
    image: '/images/gallery-nailart-1.jpg',
    serviceId: 'nail-art-strass',
    likes: 263,
    description: 'Pâquerettes peintes à la main, éclats dorés et micro-strass sur voile rose poudré.',
  },
  {
    id: 'gal-7',
    title: 'Rosewater Jelly Naturel',
    category: 'Nude & Chic',
    image: '/images/gallery-nude-2.jpg',
    serviceId: 'gainage-naturel',
    likes: 192,
    description: 'Gainage BIAB transparent teinté eau de rose sur ongles courts carrés-arrondis.',
  },
  {
    id: 'gal-8',
    title: 'Swirls Pêche & Bubblegum',
    category: 'Couleurs Pop',
    image: '/images/gallery-pop-2.jpg',
    serviceId: 'pose-complete-chablons',
    likes: 176,
    description: 'Courbes abstraites corail pêche et rose bonbon sur fond laiteux lumineux.',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rev-1',
    name: 'Camille L.',
    service: 'Pose complète Gel & Micro-French',
    rating: 5,
    date: 'Il y a 1 semaine',
    comment:
      'Un moment hors du temps ! Le salon est magnifique, d’une propreté irréprochable, et ma pose tient déjà depuis 4 semaines sans le moindre décollement. Alma est d’une douceur incroyable.',
  },
  {
    id: 'rev-2',
    name: 'Inès M.',
    service: 'Gainage Naturel & Nail Art',
    rating: 5,
    date: 'Il y a 2 semaines',
    comment:
      'Je ne jurais que par le vernis classique avant de découvrir le gainage chez Nails by ALMA. Mes ongles n’ont jamais été aussi beaux, fins et solides. Le souci du détail sur les cuticules fait toute la différence !',
  },
  {
    id: 'rev-3',
    name: 'Chloé D.',
    service: 'Manucure Russe & Baby-Boomer',
    rating: 5,
    date: 'Il y a 3 semaines',
    comment:
      'Exactement le rendu fin et chic que je cherchais pour mon mariage ! Alma a pris le temps de me conseiller sur la forme et la teinte parfaite. Je recommande les yeux fermés.',
  },
  {
    id: 'rev-4',
    name: 'Sarah B.',
    service: 'Vernis Semi-Permanent & Strass',
    rating: 5,
    date: 'Il y a 1 mois',
    comment:
      'Accueil chaleureux, matériel stérilisé ouvert devant moi et un choix de roses et de nudes juste dingue. J’ai déjà réservé mon remplissage du mois prochain !',
  },
];

export const DEPOSE_SURCHARGE = {
  price: 10,
  duration: 20,
  label: 'Supplément dépose avant nouvelle pose',
};
