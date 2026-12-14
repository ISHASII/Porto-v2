'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { API_BASE_URL } from '../../../config/api';
import styles from './dashboard.module.css';

export default function DashboardOverviewPage() {
  const [stats, setStats] = useState({
    projectsCount: 3,
    skillsCount: 7,
    experienceCount: 2,
    unreadMessages: 1,
    backendStatus: 'Memeriksa...',
    isBackendOnline: false,
  });

  useEffect(() => {
    // Cek status backend Golang secara live
    const checkBackend = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/health`);
        if (res.ok) {
          const data = await res.json();
          setStats((prev) => ({
            ...prev,
            backendStatus: 'Online (Terhubung)',
            isBackendOnline: true,
          }));
        } else {
          throw new Error();
        }
      } catch {
        setStats((prev) => ({
          ...prev,
          backendStatus: 'Offline (Belum Berjalan)',
          isBackendOnline: false,
        }));
      }
    };

    checkBackend();
  }, []);

  return (
    <div>
      {/* Kartu Status Sistem Backend */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Status Konektivitas Sistem</h2>
          <span className={stats.isBackendOnline ? styles.badgeSuccess : styles.badgeWarning}>
            {stats.backendStatus}
          </span>
        </div>
        <p style={{ margin: '0 0 12px 0', fontSize: '13.5px', color: '#475569', lineHeight: 1.6 }}>
          Backend RESTful API Golang (Gin + GORM) berjalan di port <code>5000</code> dan terhubung ke database <strong>PostgreSQL lokal</strong>.
        </p>
        {!stats.isBackendOnline && (
          <p style={{ margin: 0, fontSize: '12.5px', color: '#b45309' }}>
            💡 <em>Petunjuk: Buka terminal di folder <code>backend/</code> dan jalankan <code>go run cmd/server/main.go</code> untuk mengaktifkan API.</em>
          </p>
        )}
      </div>

      {/* Grid Statistik Ringkasan */}
      <div className={styles.statsGrid}>
        {/* Total Proyek */}
        <div className={styles.statCard}>
          <div className={styles.statIconBox}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.projectsCount}</span>
            <span className={styles.statLabel}>Proyek Showcase</span>
          </div>
        </div>

        {/* Total Tech Stack */}
        <div className={styles.statCard}>
          <div className={styles.statIconBox}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.skillsCount}</span>
            <span className={styles.statLabel}>Keahlian & Teknologi</span>
          </div>
        </div>

        {/* Pengalaman */}
        <div className={styles.statCard}>
          <div className={styles.statIconBox}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.experienceCount}</span>
            <span className={styles.statLabel}>Riwayat Karier</span>
          </div>
        </div>

        {/* Pesan Masuk */}
        <div className={styles.statCard}>
          <div className={styles.statIconBox}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </div>
          <div className={styles.statInfo}>
            <span className={styles.statValue}>{stats.unreadMessages}</span>
            <span className={styles.statLabel}>Pesan Inbox Baru</span>
          </div>
        </div>
      </div>

      {/* Akses Cepat Kelola Konten */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h2 className={styles.cardTitle}>Aksi Cepat Manajemen Konten</h2>
        </div>
        <p style={{ margin: 0, fontSize: '13.5px', color: '#64748b' }}>
          Pilih modul di bawah atau gunakan sidebar untuk mengubah data dan aset portofolio Anda:
        </p>

        <div className={styles.quickLinkRow}>
          <Link href="/admin/dashboard/hero" className={styles.quickBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
            <span>Kelola Section 1 (Hero & 4 Visual)</span>
          </Link>

          <Link href="/admin/dashboard/projects" className={styles.quickBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Kelola Showcase Proyek</span>
          </Link>

          <Link href="/admin/dashboard/profile" className={styles.quickBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
            <span>Ubah Profil & Hero Persona</span>
          </Link>

          <Link href="/admin/dashboard/messages" className={styles.quickBtn}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span>Buka Inbox Kontak</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

