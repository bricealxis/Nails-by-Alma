import React from 'react';

export function PinkBowIcon({ className = 'w-6 h-4' }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="satinBowGrad" x1="0" y1="0" x2="64" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFE1EE" />
          <stop offset="50%" stopColor="#F49AC0" />
          <stop offset="100%" stopColor="#DF6C9D" />
        </linearGradient>
      </defs>
      {/* Left & Right ribbon tails */}
      <path
        d="M29 21L17 38L23.5 34.5L26.5 40L32 23"
        fill="url(#satinBowGrad)"
        opacity="0.92"
      />
      <path
        d="M35 21L47 38L40.5 34.5L37.5 40L32 23"
        fill="url(#satinBowGrad)"
        opacity="0.92"
      />
      {/* Left loop */}
      <path
        d="M31 19C23 8 8 4 5 14C2.5 22 15 27 30 21Z"
        fill="url(#satinBowGrad)"
        stroke="#FFF0F6"
        strokeWidth="1"
      />
      {/* Right loop */}
      <path
        d="M33 19C41 8 56 4 59 14C61.5 22 49 27 34 21Z"
        fill="url(#satinBowGrad)"
        stroke="#FFF0F6"
        strokeWidth="1"
      />
      {/* Center knot */}
      <rect x="27.5" y="15.5" width="9" height="8" rx="4" fill="#FAD2E3" stroke="#E26D9C" strokeWidth="1" />
    </svg>
  );
}

export default function BrandLogo({ size = 'md', light = true, className = '' }) {
  const sizes = {
    sm: {
      bow: 'w-5 h-3.5 -mb-1',
      script: 'text-xl',
      serif: 'text-base tracking-[0.22em]',
      sub: 'text-[7px] tracking-[0.28em]',
    },
    md: {
      bow: 'w-7 h-4 -mb-1.5',
      script: 'text-2xl sm:text-[26px]',
      serif: 'text-lg sm:text-xl tracking-[0.24em]',
      sub: 'text-[8px] tracking-[0.3em]',
    },
    lg: {
      bow: 'w-9 h-5 -mb-1.5',
      script: 'text-3xl sm:text-4xl',
      serif: 'text-2xl sm:text-3xl tracking-[0.26em]',
      sub: 'text-[9px] tracking-[0.32em]',
    },
  };

  const s = sizes[size] || sizes.md;

  return (
    <div className={`inline-flex flex-col items-center select-none group ${className}`}>
      {/* Cute Pink Satin Bow */}
      <PinkBowIcon
        className={`${s.bow} transition-transform duration-300 group-hover:scale-110`}
      />

      {/* Calligraphic "Nails by" + Chic Uppercase Serif "ALMA" */}
      <div className="flex items-baseline gap-1.5 leading-none">
        <span
          className={`font-script ${s.script} ${
            light ? 'text-satin-200' : 'text-satin-500'
          }`}
        >
          Nails by
        </span>
        <span
          className={`font-serif font-semibold uppercase ${s.serif} ${
            light ? 'text-white' : 'text-ink'
          }`}
        >
          ALMA
        </span>
      </div>

      {/* Tiny spaced subtitle like reference */}
      <span
        className={`mt-1 uppercase font-medium ${s.sub} ${
          light ? 'text-white/60' : 'text-ink-soft'
        }`}
      >
        ONGLES &bull; MANUCURE &bull; BEAUTÉ
      </span>
    </div>
  );
}
