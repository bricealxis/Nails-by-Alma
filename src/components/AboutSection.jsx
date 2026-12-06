import React from 'react';
import { ShieldCheck, Gem, HeartHandshake } from 'lucide-react';

const COMMITMENTS = [
  {
    icon: ShieldCheck,
    title: 'Hygiène irréprochable',
    description:
      'Instruments désinfectés et stérilisés sous pochette scellée entre chaque cliente. Limes et bâtonnets à usage unique.',
  },
  {
    icon: Gem,
    title: 'Produits professionnels',
    description:
      'Gels et bases haut de gamme sans HEMA, respectueux de votre plaque naturelle pour une tenue miroir jusqu’à 4 semaines.',
  },
  {
    icon: HeartHandshake,
    title: 'Passion du détail & sur-mesure',
    description:
      'Diagnostic personnalisé, travail minutieux de manucure russe et finitions ultra-fines pensées spécialement pour vos mains.',
  },
];

export default function AboutSection() {
  return (
    <section id="a-propos" className="py-16 sm:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Salon Photo */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div
              className="absolute -inset-3 rounded-[28px] bg-satin-100 -rotate-2"
              aria-hidden="true"
            />
            <div className="relative rounded-[24px] overflow-hidden border-2 border-white shadow-rosy-lg aspect-[3/4]">
              <img
                src="/images/about-salon.jpg"
                alt="Le studio Nails by ALMA — espace manucure stérilisé, lumineux et élégant"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute -bottom-4 right-4 bg-noir text-white px-5 py-3.5 rounded-2xl shadow-xl border border-satin-200/20">
              <p className="font-script text-2xl text-satin-200 leading-none">Alma</p>
              <p className="text-[11px] text-white/75 mt-1">
                Prothésiste ongulaire &amp; Nail Artist
              </p>
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <span className="font-script text-3xl text-satin-500 leading-none block">
              L’Univers Nails by ALMA
            </span>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-semibold text-ink leading-tight">
              Une parenthèse douce, glamour &amp; exigeante
            </h2>

            <p className="mt-4 text-sm sm:text-base text-ink-muted leading-relaxed">
              Né d’une passion pour la précision et la beauté des mains,{' '}
              <strong className="font-semibold text-ink">Nails by ALMA</strong> vous accueille dans
              un écrin intimiste où chaque rendez-vous est un vrai moment pour soi — entre douceur,
              hygiène médicale et finitions haute couture.
            </p>

            <div className="mt-7 space-y-3.5">
              {COMMITMENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-4 p-4 sm:p-5 rounded-2xl bg-satin-50 border border-satin-200/75 hover:bg-white hover:shadow-rosy-sm transition-all"
                  >
                    <span className="w-11 h-11 rounded-full bg-gradient-to-b from-satin-100 to-satin-200 border border-satin-300/60 flex items-center justify-center text-ink shrink-0">
                      <Icon className="w-5 h-5 stroke-[1.7]" />
                    </span>
                    <div>
                      <h3 className="font-serif text-lg font-semibold text-ink">{item.title}</h3>
                      <p className="mt-1 text-xs sm:text-sm text-ink-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
