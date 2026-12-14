/**
 * @file ExperienceSection.tsx
 * @description Komponen Experience portofolio bergaya rekam jejak tur konser HoneyWorks.
 * Terhubung langsung secara dinamis ke backend Golang (/api/portfolio) untuk menampilkan
 * riwayat karier dan pengalaman kerja yang dapat dikelola via Admin CMS Panel.
 */

'use client';

import React, { useEffect, useState } from 'react';
import { useArtist } from '../../context/ArtistContext';
import { useInView } from '../../hooks/useInView';
import { portfolioData } from '../../data/portfolioData';
import { API_BASE_URL } from '../../config/api';
import { ExperienceCard, ExperienceItem } from './ExperienceCard';
import styles from './ExperienceSection.module.css';

const kanjiNumerals = ['壱', '弐', '参', '四', '伍', '六', '七', '八', '九', '拾'];
const watermarks = ['歴', '業', '創', '道', '極'];

export default function ExperienceSection() {
  const { artist } = useArtist();
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15, triggerOnce: true });
  const isChico = artist === 'chico';
  const [experiences, setExperiences] = useState<ExperienceItem[]>(portfolioData.experience);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && Array.isArray(resJson.data?.experiences) && resJson.data.experiences.length > 0) {
            setExperiences(resJson.data.experiences);
          }
        }
      } catch {
        // Fallback default jika backend belum aktif
      }
    };

    fetchExperiences();
  }, []);

  return (
    <section
      id="experience"
      ref={ref}
      className={`${styles.experience} ${inView ? styles.inView : ''}`}
    >
      {/* Title Header */}
      <div className={styles.titleWrapper}>
        <div className={styles.titleGraphic}>
          <img src="/assets/img/ttl/ttl_media.png" alt="EXPERIENCE" />
        </div>
        <h2 className={styles.titleText}>EXPERIENCE</h2>
        <div className={`${styles.titleJp} ${isChico ? styles.isChico : ''}`}>
          経歴・職歴
        </div>
      </div>

      {/* Experience Cards */}
      {experiences.map((exp, idx) => {
        const periodStr = (exp.period || '').toLowerCase();
        const isCurrent =
          periodStr.includes('sekarang') ||
          periodStr.includes('present') ||
          periodStr.includes('saat ini');

        return (
          <ExperienceCard
            key={exp.id || idx}
            exp={exp}
            index={idx}
            isChico={isChico}
            kanjiNumeral={kanjiNumerals[idx] || `${idx + 1}`}
            watermark={watermarks[idx % watermarks.length]}
            isCurrent={isCurrent}
          />
        );
      })}

      {/* Pill Button MORE VIEW */}
      <div className={styles.more}>
        <a
          href="#projects"
          className={`${styles.moreLink} ${isChico ? styles.isChico : ''}`}
        >
          <span className={styles.morePlus}>+</span>
          <span>EXPLORE PROJECTS</span>
        </a>
      </div>
    </section>
  );
}
