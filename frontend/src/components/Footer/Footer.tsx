'use client';

import React from 'react';
import { useInView } from '../../hooks/useInView';
import { FooterConnect } from './FooterConnect';
import { FooterPageTop } from './FooterPageTop';
import styles from './Footer.module.css';

/**
 * Komponen Utama Footer (Clean Container)
 * Mengorkestrasi tautan media sosial CONNECT, teks hak cipta, dan widget maskot kembali ke atas.
 */
export default function Footer() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer
      ref={ref}
      className={`${styles.footer} p-footer ${inView ? styles.inView : ''}`}
    >
      <div className={`${styles.inner} p-footer__inner`}>
        {/* Blok Kiri: Tautan CONNECT & Hak Cipta */}
        <FooterConnect />
      </div>

      {/* Blok Kanan: Maskot Interaktif Page Top */}
      <FooterPageTop onScrollToTop={scrollToTop} />
    </footer>
  );
}
