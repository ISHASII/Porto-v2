'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import styles from './dashboard.module.css';

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [username, setUsername] = useState('Admin');
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    // Periksa status login di browser
    const token = localStorage.getItem('admin_token');
    const savedUser = localStorage.getItem('admin_username');

    if (!token) {
      router.push('/admin/login');
      return;
    }

    if (savedUser) {
      setUsername(savedUser);
    }
    setIsAuthorized(true);
  }, [router]);

  if (!isAuthorized) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f8fafc', fontFamily: 'sans-serif' }}>
        <p style={{ color: '#64748b', fontSize: '14px', letterSpacing: '0.05em' }}>MEMERIKSA OTORISASI...</p>
      </div>
    );
  }

  return (
    <div className={styles.wrapper}>
      {/* Sidebar Navigasi dengan SVG Line Icons (Zero Emoji) */}
      <AdminSidebar />

      {/* Area Konten Utama */}
      <div className={styles.mainContent}>
        {/* Top Header Bar */}
        <header className={styles.topBar}>
          <div className={styles.topBarTitle}>
            PORTAL ADMINISTRATOR · CMS PORTOFOLIO
          </div>

          <div className={styles.userInfo}>
            <div className={styles.avatarCircle}>
              {username.charAt(0).toUpperCase()}
            </div>
            <div className={styles.userName}>
              {username}
            </div>
          </div>
        </header>

        {/* Isi Halaman Dashboard */}
        <main className={styles.pageBody}>
          {children}
        </main>
      </div>
    </div>
  );
}

