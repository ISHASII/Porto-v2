import React from 'react';

interface HankoSealProps {
  className?: string;
  borderClass?: string;
  textClass?: string;
  text?: string;
  title?: string;
}

/**
 * Stempel Segel Tradisional Jepang (Hanko Stamp Seal)
 */
export function HankoSeal({
  className,
  borderClass,
  textClass,
  text = '受付',
  title = 'Status: Terbuka untuk Kolaborasi',
}: HankoSealProps) {
  return (
    <div className={className} title={title}>
      <div className={borderClass}>
        <span className={textClass}>{text}</span>
      </div>
    </div>
  );
}

/**
 * Pola Ombak Seigaiha SVG Tradisional Jepang
 */
export function SeigaihaWave({ className }: { className?: string }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
        <path d="M0,80 A40,40 0 0,1 80,80 A30,30 0 0,0 20,80 A20,20 0 0,1 60,80 A10,10 0 0,0 40,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M80,80 A40,40 0 0,1 160,80 A30,30 0 0,0 100,80 A20,20 0 0,1 140,80 A10,10 0 0,0 120,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M40,40 A40,40 0 0,1 120,40 A30,30 0 0,0 60,40 A20,20 0 0,1 100,40 A10,10 0 0,0 80,40" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

