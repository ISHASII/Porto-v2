'use client';

import React from 'react';
import { useArtist } from '../../context/ArtistContext';
import { BackgroundWaveTopRight } from './BackgroundWaveTopRight';
import { BackgroundFuji } from './BackgroundFuji';
import { BackgroundBottomWaves } from './BackgroundBottomWaves';
import { BackgroundWaveBottomLeft } from './BackgroundWaveBottomLeft';
import styles from './BackgroundDeco.module.css';

/**
 * Komponen Utama BackgroundDeco (Clean Container)
 * Mengorkestrasi 4 elemen latar belakang visual Jepang:
 * 1. Ombak Ukiyo-e Kanan Atas
 * 2. Siluet Gunung Fuji & Matahari Terbit
 * 3. Ombak Ryūsui Full-Width di Bagian Bawah
 * 4. Gelombang Ombak Kiri Bawah
 */
export default function BackgroundDeco() {
  const { isScrolled } = useArtist();

  return (
    <div className={`${styles.bg} ${isScrolled ? styles.isActive : ''}`}>
      {/* 1. Ombak Kanan Atas */}
      <BackgroundWaveTopRight />

      {/* 2. Siluet Gunung Fuji */}
      <BackgroundFuji />

      {/* 3. Ombak Dasar Full-Width */}
      <BackgroundBottomWaves />

      {/* 4. Ombak Kiri Bawah */}
      <BackgroundWaveBottomLeft />
    </div>
  );
}
