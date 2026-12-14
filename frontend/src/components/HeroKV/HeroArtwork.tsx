'use client';

import React, { useEffect, useState } from 'react';
import { useArtist } from '../../context/ArtistContext';
import { API_BASE_URL } from '../../config/api';
import styles from './HeroKV.module.css';

/**
 * Sub-komponen HeroArtwork
 * Menangani transisi visual karakter utama 1:1 dan tombol pengalih persona (cwhw vs chico).
 * Terhubung langsung secara dinamis ke backend Golang (/api/portfolio) untuk menampilkan
 * 4 gambar Hero terbaru yang diatur melalui Admin CMS Panel.
 */
export function HeroArtwork() {
  const { artist, setArtist } = useArtist();
  const isChico = artist === 'chico';

  const [images, setImages] = useState({
    devCard: '/assets/img/kv/img_kv_cwhw_1.jpg',
    chicoCard: '/assets/img/kv/img_kv_chico_1.jpg',
    devBtn: '/assets/img/kv/btn_kv_cwhw_1.jpg',
    chicoBtn: '/assets/img/kv/btn_kv_chico_1.jpg',
  });

  useEffect(() => {
    const fetchHeroImages = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && resJson.data?.profile) {
            const p = resJson.data.profile;
            setImages({
              devCard: p.hero_dev_card || '/assets/img/kv/img_kv_cwhw_1.jpg',
              chicoCard: p.hero_chico_card || '/assets/img/kv/img_kv_chico_1.jpg',
              devBtn: p.hero_dev_btn || '/assets/img/kv/btn_kv_cwhw_1.jpg',
              chicoBtn: p.hero_chico_btn || '/assets/img/kv/btn_kv_chico_1.jpg',
            });
          }
        }
      } catch {
        // Fallback ke default jika backend belum aktif
      }
    };

    fetchHeroImages();
  }, []);

  return (
    <div className={styles.imageContainer}>
      {/* Slides Karakter Utama 1:1 (Card Developer vs Designer) */}
      <div className={styles.slidesWrapper}>
        <div className={`${styles.slide} ${!isChico ? styles.isActive : ''}`}>
          <img
            src={images.devCard}
            alt="Ilham Saputra - Fullstack Developer Key Visual"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_cwhw_1.jpg';
            }}
          />
        </div>
        <div className={`${styles.slide} ${isChico ? styles.isActive : ''}`}>
          <img
            src={images.chicoCard}
            alt="CHiCO Solo Key Visual"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_chico_1.jpg';
            }}
          />
        </div>
      </div>

      {/* Switcher Tombol Avatar Persona (Bulat Atas & Bulat Bawah) - Otomatis Sinkron dengan Card Utama */}
      <div className={styles.pagination}>
        <div
          className={`${styles.paginationItem} ${!isChico ? styles.isActiveCwhw : ''}`}
          onClick={() => setArtist('cwhw')}
          title="Creative Fullstack Developer Persona"
        >
          <img
            src={images.devCard}
            alt="Developer Avatar"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_cwhw_1.jpg';
            }}
          />
        </div>
        <div
          className={`${styles.paginationItem} ${isChico ? styles.isActiveChico : ''}`}
          onClick={() => setArtist('chico')}
          title="Switch to CHiCO Solo Mode"
        >
          <img
            src={images.chicoCard}
            alt="CHiCO Solo Persona"
            onError={(e) => {
              (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_chico_1.jpg';
            }}
          />
        </div>
      </div>
    </div>
  );
}
