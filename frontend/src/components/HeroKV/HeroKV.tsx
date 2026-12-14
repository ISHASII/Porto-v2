'use client';

import React from 'react';
import { useArtist } from '../../context/ArtistContext';
import { UkiyoWave } from '../icons/UkiyoWave';
import { HeroArtwork } from './HeroArtwork';
import { HeroSidebarMenu } from './HeroSidebarMenu';
import { HeroTopicBanner } from './HeroTopicBanner';
import styles from './HeroKV.module.css';

/**
 * Komponen Utama HeroKV (Clean Container)
 * Mengorkestrasi ombak Ukiyo-e, logo brand, artwork karakter, menu samping, dan topic banner slider.
 */
export default function HeroKV() {
  const { isLoaded } = useArtist();

  const scrollToFirstSection = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="hero" className={`${styles.kv} ${isLoaded ? styles.isLoaded : ''}`}>
      <div className={styles.inner}>
        {/* Ornamen Ombak Ukiyo-e Tradisional */}
        <div className={styles.deco}>
          <div className={styles.decoItem}>
            <UkiyoWave
              className={styles.waveSvg}
              waveMainClass={styles.waveMain}
              waveClawClass={styles.waveClaw}
              waveDropRingClass={styles.waveDropRing}
              waveDropClass={styles.waveDrop}
            />
          </div>
        </div>

        {/* Logo Brand di Kiri Atas */}
        <div className={styles.logo}>
          <h1>
            <img src="/assets/img/logo_ilham_saputra.png" alt="Ilham Saputra" />
          </h1>
        </div>

        {/* Visual Karakter Utama & Switcher Persona */}
        <HeroArtwork />

        {/* Menu Samping Vertikal di Kiri Bawah */}
        <HeroSidebarMenu />

        {/* Slider Kartu Banner di Kanan Bawah */}
        <HeroTopicBanner />

        {/* Prompt Scroll di Tengah Bawah */}
        <div className={styles.scroll} onClick={scrollToFirstSection} role="button" aria-label="Scroll to Content">
          <span className={styles.scrollText}>SCROLL</span>
          <svg
            className={styles.scrollArrow}
            width="14"
            height="26"
            viewBox="0 0 14 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <line x1="7" y1="0" x2="7" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M 2.5,16 L 7,20.5 L 11.5,16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
