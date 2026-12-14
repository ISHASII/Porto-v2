'use client';

import React, { useState, useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../../config/api';
import styles from './heroAdmin.module.css';

interface HeroImagesState {
  hero_dev_card: string;
  hero_chico_card: string;
  hero_dev_btn: string;
  hero_chico_btn: string;
  hero_banner_1: string;
  hero_banner_2: string;
}

export default function AdminHeroPage() {
  const [formData, setFormData] = useState<HeroImagesState>({
    hero_dev_card: '/assets/img/kv/img_kv_cwhw_1.jpg',
    hero_chico_card: '/assets/img/kv/img_kv_chico_1.jpg',
    hero_dev_btn: '/assets/img/kv/img_kv_cwhw_1.jpg',
    hero_chico_btn: '/assets/img/kv/img_kv_chico_1.jpg',
    hero_banner_1: '/assets/img/project_lofi_dev.jpg',
    hero_banner_2: '/assets/img/project_daytime_dev.jpg',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [uploadingTarget, setUploadingTarget] = useState<string | null>(null);

  // Hidden File Inputs untuk 4 gambar (Card Dev, Card Designer, Banner 1, Banner 2)
  const fileInputDevCard = useRef<HTMLInputElement>(null);
  const fileInputChicoCard = useRef<HTMLInputElement>(null);
  const fileInputBanner1 = useRef<HTMLInputElement>(null);
  const fileInputBanner2 = useRef<HTMLInputElement>(null);

  // Ambil data gambar Hero dari Backend Go saat halaman dimuat
  useEffect(() => {
    const fetchHeroData = async () => {
      setIsLoading(true);
      const token = localStorage.getItem('admin_token');

      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/hero`, {
          headers: {
            Authorization: `Bearer ${token || ''}`,
          },
        });

        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && resJson.data) {
            const devCard = resJson.data.hero_dev_card || '/assets/img/kv/img_kv_cwhw_1.jpg';
            const chicoCard = resJson.data.hero_chico_card || '/assets/img/kv/img_kv_chico_1.jpg';

            setFormData({
              hero_dev_card: devCard,
              hero_chico_card: chicoCard,
              // Tombol avatar otomatis mengikuti card utama dev & designer
              hero_dev_btn: devCard,
              hero_chico_btn: chicoCard,
              hero_banner_1: resJson.data.hero_banner_1 || '/assets/img/project_lofi_dev.jpg',
              hero_banner_2: resJson.data.hero_banner_2 || '/assets/img/project_daytime_dev.jpg',
            });
          }
        }
      } catch {
        // Gunakan nilai state default jika backend offline
      } finally {
        setIsLoading(false);
      }
    };

    fetchHeroData();
  }, []);

  // Handler Upload File Gambar langsung ke Backend Go (/api/admin/upload)
  const handleFileUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldKey: keyof HeroImagesState,
    labelName: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi ukuran gambar maksimal 10MB
    if (file.size > 10 * 1024 * 1024) {
      Swal.fire({
        icon: 'error',
        title: 'Ukuran Terlalu Besar',
        text: 'Ukuran file gambar maksimal adalah 10MB.',
        confirmButtonColor: '#1e3a8a',
      });
      return;
    }

    setUploadingTarget(fieldKey);
    const token = localStorage.getItem('admin_token');

    const uploadPayload = new FormData();
    uploadPayload.append('file', file);

    try {
      Swal.fire({
        title: 'Mengunggah Gambar...',
        text: `Sedang mengunggah ${labelName} ke server.`,
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
      });

      const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
        body: uploadPayload,
      });

      const resJson = await res.json();

      if (res.ok && resJson.success && resJson.file_url) {
        const uploadedUrl = resJson.file_url;

        // Siapkan state baru yang langsung tersinkron
        const nextState: HeroImagesState = {
          ...formData,
          [fieldKey]: uploadedUrl,
          ...(fieldKey === 'hero_dev_card' ? { hero_dev_btn: uploadedUrl } : {}),
          ...(fieldKey === 'hero_chico_card' ? { hero_chico_btn: uploadedUrl } : {}),
        };

        setFormData(nextState);

        // AUTO-SAVE LANGSUNG KE DATABASE POSTGRESQL AGAR WEB PUBLIK SEGERA TERUPDATE
        try {
          await fetch(`${API_BASE_URL}/api/admin/hero`, {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token || ''}`,
            },
            body: JSON.stringify(nextState),
          });
        } catch {
          // Abaikan kesalahan minor auto-save
        }

        Swal.fire({
          icon: 'success',
          title: 'Upload Berhasil!',
          text: `${labelName} berhasil diunggah dan otomatis tersimpan ke Section 1 & Section 2!`,
          timer: 2200,
          showConfirmButton: false,
        });
      } else {
        throw new Error(resJson.error || 'Gagal mengunggah gambar');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan saat upload gambar.';
      Swal.fire({
        icon: 'error',
        title: 'Gagal Mengunggah',
        text: msg,
        confirmButtonColor: '#1e3a8a',
      });
    } finally {
      setUploadingTarget(null);
      e.target.value = '';
    }
  };

  // Handler Simpan Perubahan ke Database
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const token = localStorage.getItem('admin_token');

    // Pastikan hero_dev_btn dan hero_chico_btn selalu identik dengan card utama
    const payload = {
      ...formData,
      hero_dev_btn: formData.hero_dev_card,
      hero_chico_btn: formData.hero_chico_card,
    };

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/hero`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify(payload),
      });

      const resJson = await res.json();

      if (res.ok && resJson.success) {
        Swal.fire({
          icon: 'success',
          title: 'Perubahan Tersimpan!',
          text: 'Gambar visual Section 1 berhasil diperbarui dan disinkronkan ke web publik.',
          confirmButtonColor: '#1e3a8a',
        });
      } else {
        throw new Error(resJson.error || 'Gagal menyimpan perubahan ke server');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Koneksi ke backend Golang gagal.';
      Swal.fire({
        icon: 'error',
        title: 'Gagal Menyimpan',
        text: msg,
        confirmButtonColor: '#1e3a8a',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Reset Gambar ke Default Bawaan Tema
  const handleResetDefaults = () => {
    Swal.fire({
      title: 'Reset ke Gambar Default?',
      text: 'Semua gambar akan dikembalikan ke ilustrasi anime bawaan tema portofolio.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#1e3a8a',
      cancelButtonColor: '#94a3b8',
      confirmButtonText: 'Ya, Kembalikan',
      cancelButtonText: 'Batal',
    }).then((result) => {
      if (result.isConfirmed) {
        setFormData({
          hero_dev_card: '/assets/img/kv/img_kv_cwhw_1.jpg',
          hero_chico_card: '/assets/img/kv/img_kv_chico_1.jpg',
          hero_dev_btn: '/assets/img/kv/img_kv_cwhw_1.jpg',
          hero_chico_btn: '/assets/img/kv/img_kv_chico_1.jpg',
          hero_banner_1: '/assets/img/project_lofi_dev.jpg',
          hero_banner_2: '/assets/img/project_daytime_dev.jpg',
        });

        Swal.fire({
          icon: 'info',
          title: 'Gambar Default Dipulihkan',
          text: 'Klik tombol "Simpan Perubahan Visual Hero" untuk menyimpan ke database.',
          timer: 2500,
          showConfirmButton: false,
        });
      }
    });
  };

  return (
    <div className={styles.container}>
      {/* Header Halaman */}
      <div className={styles.pageHeader}>
        <div className={styles.titleArea}>
          <h1 className={styles.pageTitle}>Section 1: Hero Visual (Section TOP)</h1>
          <p className={styles.pageSubtitle}>
            Kelola visual utama Section 1: 2 Card Karakter Utama (otomatis menjadi Tombol Avatar Switcher Bulat) dan 2 Topic Banner Pojok Kanan Bawah.
          </p>
        </div>

        <div className={styles.headerActions}>
          <button
            type="button"
            onClick={handleResetDefaults}
            className={styles.secondaryBtn}
            disabled={isLoading || isSaving}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Reset Gambar Default</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSave}>
        {/* KARTU UTAMA: 4 GAMBAR VISUAL HERO */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <div>
              <h2 className={styles.cardTitle}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
                Manajemen Visual Hero Utama (4 Card)
              </h2>
              <p className={styles.cardSubtitle}>
                Tombol avatar switcher bulat otomatis mengikuti gambar Card Utama Developer & Designer yang Anda unggah.
              </p>
            </div>
          </div>

          <div className={styles.imageGrid}>
            {/* 1. Card Visual Developer (CWHW) */}
            <div className={styles.imageUploadCard}>
              <div className={styles.imageCardHeader}>
                <h3 className={styles.imageCardTitle}>1. Card Utama: Developer</h3>
                <span className={styles.imageCardBadge}>Card 1:1 + Auto Avatar</span>
              </div>

              <div className={styles.previewBox}>
                <img
                  src={formData.hero_dev_card}
                  alt="Preview Card Developer"
                  className={styles.previewImg}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_cwhw_1.jpg';
                  }}
                />
              </div>

              {/* Preview Tombol Avatar Otomatis */}
              <div className={styles.autoAvatarPreview}>
                <span className={styles.autoAvatarLabel}>Tombol Avatar Bulat Dev (Otomatis):</span>
                <div className={`${styles.previewCircleBox} ${styles.previewCircleDev}`}>
                  <img
                    src={formData.hero_dev_card}
                    alt="Preview Avatar Developer"
                    className={styles.previewCircleImg}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_cwhw_1.jpg';
                    }}
                  />
                </div>
              </div>

              <div className={styles.uploadActionRow}>
                <input
                  type="file"
                  ref={fileInputDevCard}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileUpload(e, 'hero_dev_card', 'Card Utama Developer')}
                />
                <button
                  type="button"
                  className={styles.uploadBtn}
                  disabled={uploadingTarget === 'hero_dev_card'}
                  onClick={() => fileInputDevCard.current?.click()}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>{uploadingTarget === 'hero_dev_card' ? 'Mengunggah...' : 'Upload File Baru'}</span>
                </button>
              </div>
            </div>

            {/* 2. Card Visual Designer (CHiCO) */}
            <div className={styles.imageUploadCard}>
              <div className={styles.imageCardHeader}>
                <h3 className={styles.imageCardTitle}>2. Card Utama: Designer</h3>
                <span className={styles.imageCardBadge}>Card 1:1 + Auto Avatar</span>
              </div>

              <div className={styles.previewBox}>
                <img
                  src={formData.hero_chico_card}
                  alt="Preview Card Designer"
                  className={styles.previewImg}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_chico_1.jpg';
                  }}
                />
              </div>

              {/* Preview Tombol Avatar Otomatis */}
              <div className={styles.autoAvatarPreview}>
                <span className={styles.autoAvatarLabel}>Tombol Avatar Bulat Designer (Otomatis):</span>
                <div className={`${styles.previewCircleBox} ${styles.previewCircleChico}`}>
                  <img
                    src={formData.hero_chico_card}
                    alt="Preview Avatar Designer"
                    className={styles.previewCircleImg}
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_chico_1.jpg';
                    }}
                  />
                </div>
              </div>

              <div className={styles.uploadActionRow}>
                <input
                  type="file"
                  ref={fileInputChicoCard}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileUpload(e, 'hero_chico_card', 'Card Utama Designer')}
                />
                <button
                  type="button"
                  className={styles.uploadBtn}
                  disabled={uploadingTarget === 'hero_chico_card'}
                  onClick={() => fileInputChicoCard.current?.click()}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>{uploadingTarget === 'hero_chico_card' ? 'Mengunggah...' : 'Upload File Baru'}</span>
                </button>
              </div>
            </div>

            {/* 3. Topic Banner Slide 1 (Pojok Kanan Bawah) */}
            <div className={styles.imageUploadCard}>
              <div className={styles.imageCardHeader}>
                <h3 className={styles.imageCardTitle}>3. Topic Banner: Slide 1</h3>
                <span className={styles.imageCardBadge}>Pojok Kanan Bawah</span>
              </div>

              <div className={styles.previewBox}>
                <img
                  src={formData.hero_banner_1}
                  alt="Preview Topic Banner 1"
                  className={styles.previewImg}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/project_lofi_dev.jpg';
                  }}
                />
              </div>

              <div className={styles.uploadActionRow}>
                <input
                  type="file"
                  ref={fileInputBanner1}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileUpload(e, 'hero_banner_1', 'Topic Banner Slide 1')}
                />
                <button
                  type="button"
                  className={styles.uploadBtn}
                  disabled={uploadingTarget === 'hero_banner_1'}
                  onClick={() => fileInputBanner1.current?.click()}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>{uploadingTarget === 'hero_banner_1' ? 'Mengunggah...' : 'Upload File Baru'}</span>
                </button>
              </div>
            </div>

            {/* 4. Topic Banner Slide 2 (Pojok Kanan Bawah) */}
            <div className={styles.imageUploadCard}>
              <div className={styles.imageCardHeader}>
                <h3 className={styles.imageCardTitle}>4. Topic Banner: Slide 2</h3>
                <span className={styles.imageCardBadge}>Pojok Kanan Bawah</span>
              </div>

              <div className={styles.previewBox}>
                <img
                  src={formData.hero_banner_2}
                  alt="Preview Topic Banner 2"
                  className={styles.previewImg}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/project_daytime_dev.jpg';
                  }}
                />
              </div>

              <div className={styles.uploadActionRow}>
                <input
                  type="file"
                  ref={fileInputBanner2}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  style={{ display: 'none' }}
                  onChange={(e) => handleFileUpload(e, 'hero_banner_2', 'Topic Banner Slide 2')}
                />
                <button
                  type="button"
                  className={styles.uploadBtn}
                  disabled={uploadingTarget === 'hero_banner_2'}
                  onClick={() => fileInputBanner2.current?.click()}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                  <span>{uploadingTarget === 'hero_banner_2' ? 'Mengunggah...' : 'Upload File Baru'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tombol Simpan Perubahan */}
          <div className={styles.formFooter}>
            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={isSaving}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                <polyline points="17 21 17 13 7 13 7 21" />
                <polyline points="7 3 7 8 15 8" />
              </svg>
              <span>{isSaving ? 'Menyimpan ke Database...' : 'Simpan Perubahan Visual Hero'}</span>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
