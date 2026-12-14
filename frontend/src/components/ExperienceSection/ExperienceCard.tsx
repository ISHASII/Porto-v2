import React from 'react';
import { SeigaihaWave } from '../icons';
import styles from './ExperienceSection.module.css';

export interface ExperienceItem {
  id?: number;
  company: string;
  role: string;
  type?: string;
  period: string;
  location: string;
  summary?: string;
  responsibilities: string[] | string;
  technologies: string[] | string;
  sort_order?: number;
}

interface ExperienceCardProps {
  exp: ExperienceItem;
  index: number;
  isChico: boolean;
  kanjiNumeral: string;
  watermark: string;
  isCurrent: boolean;
}

export function ExperienceCard({
  exp,
  isChico,
  kanjiNumeral,
  watermark,
  isCurrent,
}: ExperienceCardProps) {
  // Parsing responsibilities (bisa berupa Array, JSON string, atau string baris)
  let respList: string[] = [];
  if (Array.isArray(exp.responsibilities)) {
    respList = exp.responsibilities;
  } else if (typeof exp.responsibilities === 'string') {
    try {
      const parsed = JSON.parse(exp.responsibilities);
      respList = Array.isArray(parsed) ? parsed : [exp.responsibilities];
    } catch {
      respList = exp.responsibilities
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  // Parsing technologies (bisa berupa Array, JSON string, atau string koma)
  let techList: string[] = [];
  if (Array.isArray(exp.technologies)) {
    techList = exp.technologies;
  } else if (typeof exp.technologies === 'string') {
    try {
      const parsed = JSON.parse(exp.technologies);
      techList = Array.isArray(parsed) ? parsed : [exp.technologies];
    } catch {
      techList = exp.technologies
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    }
  }

  return (
    <div className={`${styles.expCard} ${isChico ? styles.isChico : ''}`}>
      {/* Kanji Background Watermark */}
      <span className={styles.kanjiWatermark} aria-hidden="true">
        {watermark}
      </span>

      {/* Seigaiha Traditional Wave Overlay */}
      <SeigaihaWave className={styles.seigaihaWave} />

      {/* Card Header: Daiji Numeral, Category Tag, & Hanko Seal */}
      <div className={styles.cardHead}>
        <div className={styles.tagGroup}>
          <span className={styles.numeralTag}>{kanjiNumeral}</span>
          <span className={styles.categoryTag}>CAREER</span>
          <span className={styles.categoryJpTag}>実務・経歴</span>
        </div>

        {/* Hanko Traditional Seal Stamp */}
        <div
          className={styles.hankoSeal}
          title={isCurrent ? 'Status: Peran Saat Ini' : 'Status: Rekam Jejak Terverifikasi'}
        >
          <div className={styles.hankoBorder}>
            <span className={styles.hankoText}>{isCurrent ? '現職' : '歴任'}</span>
          </div>
        </div>
      </div>

      {/* Floating Capsule Header */}
      <div className={`${styles.capsuleHead} ${isChico ? styles.isChico : ''}`}>
        <span className={styles.companyTitle}>{exp.company}</span>
        <span className={styles.roleSubtitle}>
          {exp.role}
          {exp.type ? ` \u2022 ${exp.type}` : ''}
        </span>
      </div>

      {/* Meta Bar */}
      <div className={`${styles.metaBar} ${isChico ? styles.isChico : ''}`}>
        <div className={styles.periodBadge}>
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.metaIcon}
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <span>{exp.period}</span>
        </div>
        {exp.location && (
          <div className={styles.locationBadge}>
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.metaIcon}
              aria-hidden="true"
            >
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>{exp.location}</span>
          </div>
        )}
      </div>

      {/* Responsibilities List */}
      {respList.length > 0 && (
        <ul className={styles.respList}>
          {respList.map((r, rIdx) => (
            <li key={rIdx} className={styles.respItem}>
              <span className={styles.respBullet}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className={styles.respBulletIcon}
                  aria-hidden="true"
                >
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
              </span>
              <span>{r}</span>
            </li>
          ))}
        </ul>
      )}

      {/* Tech Tags */}
      {techList.length > 0 && (
        <div className={`${styles.techTags} ${isChico ? styles.isChico : ''}`}>
          {techList.map((t, tIdx) => (
            <span
              key={tIdx}
              className={`${styles.tagPill} ${isChico ? styles.isChico : ''}`}
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* Card Footer: Level Meter & Authentic Seal */}
      <div className={styles.cardFooter}>
        <div className={styles.statusGroup}>
          <div className={styles.levelMeter} title="Track Record: Production Grade">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={styles.pipFilled} />
            ))}
          </div>
          <span className={styles.statusText}>
            {isCurrent ? 'Active Production' : 'Successfully Delivered'}
          </span>
        </div>
        <span className={styles.provenTag}>実務経験</span>
      </div>
    </div>
  );
}

