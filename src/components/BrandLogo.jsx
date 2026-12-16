import React from 'react';

export default function BrandLogo({ size = 'md', className = '' }) {
  const sizes = {
    sm: {
      prefix: 'text-sm tracking-[0.04em]',
      name: 'text-sm tracking-[0.22em]',
    },
    md: {
      prefix: 'text-base tracking-[0.04em]',
      name: 'text-base tracking-[0.24em]',
    },
    lg: {
      prefix: 'text-lg tracking-[0.04em]',
      name: 'text-lg tracking-[0.26em]',
    },
  };

  const s = sizes[size] || sizes.md;

  return (
    <span className={`inline-flex items-baseline gap-1.5 select-none leading-none ${className}`}>
      <span className={`font-light text-espresso-muted ${s.prefix}`}>
        Nails by
      </span>
      <span className={`font-semibold uppercase text-espresso ${s.name}`}>
        ALMA
      </span>
    </span>
  );
}
