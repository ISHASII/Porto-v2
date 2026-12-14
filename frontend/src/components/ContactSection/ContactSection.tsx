'use client';

import React from 'react';
import { useInView } from '../../hooks/useInView';
import { portfolioData } from '../../data/portfolioData';
import { HankoSeal, SeigaihaWave } from '../icons/HankoSeal';
import { ContactChannels } from './ContactChannels';
import { ContactForm } from './ContactForm';
import styles from './ContactSection.module.css';

/**
 * Komponen Utama ContactSection (Clean Container)
 * Mengorkestrasi badge ketersediaan, stempel hanko, kartu channel kontak, dan form pesan.
 */
export default function ContactSection() {
  const { contact } = portfolioData;
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.1 });

  return (
    <section
      id="contact"
      ref={ref}
      className={`${styles.section} ${inView ? styles.inView : ''}`}
    >
      {/* Header Section */}
      <div className={styles.head}>
        <div className={styles.titleArea}>
          <h2>
            <span className={styles.titleText}>CONTACT</span>
          </h2>
          <span className={styles.subTitle}>お問い合わせ / GET IN TOUCH</span>
        </div>

        {/* Status Ketersediaan Kerja */}
        <div className={styles.statusBadge}>
          <span>{contact.availabilityStatus}</span>
        </div>
      </div>

      {/* Kartu Utama Berpola Checkered (Dual Column) */}
      <div className={styles.card}>
        {/* Kanji Background Watermark */}
        <span className={styles.kanjiWatermark} aria-hidden="true">
          縁
        </span>

        {/* Ornamen Ombak Seigaiha Tradisional */}
        <SeigaihaWave className={styles.seigaihaWave} />

        {/* Card Header: Tag Kategori & Stempel Hanko */}
        <div className={styles.sectionCardHead}>
          <div className={styles.tagGroup}>
            <span className={styles.numeralTag}>壱</span>
            <span className={styles.categoryTag}>CONNECT</span>
            <span className={styles.categoryJpTag}>お問い合わせ / GET IN TOUCH</span>
          </div>

          <HankoSeal
            className={styles.hankoSeal}
            borderClass={styles.hankoBorder}
            textClass={styles.hankoText}
          />
        </div>

        {/* Grid Dual Kolom: Channels (Kiri) & Form (Kanan) */}
        <ContactChannels />
        <ContactForm />
      </div>
    </section>
  );
}
