'use client';

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../../config/api';
import styles from '../adminPages.module.css';

export default function AdminProfilePage() {
  const [formData, setFormData] = useState({
    name: 'ILHAM SAPUTRA',
    headline: 'Creative Software Engineer & UI/UX Specialist',
    role_cwhw: 'Creative Fullstack Developer',
    role_chico: 'Frontend & UI/UX Specialist',
    bio_paragraph1: 'Saya adalah seorang pengembang perangkat lunak yang berdedikasi menciptakan antarmuka digital yang tidak hanya fungsional dan scalable, tetapi juga memiliki jiwa dan ritme estetika visual yang berkarakter.',
    bio_paragraph2: 'Memadukan arsitektur kode bersih (Clean Architecture) dengan animasi mikro 60 FPS, saya memastikan setiap baris kode berkontribusi langsung pada pengalaman pengguna yang menyenangkan serta performa bisnis yang terukur.',
    stat_years_val: '3+',
    stat_years_label: 'Years Experience',
    stat_projects_val: '15+',
    stat_projects_label: 'Completed Projects',
    availability_status: 'OPEN TO WORK / AVAILABLE FOR FREELANCE & FULLTIME OPPORTUNITIES',
    location: 'Indonesia',
    email: 'ilham.engineer@example.com',
    whatsapp: '+62 812-3456-7890',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Ambil data profil dari backend saat halaman dimuat
  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const token = localStorage.getItem('admin_token');

      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/profile`, {
          headers: {
            Authorization: `Bearer ${token || ''}`,
          },
        });

        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && resJson.data) {
            const p = resJson.data;
            setFormData((prev) => ({
              ...prev,
              name: p.name || prev.name,
              headline: p.headline || prev.headline,
              role_cwhw: p.role_cwhw || prev.role_cwhw,
              role_chico: p.role_chico || prev.role_chico,
              bio_paragraph1: p.bio_paragraph1 || prev.bio_paragraph1,
              bio_paragraph2: p.bio_paragraph2 || prev.bio_paragraph2,
              stat_years_val: p.stat_years_val || prev.stat_years_val,
              stat_years_label: p.stat_years_label || prev.stat_years_label,
              stat_projects_val: p.stat_projects_val || prev.stat_projects_val,
              stat_projects_label: p.stat_projects_label || prev.stat_projects_label,
              availability_status: p.availability_status || prev.availability_status,
              location: p.location || prev.location,
              email: p.email || prev.email,
              whatsapp: p.whatsapp || prev.whatsapp,
              github: p.github || prev.github,
              linkedin: p.linkedin || prev.linkedin,
            }));
          }
        }
      } catch {
        // Fallback ke default
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const token = localStorage.getItem('admin_token');

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify(formData),
      });

      const resJson = await res.json();

      if (res.ok && resJson.success) {
        Swal.fire({
          icon: 'success',
          title: 'Perubahan Tersimpan!',
          text: 'Data profil dan bio About Me berhasil diperbarui.',
          confirmButtonColor: '#1e3a8a',
        });
      } else {
        throw new Error(resJson.error || 'Gagal menyimpan perubahan ke server');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Terjadi kesalahan saat menyimpan profil.';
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

  return (
    <div>
      <div className={styles.pageHeader}>
        <div className={styles.titleArea}>
          <h1 className={styles.pageTitle}>Section 2: Profil & Bio (About)</h1>
          <p className={styles.pageSubtitle}>Kelola identitas utama, peran persona, paragraf narasi bio, dan informasi kontak.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.card}>
        <div className={styles.formGrid}>
          {/* Nama Lengkap */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Nama Lengkap</label>
            <input
              type="text"
              className={styles.input}
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>

          {/* Headline / Profesi Utama */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Headline Profesi Utama</label>
            <input
              type="text"
              className={styles.input}
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              required
            />
          </div>

          {/* Role Persona 1 (Dev) */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Persona Developer (Avatar 1)</label>
            <input
              type="text"
              className={styles.input}
              value={formData.role_cwhw}
              onChange={(e) => setFormData({ ...formData, role_cwhw: e.target.value })}
            />
          </div>

          {/* Role Persona 2 (Designer) */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Persona Creative (Avatar 2)</label>
            <input
              type="text"
              className={styles.input}
              value={formData.role_chico}
              onChange={(e) => setFormData({ ...formData, role_chico: e.target.value })}
            />
          </div>

          {/* Paragraf Bio 1 */}
          <div className={styles.formGridFull}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Tentang Saya - Paragraf 1</label>
              <textarea
                className={styles.textarea}
                value={formData.bio_paragraph1}
                onChange={(e) => setFormData({ ...formData, bio_paragraph1: e.target.value })}
                rows={3}
              />
            </div>
          </div>

          {/* Paragraf Bio 2 */}
          <div className={styles.formGridFull}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Tentang Saya - Paragraf 2</label>
              <textarea
                className={styles.textarea}
                value={formData.bio_paragraph2}
                onChange={(e) => setFormData({ ...formData, bio_paragraph2: e.target.value })}
                rows={3}
              />
            </div>
          </div>

          {/* KELOLA 2 CARD STATISTIK SECTION 2 (ABOUT ME) */}
          <div className={styles.formGridFull} style={{ marginTop: '10px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#1e3a8a', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20v-6M6 20V10M18 20V4" />
              </svg>
              Kelola 2 Card Statistik Section 2 (Quick Stats)
            </h3>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Card 1: Nilai / Angka (Tahun Pengalaman)</label>
            <input
              type="text"
              className={styles.input}
              value={formData.stat_years_val}
              onChange={(e) => setFormData({ ...formData, stat_years_val: e.target.value })}
              placeholder="Contoh: 3+"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Card 1: Label Keterangan</label>
            <input
              type="text"
              className={styles.input}
              value={formData.stat_years_label}
              onChange={(e) => setFormData({ ...formData, stat_years_label: e.target.value })}
              placeholder="Contoh: Years Experience"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Card 2: Nilai / Angka (Jumlah Proyek)</label>
            <input
              type="text"
              className={styles.input}
              value={formData.stat_projects_val}
              onChange={(e) => setFormData({ ...formData, stat_projects_val: e.target.value })}
              placeholder="Contoh: 15+"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Card 2: Label Keterangan</label>
            <input
              type="text"
              className={styles.input}
              value={formData.stat_projects_label}
              onChange={(e) => setFormData({ ...formData, stat_projects_label: e.target.value })}
              placeholder="Contoh: Completed Projects"
            />
          </div>

          <div className={styles.formGridFull} style={{ marginTop: '10px', paddingTop: '16px', borderTop: '1px solid #f1f5f9' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#1e3a8a', marginBottom: '8px' }}>
              Informasi Tambahan & Kontak
            </h3>
          </div>

          {/* Status Availability */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Status Ketersediaan Kerja</label>
            <input
              type="text"
              className={styles.input}
              value={formData.availability_status}
              onChange={(e) => setFormData({ ...formData, availability_status: e.target.value })}
            />
          </div>

          {/* Lokasi */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Lokasi Domisili</label>
            <input
              type="text"
              className={styles.input}
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>

          {/* Email */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Alamat Email</label>
            <input
              type="email"
              className={styles.input}
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          {/* WhatsApp */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Nomor WhatsApp</label>
            <input
              type="text"
              className={styles.input}
              value={formData.whatsapp}
              onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
            />
          </div>

          {/* GitHub URL */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Profil GitHub URL</label>
            <input
              type="url"
              className={styles.input}
              value={formData.github}
              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
            />
          </div>

          {/* LinkedIn URL */}
          <div className={styles.formGroup}>
            <label className={styles.label}>Profil LinkedIn URL</label>
            <input
              type="url"
              className={styles.input}
              value={formData.linkedin}
              onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
            />
          </div>
        </div>

        <div className={styles.formFooter}>
          <button type="submit" className={styles.primaryBtn} disabled={isLoading || isSaving}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
            <span>{isSaving ? 'Menyimpan...' : 'Simpan Perubahan Profil'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
