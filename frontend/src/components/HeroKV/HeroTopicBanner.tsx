'use client';

import React, { useState, useEffect } from 'react';
import { useArtist } from '../../context/ArtistContext';
import { API_BASE_URL } from '../../config/api';
import styles from './HeroKV.module.css';

/**
 * Sub-komponen HeroTopicBanner
 * Slider kartu promosi/karya seni di pojok kanan bawah Hero dengan 2 titik pagination.
 * Mengambil 2 gambar banner secara dinamis dari API backend Golang.
 */
export function HeroTopicBanner() {
  const { artist } = useArtist();
  const [currentBannerIndex, setCurrentBannerIndex] = useState(0);

  const [banners, setBanners] = useState([
    {
      id: 1,
      image: '/assets/img/project_lofi_dev.jpg',
      title: 'Night Lo-Fi Coding Session • Fullstack Architecture',
      href: '#projects',
    },
    {
      id: 2,
      image: '/assets/img/project_daytime_dev.jpg',
      title: 'Daytime Creative Studio • Modern Web Systems',
      href: '#about',
    },
  ]);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && resJson.data?.profile) {
            const p = resJson.data.profile;
            setBanners([
              {
                id: 1,
                image: p.hero_banner_1 || '/assets/img/project_lofi_dev.jpg',
                title: 'Topic Banner Slide 1',
                href: '#projects',
              },
              {
                id: 2,
                image: p.hero_banner_2 || '/assets/img/project_daytime_dev.jpg',
                title: 'Topic Banner Slide 2',
                href: '#about',
              },
            ]);
          }
        }
      } catch {
        // Fallback default
      }
    };

    fetchBanners();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBannerIndex((prev) => (prev === 0 ? 1 : 0));
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const isChico = artist === 'chico';
  const activeIndex = Math.abs(currentBannerIndex) % banners.length;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.banner}>
      {/* 2 Titik Pagination */}
      <div className={styles.bannerDots}>
        {banners.map((_, i) => (
          <span
            key={i}
            onClick={() => setCurrentBannerIndex(i)}
            className={`${styles.dot} ${
              i === activeIndex
                ? isChico
                  ? styles.activeChico
                  : styles.activeCwhw
                : ''
            }`}
            title={`Topic Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Kartu Gambar dengan Transisi Crossfade */}
      <div className={styles.bannerCard}>
        {banners.map((banner, i) => (
          <div
            key={banner.id}
            className={`${styles.bannerSlide} ${i === activeIndex ? styles.active : ''}`}
          >
            <a
              href={banner.href}
              onClick={(e) => handleScroll(e, banner.href)}
              title={banner.title}
            >
              <img
                src={banner.image}
                alt={banner.title}
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    banner.id === 1
                      ? '/assets/img/project_lofi_dev.jpg'
                      : '/assets/img/project_daytime_dev.jpg';
                }}
              />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
