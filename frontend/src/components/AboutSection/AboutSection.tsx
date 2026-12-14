/**
 * @file AboutSection.tsx
 * @description Komponen About Me portofolio dengan estetika HoneyWorks.
 * Memuat bio narasi, avatar dinamis dual persona, quick counter stats, dan architectural highlights.
 */

'use client';

import React, { useState, useEffect } from 'react';
import { useArtist } from '../../context/ArtistContext';
import { useInView } from '../../hooks/useInView';
import { portfolioData } from '../../data/portfolioData';
import { API_BASE_URL } from '../../config/api';
import styles from './AboutSection.module.css';

export default function AboutSection() {
  const { artist, setArtist } = useArtist();
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15, triggerOnce: true });
  const isChico = artist === 'chico';
  const { about, developer } = portfolioData;

  // Data profil dinamis dari backend Golang (sinkron dengan Card 1 & Card 2 serta data Profil)
  const [profileData, setProfileData] = useState({
    devCard: '',
    chicoCard: '',
    headline: '',
    bioParagraph1: '',
    bioParagraph2: '',
    roleCwhw: '',
    roleChico: '',
    statYearsVal: '',
    statYearsLabel: '',
    statProjectsVal: '',
    statProjectsLabel: '',
  });

  useEffect(() => {
    const fetchProfileImages = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && resJson.data?.profile) {
            const p = resJson.data.profile;
            setProfileData({
              devCard: p.hero_dev_card || p.dev_avatar_url || '',
              chicoCard: p.hero_chico_card || p.chico_avatar_url || '',
              headline: p.headline || '',
              bioParagraph1: p.bio_paragraph1 || '',
              bioParagraph2: p.bio_paragraph2 || '',
              roleCwhw: p.role_cwhw || '',
              roleChico: p.role_chico || '',
              statYearsVal: p.stat_years_val || '',
              statYearsLabel: p.stat_years_label || '',
              statProjectsVal: p.stat_projects_val || '',
              statProjectsLabel: p.stat_projects_label || '',
            });
          }
        }
      } catch {
        // Fallback ke default portfolioData
      }
    };

    fetchProfileImages();
  }, []);

  const currentAvatar = isChico
    ? (profileData.chicoCard || about.avatarBlue)
    : (profileData.devCard || about.avatarPink);
  const currentRole = isChico
    ? (profileData.roleChico || developer.roles.chico)
    : (profileData.roleCwhw || developer.roles.cwhw);

  return (
    <section
      id="about"
      ref={ref}
      className={`${styles.about} ${inView ? styles.inView : ''}`}
    >
      {/* Title Header */}
      <div className={styles.titleWrapper}>
        <div className={styles.titleGraphic}>
          <img src="/assets/img/ttl/ttl_prof.png" alt="PROFILE" />
        </div>
        <h2 className={styles.titleText}>{about.title}</h2>
        <div className={`${styles.titleJp} ${isChico ? styles.isChico : ''}`}>
          {about.titleJp}
        </div>
      </div>

      {/* Main Checkered Card */}
      <div className={styles.card}>
        {/* Kanji Background Watermark */}
        <span className={styles.kanjiWatermark} aria-hidden="true">
          志
        </span>

        {/* Seigaiha Traditional Wave Overlay */}
        <div className={styles.seigaihaWave} aria-hidden="true">
          <svg viewBox="0 0 160 80" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
            <path d="M0,80 A40,40 0 0,1 80,80 A30,30 0 0,0 20,80 A20,20 0 0,1 60,80 A10,10 0 0,0 40,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M80,80 A40,40 0 0,1 160,80 A30,30 0 0,0 100,80 A20,20 0 0,1 140,80 A10,10 0 0,0 120,80" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <path d="M40,40 A40,40 0 0,1 120,40 A30,30 0 0,0 60,40 A20,20 0 0,1 100,40 A10,10 0 0,0 80,40" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Card Header: Category & Hanko Seal */}
        <div className={styles.cardHead}>
          <div className={styles.tagGroup}>
            <span className={styles.numeralTag}>壱</span>
            <span className={styles.categoryTag}>PROFILE</span>
            <span className={styles.categoryJpTag}>自己紹介 / DEVELOPER</span>
          </div>

          {/* Hanko Traditional Seal Stamp */}
          <div className={styles.hankoSeal} title="Status: Profil Pengembang Terverifikasi">
            <div className={styles.hankoBorder}>
              <span className={styles.hankoText}>公認</span>
            </div>
          </div>
        </div>

        <div className={styles.mainGrid}>
          {/* Left Column: Avatar, Dual Persona Switcher, & Role Badge */}
          <div className={styles.avatarCol}>
            <div className={`${styles.avatarWrapper} ${isChico ? styles.isChico : ''}`}>
              <img
                src={currentAvatar}
                alt={developer.name}
                className={styles.avatarImg}
              />
            </div>

            {/* Persona Switcher Buttons (Dual Persona) - Otomatis Sinkron dengan Card 1 & 2 */}
            <div className={styles.avatarSwitcher} role="group" aria-label="Pilih Persona Profil">
              <button
                type="button"
                onClick={() => setArtist('cwhw')}
                className={`${styles.switchBtn} ${!isChico ? styles.switchActive : ''}`}
                title="Persona Developer (Ilham)"
                aria-label="Pilih avatar Developer"
              >
                <img
                  src={profileData.devCard || '/assets/img/kv/btn_kv_cwhw_1.jpg'}
                  alt="Developer Persona"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/kv/btn_kv_cwhw_1.jpg';
                  }}
                />
              </button>
              <button
                type="button"
                onClick={() => setArtist('chico')}
                className={`${styles.switchBtn} ${isChico ? styles.switchActive : ''}`}
                title="Persona CHiCO Solo"
                aria-label="Pilih avatar CHiCO"
              >
                <img
                  src={profileData.chicoCard || '/assets/img/kv/btn_kv_chico_1.jpg'}
                  alt="CHiCO Solo Persona"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/kv/btn_kv_chico_1.jpg';
                  }}
                />
              </button>
            </div>

            <div className={`${styles.roleBadge} ${isChico ? styles.isChico : ''}`}>
              {currentRole}
            </div>
          </div>

          {/* Right Column: Narrative & Stats */}
          <div className={styles.bioCol}>
            <div className={styles.intro}>{profileData.headline || about.intro}</div>

            <p className={styles.paragraph}>
              {profileData.bioParagraph1 || about.paragraphs[0]}
            </p>
            <p className={styles.paragraph}>
              {profileData.bioParagraph2 || about.paragraphs[1]}
            </p>

            {/* Quick Counter Stats (2 Card Dinamis dari Database) */}
            <div className={styles.statsGrid}>
              <div className={`${styles.statItem} ${isChico ? styles.isChico : ''}`}>
                <div className={`${styles.statValue} ${isChico ? styles.isChico : ''}`}>
                  {profileData.statYearsVal || about.stats[0]?.value || '3+'}
                </div>
                <div className={styles.statLabel}>
                  {profileData.statYearsLabel || about.stats[0]?.label || 'Years Experience'}
                </div>
              </div>

              <div className={`${styles.statItem} ${isChico ? styles.isChico : ''}`}>
                <div className={`${styles.statValue} ${isChico ? styles.isChico : ''}`}>
                  {profileData.statProjectsVal || about.stats[1]?.value || '15+'}
                </div>
                <div className={styles.statLabel}>
                  {profileData.statProjectsLabel || about.stats[1]?.label || 'Completed Projects'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
