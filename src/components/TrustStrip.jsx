import React from 'react';
import { Sparkles, Gem, Heart, Wand2 } from 'lucide-react';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Qualité Premium',
    subtitle: 'Produits pro sans HEMA',
  },
  {
    icon: Gem,
    title: 'Savoir-Faire Expert',
    subtitle: 'Manucure russe de précision',
  },
  {
    icon: Heart,
    title: 'Hygiène Irréprochable',
    subtitle: 'Matériel 100 % stérilisé',
  },
  {
    icon: Wand2,
    title: 'Designs Sur Mesure',
    subtitle: 'Votre style, vos envies',
  },
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Nos engagements qualité"
      className="bg-satin-50 border-b border-satin-200/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-4 lg:gap-0 lg:divide-x lg:divide-satin-200/80">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex flex-col items-center text-center px-3 sm:px-6"
              >
                <span className="w-12 h-12 rounded-full bg-gradient-to-b from-satin-100 to-satin-200 border border-satin-300/60 flex items-center justify-center text-ink shadow-rosy-sm mb-3">
                  <Icon className="w-5 h-5 stroke-[1.7]" />
                </span>
                <h2 className="text-sm font-semibold text-ink">{item.title}</h2>
                <p className="text-xs text-ink-soft mt-0.5">{item.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
