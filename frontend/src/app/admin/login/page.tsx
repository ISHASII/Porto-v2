'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { API_BASE_URL } from '../../../config/api';
import styles from './login.module.css';

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaCode, setCaptchaCode] = useState('');
  const [captchaID, setCaptchaID] = useState('');
  const [captchaDisplay, setCaptchaDisplay] = useState('84920');

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Fungsi memuat captcha angka baru dari backend Go
  const fetchCaptcha = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/captcha`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setCaptchaID(data.data.captcha_id);
          setCaptchaDisplay(data.data.code);
          return;
        }
      }
    } catch {
      // Fallback jika backend Go sedang offline/belum running
    }
    // Fallback ID & code lokal
    const randomCode = Math.floor(10000 + Math.random() * 90000).toString();
    setCaptchaID('local-fallback-' + Date.now());
    setCaptchaDisplay(randomCode);
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username,
          password,
          captcha_id: captchaID,
          captcha_code: captchaCode,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setErrorMessage(data.error || 'Autentikasi gagal. Silakan coba lagi.');
        fetchCaptcha(); // Refresh captcha jika gagal
        setCaptchaCode('');
        setIsLoading(false);
        return;
      }

      // Simpan token ke localStorage
      if (data.data?.token) {
        localStorage.setItem('admin_token', data.data.token);
        localStorage.setItem('admin_username', data.data.user?.username || username);
      }

      // Redirect ke dashboard admin
      router.push('/admin/dashboard');
    } catch (err) {
      setErrorMessage('Tidak dapat terhubung ke server backend Golang (localhost:8080). Pastikan server backend sudah berjalan.');
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.cardBox}>
        {/* Header Identitas Brand */}
        <div className={styles.header}>
          <div className={styles.logoWrapper}>
            <img
              src="/assets/img/logo_ilham_saputra.png"
              alt="Ilham Saputra"
              className={styles.logo}
            />
          </div>
          <span className={styles.stampBadge}>公認 · ADMIN CMS</span>
          <h1 className={styles.title}>Portal Masuk</h1>
          <p className={styles.subtitle}>Panel Manajemen Konten & Data Portofolio</p>
        </div>

        {/* Pesan Kesalahan */}
        {errorMessage && (
          <div className={styles.alertError}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Formulir Login */}
        <form className={styles.form} onSubmit={handleSubmit}>
          {/* Username */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              <span>Username</span>
              <span style={{ color: '#94a3b8' }}>ユーザー名</span>
            </label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </span>
              <input
                type="text"
                className={styles.input}
                placeholder="Username admin (cth: admin)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                autoComplete="username"
              />
            </div>
          </div>

          {/* Password */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              <span>Password</span>
              <span style={{ color: '#94a3b8' }}>パスワード</span>
            </label>
            <div className={styles.inputWrapper}>
              <span className={styles.inputIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </span>
              <input
                type="password"
                className={styles.input}
                placeholder="Password akun"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>
          </div>

          {/* Captcha Angka */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              <span>Kode Keamanan (Captcha Angka)</span>
              <span style={{ color: '#94a3b8' }}>認証コード</span>
            </label>
            <div className={styles.captchaContainer}>
              <div className={styles.captchaBadge} title="Ketik angka ini ke kolom di bawah">
                {captchaDisplay}
              </div>
              <button
                type="button"
                className={styles.reloadBtn}
                onClick={fetchCaptcha}
                title="Muat ulang kode captcha"
                aria-label="Reload Captcha"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
              </button>
            </div>
            <div className={styles.inputWrapper} style={{ marginTop: '8px' }}>
              <span className={styles.inputIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </span>
              <input
                type="text"
                className={styles.input}
                placeholder="Ketik 5 angka di atas"
                value={captchaCode}
                onChange={(e) => setCaptchaCode(e.target.value)}
                maxLength={5}
                required
              />
            </div>
          </div>

          {/* Tombol Submit */}
          <button type="submit" className={styles.submitBtn} disabled={isLoading}>
            {isLoading ? (
              <span>MEMVALIDASI...</span>
            ) : (
              <>
                <span>MASUK KE DASHBOARD</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </>
            )}
          </button>
        </form>

        {/* Link Kembali ke Halaman Depan */}
        <Link href="/" className={styles.backLink}>
          ← Kembali ke Halaman Utama Portofolio
        </Link>
      </div>
    </div>
  );
}

