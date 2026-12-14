'use client';

import React from 'react';
import Link from 'next/link';
import { useArtist } from '../../context/ArtistContext';
import { HeaderNavIcons } from './HeaderNavIcons';
import styles from './Header.module.css';

/**
 * Komponen Utama Header (Clean Container)
 * Mengorkestrasi tombol menu hamburger, logo brand, dan ikon navigasi sosial.
 */
export default function Header() {
  const { isMenuOpen, toggleMenu, isScrolled } = useArtist();

  return (
    <header
      className={`${styles.header} ${isScrolled ? 'is-active' : ''} ${isMenuOpen ? 'is-menu-open' : ''}`}
    >
      <div className={styles.inner}>
        <div className={styles.head}>
          <div className={styles.left}>
            {/* Tombol Hamburger Menu Toggle */}
            <div
              className={`${styles.btn} ${isMenuOpen ? 'is-open' : ''}`}
              role="button"
              aria-label="Toggle Navigation Menu"
            >
              <div className={styles.btnLink} onClick={toggleMenu} />
              <div className={`${styles.bar} ${styles.barTop}`} />
              <div className={`${styles.bar} ${styles.barBtm}`} />
            </div>

            {/* Logo Brand Ilham Saputra */}
            <div className={styles.logo}>
              <h1>
                <Link href="/">
                  <img
                    src="/assets/img/logo_ilham_saputra.png"
                    alt="Ilham Saputra"
                  />
                </Link>
              </h1>
            </div>
          </div>
        </div>

        {/* 6 Ikon Navigasi Sosial Header */}
        <HeaderNavIcons />
      </div>
    </header>
  );
}
