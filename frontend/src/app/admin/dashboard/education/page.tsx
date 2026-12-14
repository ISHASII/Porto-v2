'use client';

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../../config/api';
import styles from '../adminPages.module.css';

interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  period: string;
  status: string;
  gpa: string;
  focus: string;
  thesis: string;
  certification: string;
  sort_order?: number;
}

const emptyForm = {
  institution: '',
  degree: '',
  period: '',
  status: 'Graduated with Honors',
  gpa: '',
  focus: '',
  thesis: '',
  certification: '',
  sort_order: 1,
};

export default function AdminEducationPage() {
  const [educations, setEducations] = useState<EducationItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form State: Tambah / Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  // Ambil daftar riwayat pendidikan dari API
  const fetchEducations = async () => {
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/educations`, {
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      if (res.ok) {
        const resJson = await res.json();
        if (resJson.success && Array.isArray(resJson.data)) {
          setEducations(resJson.data);
        }
      }
    } catch (err) {
      console.error('Gagal memuat riwayat pendidikan:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchEducations();
  }, []);

  // Buka Form Tambah Baru (form bersih kosong)
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setIsFormOpen(true);
  };

  // Buka Form Edit
  const handleOpenEdit = (item: EducationItem) => {
    setEditingId(item.id);
    setFormData({
      institution: item.institution || '',
      degree: item.degree || '',
      period: item.period || '',
      status: item.status || 'Graduated with Honors',
      gpa: item.gpa || '',
      focus: item.focus || '',
      thesis: item.thesis || '',
      certification: item.certification || '',
      sort_order: item.sort_order || 1,
    });
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tutup Form
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  // Simpan (Create / Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const token = localStorage.getItem('admin_token');

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/admin/educations/${editingId}`
        : `${API_BASE_URL}/api/admin/educations`;

      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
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
          title: editingId ? 'Berhasil Diperbarui' : 'Berhasil Ditambahkan',
          text: editingId
            ? 'Data pendidikan telah berhasil diperbarui.'
            : 'Riwayat pendidikan baru berhasil ditambahkan.',
          confirmButtonColor: '#1e3a8a',
        });
        handleCloseForm();
        fetchEducations();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Menyimpan',
          text: resJson.error || 'Terjadi kesalahan saat menyimpan data.',
          confirmButtonColor: '#1e3a8a',
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Koneksi Terputus',
        text: 'Tidak dapat terhubung ke server backend.',
        confirmButtonColor: '#1e3a8a',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Hapus Data Pendidikan
  const handleDelete = async (id: number) => {
    const confirmRes = await Swal.fire({
      title: 'Hapus Data Pendidikan?',
      text: 'Riwayat pendidikan ini akan dihapus secara permanen dari kartu website.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, Hapus Data',
      cancelButtonText: 'Batal',
    });

    if (!confirmRes.isConfirmed) return;

    const token = localStorage.getItem('admin_token');

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/educations/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      const resJson = await res.json();

      if (res.ok && resJson.success) {
        Swal.fire({
          icon: 'success',
          title: 'Berhasil Dihapus',
          text: 'Data pendidikan telah berhasil dihapus.',
          confirmButtonColor: '#1e3a8a',
        });
        fetchEducations();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Menghapus',
          text: resJson.error || 'Terjadi kesalahan saat menghapus data.',
          confirmButtonColor: '#1e3a8a',
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Koneksi Terputus',
        text: 'Gagal menghubungi server.',
        confirmButtonColor: '#1e3a8a',
      });
    }
  };

  return (
    <div>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.titleArea}>
          <h1 className={styles.pageTitle}>Section 3: Pendidikan (Education)</h1>
          <p className={styles.pageSubtitle}>
            Kelola riwayat pendidikan formal (Universitas, SMK, SMA, Kursus), nilai kelulusan, dan fokus keahlian.
          </p>
        </div>
        <button
          className={styles.primaryBtn}
          onClick={isFormOpen ? handleCloseForm : handleOpenAdd}
        >
          {isFormOpen ? (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
              <span>Tutup Formulir</span>
            </>
          ) : (
            <>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Tambah Pendidikan</span>
            </>
          )}
        </button>
      </div>

      {/* Form Tambah / Edit Pendidikan */}
      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.card}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#1e3a8a', fontWeight: 700 }}>
              {editingId ? 'Edit Data Riwayat Pendidikan' : 'Tambah Riwayat Pendidikan Baru'}
            </h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Mendukung Universitas, SMK, SMA, maupun Program Sertifikasi
            </span>
          </div>

          <div className={styles.formGrid}>
            {/* 1. Nama Institusi / Sekolah (Field Utama) */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Nama Sekolah / Universitas / Institusi <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: SMK Travina Prima atau Universitas Singaperbangsa Karawang"
                value={formData.institution}
                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                required
              />
            </div>

            {/* 2. Periode Tahun */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Periode Tahun <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: 2019 – 2022 atau 2020 – 2024"
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                required
              />
            </div>

            {/* 3. Gelar / Jurusan (Opsional - Bisa Kosong untuk SMK) */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Gelar / Jurusan (Opsional)
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Kosongkan jika SMK/SMA. Contoh: Sarjana Komputer (S.Kom) atau Teknik Komputer & Jaringan"
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
              />
            </div>

            {/* 4. Predikat / Nilai / IPK */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Predikat / IPK / Nilai Kelulusan <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: 87.83 atau GPA: 3.90 / 4.00 (Cum Laude)"
                value={formData.gpa}
                onChange={(e) => setFormData({ ...formData, gpa: e.target.value })}
                required
              />
            </div>

            {/* 5. Status Kelulusan (Badge Bawah) */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Status Kelulusan (Footer Badge)</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: Graduated with Honors, Lulus, atau Graduated"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              />
            </div>

            {/* 6. Fokus Keilmuan / Kejuruan */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>Fokus Keilmuan / Kompetensi Kejuruan (Opsional)</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: Networking, Graphic Designer, Digital Marketing"
                value={formData.focus}
                onChange={(e) => setFormData({ ...formData, focus: e.target.value })}
              />
            </div>

            {/* 7. Karya Akhir / Skripsi / Tugas Akhir (Opsional) */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>Karya Akhir / Skripsi / Tugas Akhir (Opsional)</label>
              <textarea
                className={styles.textarea}
                rows={2}
                placeholder="Kosongkan jika tidak ada (untuk SMK/SMA). Contoh: Rancang Bangun Sistem Informasi..."
                value={formData.thesis}
                onChange={(e) => setFormData({ ...formData, thesis: e.target.value })}
              />
            </div>

            {/* 8. Sertifikasi Terkait (Opsional) */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>Sertifikasi Terkait (Opsional)</label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: Junior Network Administrator, MSIB Batch 7..."
                value={formData.certification}
                onChange={(e) => setFormData({ ...formData, certification: e.target.value })}
              />
            </div>
          </div>

          <div className={styles.formFooter}>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={handleCloseForm}
              disabled={isSaving}
            >
              Batal
            </button>
            <button
              type="submit"
              className={styles.primaryBtn}
              disabled={isSaving}
            >
              {isSaving ? 'Menyimpan...' : editingId ? 'Perbarui Pendidikan' : 'Simpan Riwayat Pendidikan'}
            </button>
          </div>
        </form>
      )}

      {/* Tabel Data Riwayat Pendidikan */}
      <div className={styles.card}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '15px', color: '#1e3a8a', fontWeight: 700 }}>
            Daftar Kartu Pendidikan ({educations.length} Data)
          </h2>
        </div>

        {isLoading ? (
          <div style={{ padding: '30px', textAlign: 'center', color: '#64748b' }}>
            Memuat data pendidikan...
          </div>
        ) : educations.length === 0 ? (
          <div style={{ padding: '36px', textAlign: 'center', color: '#64748b' }}>
            Belum ada data pendidikan. Klik tombol &ldquo;Tambah Pendidikan&rdquo; di atas untuk menambahkan riwayat SMK atau Kuliah.
          </div>
        ) : (
          <div className={styles.tableResponsive}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Sekolah / Institusi</th>
                  <th>Periode</th>
                  <th>Nilai / IPK</th>
                  <th>Fokus Keilmuan</th>
                  <th>Skripsi / Proyek</th>
                  <th>Status</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {educations.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div style={{ fontWeight: 600, color: '#1e3a8a' }}>
                        {item.institution || item.degree}
                      </div>
                      {item.degree && item.institution && (
                        <div style={{ fontSize: '12px', color: '#64748b', marginTop: '2px' }}>
                          {item.degree}
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={`${styles.badge} ${styles.badgeBlue}`}>{item.period}</span>
                    </td>
                    <td>
                      <span className={`${styles.badge} ${styles.badgeGreen}`}>{item.gpa}</span>
                    </td>
                    <td style={{ maxWidth: '200px', fontSize: '12.5px' }}>{item.focus || '-'}</td>
                    <td style={{ maxWidth: '220px', fontSize: '12.5px' }}>{item.thesis || '-'}</td>
                    <td>
                      <span className={`${styles.badge} ${styles.badgeBlue}`}>{item.status}</span>
                    </td>
                    <td>
                      <div className={styles.actions} style={{ justifyContent: 'flex-end' }}>
                        {/* Tombol Edit */}
                        <button
                          type="button"
                          className={styles.actionBtn}
                          onClick={() => handleOpenEdit(item)}
                          title="Edit Pendidikan"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>

                        {/* Tombol Hapus */}
                        <button
                          type="button"
                          className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                          onClick={() => handleDelete(item.id)}
                          title="Hapus Pendidikan"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
