/**
 * @file VideoModal.tsx
 * @description Komponen modal pemutar video YouTube dengan efek backdrop blur,
 * animasi fade in, dan dukungan kontrol keyboard (Escape key).
 */

'use client';

import React, { useEffect } from 'react';
import { useArtist } from '../../context/ArtistContext';
import styles from './VideoModal.module.css';

/**
 * Komponen VideoModal
 * Menampilkan video klip resmi dalam format 16:9 responsif saat kartu video diklik.
 */
export default function VideoModal() {
  const { activeVideoId, closeVideoModal } = useArtist();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeVideoModal();
    };
    if (activeVideoId) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVideoId, closeVideoModal]);

  if (!activeVideoId) return null;

  return (
    <div
      className={styles.backdrop}
      onClick={closeVideoModal}
      role="dialog"
      aria-modal="true"
      aria-label="YouTube Video Player Modal"
    >
      {/* Tombol Tutup Modal */}
      <button
        onClick={closeVideoModal}
        className={styles.closeButton}
        aria-label="Close Modal"
      >
        ✕
      </button>

      {/* Kontainer Video */}
      <div
        className={styles.videoWrapper}
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          className={styles.iframe}
          src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&rel=0`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
