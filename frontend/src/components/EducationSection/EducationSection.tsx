/**
 * @file EducationSection.tsx
 * @description Komponen Education portofolio bergaya tiket panggung HoneyWorks.
 * Terhubung langsung secara dinamis ke backend Golang (/api/portfolio) untuk menampilkan
 * riwayat pendidikan formal yang dapat dikelola via Admin CMS Panel.
 */

'use client';

import React, { useEffect, useState } from 'react';
import { useArtist } from '../../context/ArtistContext';
import { useInView } from '../../hooks/useInView';
import { API_BASE_URL } from '../../config/api';
import styles from './EducationSection.module.css';

interface EducationItem {
  id?: number;
  institution?: string;
  degree: string;
  period: string;
  status: string;
  gpa: string;
  focus?: string;
  thesis?: string;
  certification?: string;
}

const defaultEducations: EducationItem[] = [
  {
    id: 1,
    institution: '',
    degree: 'Sarjana Komputer (S.Kom) — Teknik Informatika / Sistem Informasi',
    period: '2020 – 2024',
    status: 'Graduated with Honors',
    gpa: 'GPA: 3.82 / 4.00 (Cum Laude)',
    focus: 'Rekayasa Perangkat Lunak, Algoritma, & Arsitektur Web Terdistribusi',
    thesis: 'Rancang Bangun Sistem Informasi Berbasis Web dengan Next.js & Microservices',
    certification: 'Web Application Specialist & Cloud Computing Fundamentals',
  },
];

const numeralKanji = ['壱', '弐', '参', '四', '五'];

export default function EducationSection() {
  const { artist } = useArtist();
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15, triggerOnce: true });
  const isChico = artist === 'chico';

  const [educations, setEducations] = useState<EducationItem[]>(defaultEducations);

  useEffect(() => {
    const fetchEducationData = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && Array.isArray(resJson.data?.educations) && resJson.data.educations.length > 0) {
            setEducations(resJson.data.educations);
          }
        }
      } catch {
        // Fallback default jika backend belum aktif
      }
    };

    fetchEducationData();
  }, []);

  return (
    <section
      id="education"
      ref={ref}
      className={`${styles.education} ${inView ? styles.inView : ''}`}
    >
      {/* Title Header */}
      <div className={styles.titleWrapper}>
        <div className={styles.titleGraphic}>
          <img src="/assets/img/ttl/ttl_live.png" alt="EDUCATION" />
        </div>
        <h2 className={styles.titleText}>EDUCATION</h2>
        <div className={`${styles.titleJp} ${isChico ? styles.isChico : ''}`}>
          学歴・学問
        </div>
      </div>

      {/* Ticket Cards */}
      {educations.map((edu, idx) => (
        <div key={edu.id || idx} className={`${styles.ticketCard} ${isChico ? styles.isChico : ''}`}>
          {/* Kanji Background Watermark */}
          <span className={styles.kanjiWatermark} aria-hidden="true">
            学
          </span>

          {/* Seigaiha Traditional Wave Overlay */}
          <div className={styles.seigaihaWave} aria-hidden="true">
            <svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
              <path d="M0,80 A40,40 0 0,1 80,80 A30,30 0 0,0 20,80 A20,20 0 0,1 60,80 A10,10 0 0,0 40,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M80,80 A40,40 0 0,1 160,80 A30,30 0 0,0 100,80 A20,20 0 0,1 140,80 A10,10 0 0,0 120,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M40,40 A40,40 0 0,1 120,40 A30,30 0 0,0 60,40 A20,20 0 0,1 100,40 A10,10 0 0,0 80,40" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          {/* Card Head: Daiji Numeral, Category Tag, & Hanko Seal */}
          <div className={styles.cardHead}>
            <div className={styles.tagGroup}>
              <span className={styles.numeralTag}>{numeralKanji[idx % numeralKanji.length]}</span>
              <span className={styles.categoryTag}>ACADEMIC</span>
              <span className={styles.categoryJpTag}>学歴・学位</span>
            </div>

            {/* Hanko Traditional Seal Stamp */}
            <div className={styles.hankoSeal} title={`Status: ${edu.status || 'Graduated with Honors'}`}>
              <div className={styles.hankoBorder}>
                <span className={styles.hankoText}>学士</span>
              </div>
            </div>
          </div>

          {/* Floating Capsule Header */}
          <div className={`${styles.capsuleHead} ${isChico ? styles.isChico : ''}`}>
            {edu.institution && edu.degree ? (
              <>
                <span className={styles.institutionTitle}>{edu.institution}</span>
                <span className={styles.degreeSubtitle}>
                  {edu.degree} {edu.period ? `• ${edu.period}` : ''}
                </span>
              </>
            ) : (
              <span className={styles.institutionTitle}>
                {edu.institution || edu.degree} {edu.period ? `• ${edu.period}` : ''}
              </span>
            )}
          </div>

          {/* Dotted Schedule Details */}
          <ul className={styles.detailList}>
            {/* 1. Predikat / IPK / Nilai Kelulusan */}
            {edu.gpa && (
              <li className={`${styles.detailItem} ${isChico ? styles.isChico : ''}`}>
                <div className={styles.detailLabel}>
                  <span className={styles.detailIcon}>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </span>
                  <span>
                    {edu.gpa.toLowerCase().includes('gpa') || edu.gpa.toLowerCase().includes('ipk')
                      ? 'Predikat / IPK'
                      : 'Nilai Kelulusan'}
                  </span>
                </div>
                <div className={styles.detailValue}>{edu.gpa}</div>
              </li>
            )}

            {/* 2. Fokus Keilmuan */}
            {edu.focus && (
              <li className={`${styles.detailItem} ${isChico ? styles.isChico : ''}`}>
                <div className={styles.detailLabel}>
                  <span className={styles.detailIcon}>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </span>
                  <span>Fokus Keilmuan</span>
                </div>
                <div className={styles.detailValue}>{edu.focus}</div>
              </li>
            )}

            {/* 3. Karya Akhir / Skripsi */}
            {edu.thesis && (
              <li className={`${styles.detailItem} ${isChico ? styles.isChico : ''}`}>
                <div className={styles.detailLabel}>
                  <span className={styles.detailIcon}>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </span>
                  <span>Karya Akhir / Skripsi</span>
                </div>
                <div className={styles.detailValue}>{edu.thesis}</div>
              </li>
            )}

            {/* 4. Sertifikasi Terkait */}
            {edu.certification && (
              <li className={`${styles.detailItem} ${isChico ? styles.isChico : ''}`}>
                <div className={styles.detailLabel}>
                  <span className={styles.detailIcon}>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </span>
                  <span>Sertifikasi Terkait</span>
                </div>
                <div className={styles.detailValue}>{edu.certification}</div>
              </li>
            )}
          </ul>

          {/* Card Footer: Level Meter & Proven Seal */}
          <div className={styles.cardFooter}>
            <div className={styles.statusGroup}>
              <div className={styles.levelMeter} title={`Status: ${edu.status || 'Graduated with Honors'}`}>
                {[...Array(5)].map((_, i) => (
                  <span key={i} className={styles.pipFilled} />
                ))}
              </div>
              <span className={styles.statusText}>{edu.status || 'Graduated with Honors'}</span>
            </div>
            <span className={styles.provenTag}>正規修了</span>
          </div>
        </div>
      ))}

      {/* Pill Button MORE VIEW */}
      <div className={styles.more}>
        <a
          href="#experience"
          className={`${styles.moreLink} ${isChico ? styles.isChico : ''}`}
        >
          <span className={styles.morePlus}>+</span>
          <span>VIEW EXPERIENCE</span>
        </a>
      </div>
    </section>
  );
}
