import React from 'react';

interface SakuraBloomProps {
  id?: string | number;
  className?: string;
}

/**
 * Ikon Bunga Sakura Biru 5 Kelopak (5-Petal Japanese Cherry Blossom)
 * Digunakan pada menu navigasi samping HeroKV dengan animasi mekar saat di-hover.
 */
export function SakuraBloom({ id = 0, className }: SakuraBloomProps) {
  const gradId = `sakura_grad_${id}`;

  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      {/* 5 Kelopak Bunga Sakura */}
      <path
        fill={`url(#${gradId})`}
        d="M 12,12 C 10.5,10 7.5,7 9,3.5 C 9.8,1.8 11.2,2.5 12,4 C 12.8,2.5 14.2,1.8 15,3.5 C 16.5,7 13.5,10 12,12 Z M 12,12 C 13.44,9.96 15.36,6.18 19.16,6.52 C 21.02,6.76 20.79,8.3 19.61,9.53 C 21.28,9.83 22.38,10.94 21.01,12.23 C 18.15,14.73 14.37,12.81 12,12 Z M 12,12 C 14.39,12.74 18.58,13.4 19.42,17.11 C 19.78,18.96 18.23,19.22 16.7,18.47 C 16.94,20.16 16.22,21.55 14.57,20.64 C 11.3,18.69 11.96,14.5 12,12 Z M 12,12 C 12.04,14.5 12.7,18.69 9.43,20.64 C 7.78,21.55 7.06,20.16 7.3,18.47 C 5.77,19.22 4.22,18.96 4.58,17.11 C 5.42,13.4 9.61,12.74 12,12 Z M 12,12 C 9.63,12.81 5.85,14.73 2.99,12.23 C 1.62,10.94 2.72,9.83 4.39,9.53 C 3.21,8.3 2.98,6.76 4.84,6.52 C 8.64,6.18 10.56,9.96 12,12 Z"
      />
      {/* Putik Tengah Sakura */}
      <circle cx="12" cy="12" r="2" fill="#ffffff" />
      <circle cx="12" cy="12" r="1.1" fill="#0284c7" />
    </svg>
  );
}

