import React from 'react';
import { SeigaihaWave } from '../icons';
import styles from './TechStackSection.module.css';

export interface TechMetadata {
  kanjiWatermark: string;
  categoryJp: string;
  subJp?: string;
}

interface TechCardProps {
  item: {
    id: string | number;
    name: string;
    category?: string;
    category_key?: string;
    description: string;
  };
  meta: TechMetadata;
  numeral: string;
  index: number;
  isChico: boolean;
}

export function TechCard({ item, meta, numeral, index, isChico }: TechCardProps) {
  const categoryName = (item.category_key || item.category || 'FRONTEND').toUpperCase();

  return (
    <li
      className={`${styles.card} ${isChico ? styles.isChico : ''}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      {/* Kanji Background Watermark */}
      <span className={styles.kanjiWatermark} aria-hidden="true">
        {meta.kanjiWatermark}
      </span>

      {/* Seigaiha Traditional Wave Pattern Overlay */}
      <SeigaihaWave className={styles.seigaihaWave} />

      {/* Card Header: Category & Hanko Seal */}
      <div className={styles.cardHead}>
        <div className={styles.tagGroup}>
          <span className={styles.numeralTag}>{numeral}</span>
          <span className={styles.categoryTag}>{categoryName}</span>
          {meta.categoryJp && (
            <span className={styles.categoryJpTag}>{meta.categoryJp}</span>
          )}
        </div>

        {/* Hanko Traditional Seal Stamp */}
        <div className={styles.hankoSeal} title="Status: Keahlian Terverifikasi">
          <div className={styles.hankoBorder}>
            <span className={styles.hankoText}>技術</span>
          </div>
        </div>
      </div>

      {/* Tech Title */}
      <div className={styles.titleGroup}>
        <h3 className={styles.techName}>{item.name}</h3>
        {meta.subJp && <span className={styles.techSubJp}>{meta.subJp}</span>}
      </div>

      {/* Tech Description */}
      <p className={styles.techDesc}>{item.description}</p>
    </li>
  );
}
