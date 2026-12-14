import React from 'react';
import styles from './ProjectSection.module.css';

interface ProjectControlsProps {
  currentIndex: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  onSelectIndex: (index: number) => void;
}

/**
 * Sub-komponen ProjectControls
 * Mengelola navigasi arah (panah kiri/kanan Chicoxxx) dan indikator pagination.
 */
export function ProjectControls({
  currentIndex,
  total,
  onPrev,
  onNext,
  onSelectIndex,
}: ProjectControlsProps) {
  return (
    <div className={styles.navContainer}>
      {/* Indikator Counter: 01 / 03 + Dots */}
      <div className={styles.paginationIndicator}>
        <span className={styles.paginationCurrent}>
          {String(currentIndex + 1).padStart(2, '0')}
        </span>
        <span className={styles.paginationSlash}>/</span>
        <span className={styles.paginationTotal}>
          {String(total).padStart(2, '0')}
        </span>
        <div className={styles.paginationDots}>
          {Array.from({ length: total }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => onSelectIndex(idx)}
              className={`${styles.paginationDot} ${
                idx === currentIndex ? styles.paginationDotActive : ''
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Tombol Navigasi Panah */}
      <div className={styles.arrowNav}>
        <button
          onClick={onPrev}
          className={`${styles.arrowBtn} ${styles.arrowPrev}`}
          aria-label="Previous Project"
          title="Previous Project"
        >
          <svg width="44" height="8" viewBox="0 0 44 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="0,6.5 6.5,1.5 6.5,6.5" fill="#2b2727" />
            <line x1="6.5" y1="6" x2="44" y2="6" stroke="#2b2727" strokeWidth="1.2" />
          </svg>
        </button>

        <button
          onClick={onNext}
          className={`${styles.arrowBtn} ${styles.arrowNext}`}
          aria-label="Next Project"
          title="Next Project"
        >
          <svg width="44" height="8" viewBox="0 0 44 8" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <line x1="0" y1="6" x2="37.5" y2="6" stroke="#2b2727" strokeWidth="1.2" />
            <polygon points="37.5,6.5 37.5,1.5 44,6.5" fill="#2b2727" />
          </svg>
        </button>
      </div>
    </div>
  );
}

