'use client';

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../../config/api';
import { portfolioData } from '../../../../data/portfolioData';
import styles from '../adminPages.module.css';

interface ExperienceItem {
  id: number;
  company: string;
  role: string;
  period: string;
  type: string;
  location: string;
  summary?: string;
  responsibilities: string; // JSON string atau newline string
  technologies: string;     // JSON string atau comma string
  sort_order?: number;
}

interface TechItem {
  id: number | string;
  name: string;
  category_key?: string;
}

const emptyForm = {
  company: '',
  role: '',
  period: '',
  type: 'Full-time / Hybrid',
  location: '',
  summary: '',
  responsibilities: '', // text area baris per baris
  sort_order: 1,
};

export default function AdminExperiencePage() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [availableTechs, setAvailableTechs] = useState<TechItem[]>([]);
  const [selectedTechs, setSelectedTechs] = useState<string[]>([]);
  const [activeTechCategory, setActiveTechCategory] = useState<string>('all');
  const [customTechInput, setCustomTechInput] = useState<string>('');

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Form State: Tambah / Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  // Ambil daftar riwayat pengalaman kerja dari backend API
  const fetchExperiences = async () => {
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/experiences`, {
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      if (res.ok) {
        const resJson = await res.json();
        if (resJson.success && Array.isArray(resJson.data)) {
          setExperiences(resJson.data);
        }
      }
    } catch (err) {
      console.error('Gagal memuat riwayat pengalaman:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Ambil daftar item teknologi dari Section 4 (Tech Stack)
  const fetchTechItems = async () => {
    const token = localStorage.getItem('admin_token');

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/tech-items`, {
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      if (res.ok) {
        const resJson = await res.json();
        if (resJson.success && Array.isArray(resJson.data) && resJson.data.length > 0) {
          setAvailableTechs(resJson.data);
          return;
        }
      }
    } catch (err) {
      console.error('Gagal memuat item teknologi dari database:', err);
    }

    // Fallback jika API belum memuat data
    if (portfolioData.techStack && portfolioData.techStack.length > 0) {
      setAvailableTechs(
        portfolioData.techStack.map((t) => ({
          id: t.id,
          name: t.name,
          category_key: t.category,
        }))
      );
    }
  };

  useEffect(() => {
    fetchExperiences();
    fetchTechItems();
  }, []);

  // Filter keahlian berdasarkan kategori tab yang aktif
  const filteredAvailableTechs = availableTechs.filter((tech) => {
    if (activeTechCategory === 'all') return true;
    const cat = (tech.category_key || '').toLowerCase();
    return cat === activeTechCategory.toLowerCase();
  });

  // Toggle pilihan teknologi dari daftar Tech Stack
  const handleToggleTech = (techName: string) => {
    const trimmed = techName.trim();
    if (!trimmed) return;

    if (selectedTechs.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setSelectedTechs(selectedTechs.filter((t) => t.toLowerCase() !== trimmed.toLowerCase()));
    } else {
      setSelectedTechs([...selectedTechs, trimmed]);
    }
  };

  // Hapus salah satu teknologi terpilih
  const handleRemoveTech = (index: number) => {
    setSelectedTechs(selectedTechs.filter((_, i) => i !== index));
  };

  // Tambah teknologi kustom / manual
  const handleAddCustomTech = () => {
    const trimmed = customTechInput.trim();
    if (!trimmed) return;

    // Cek apakah sudah ada (hindari duplikasi)
    if (!selectedTechs.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setSelectedTechs([...selectedTechs, trimmed]);
    }
    setCustomTechInput('');
  };

  // Buka Form Tambah Baru
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setSelectedTechs([]);
    setCustomTechInput('');
    setIsFormOpen(true);
  };

  // Buka Form Edit
  const handleOpenEdit = (item: ExperienceItem) => {
    setEditingId(item.id);

    // Parsing responsibilities jika bentuknya JSON string array
    let respText = '';
    if (item.responsibilities) {
      try {
        const parsed = JSON.parse(item.responsibilities);
        if (Array.isArray(parsed)) {
          respText = parsed.join('\n');
        } else {
          respText = item.responsibilities;
        }
      } catch {
        respText = item.responsibilities;
      }
    }

    // Parsing technologies jika bentuknya JSON string array
    let techArr: string[] = [];
    if (item.technologies) {
      try {
        const parsed = JSON.parse(item.technologies);
        if (Array.isArray(parsed)) {
          techArr = parsed;
        } else {
          techArr = [item.technologies];
        }
      } catch {
        techArr = item.technologies
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
      }
    }

    setFormData({
      company: item.company || '',
      role: item.role || '',
      period: item.period || '',
      type: item.type || '',
      location: item.location || '',
      summary: item.summary || '',
      responsibilities: respText,
      sort_order: item.sort_order || 1,
    });
    setSelectedTechs(techArr);
    setCustomTechInput('');
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tutup Form
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData(emptyForm);
    setSelectedTechs([]);
    setCustomTechInput('');
  };

  // Simpan Data (POST Tambah / PUT Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.role.trim() || !formData.period.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Formulir Belum Lengkap',
        text: 'Nama Perusahaan, Peran / Jabatan, dan Periode wajib diisi.',
        confirmButtonColor: '#1e3a8a',
      });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('admin_token');

    // Ubah responsibilities (1 per baris) menjadi JSON string array
    const respArray = formData.responsibilities
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const respJson = JSON.stringify(respArray);

    // Simpan selectedTechs sebagai JSON string array
    const techJson = JSON.stringify(selectedTechs);

    const payload = {
      company: formData.company.trim(),
      role: formData.role.trim(),
      period: formData.period.trim(),
      type: formData.type.trim(),
      location: formData.location.trim(),
      summary: formData.summary.trim(),
      responsibilities: respJson,
      technologies: techJson,
      sort_order: Number(formData.sort_order) || 1,
    };

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/admin/experiences/${editingId}`
        : `${API_BASE_URL}/api/admin/experiences`;
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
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
          title: editingId ? 'Berhasil Diperbarui!' : 'Berhasil Ditambahkan!',
          text: editingId
            ? 'Data riwayat karier berhasil diperbarui dan tersinkronisasi ke landing page.'
            : 'Riwayat karier baru berhasil ditambahkan dan tersinkronisasi ke landing page.',
          confirmButtonColor: '#1e3a8a',
          timer: 2000,
        });

        handleCloseForm();
        fetchExperiences();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Menyimpan',
          text: resJson.error || 'Terjadi kesalahan saat menyimpan data pengalaman.',
          confirmButtonColor: '#1e3a8a',
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Koneksi Gagal',
        text: 'Tidak dapat terhubung ke server backend Golang.',
        confirmButtonColor: '#1e3a8a',
      });
    } finally {
      setIsSaving(false);
    }
  };

  // Hapus Data
  const handleDelete = async (id: number, companyName: string) => {
    const result = await Swal.fire({
      title: 'Hapus Riwayat Karier?',
      text: `Apakah Anda yakin ingin menghapus pengalaman di "${companyName}"?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'Ya, Hapus',
      cancelButtonText: 'Batal',
    });

    if (result.isConfirmed) {
      const token = localStorage.getItem('admin_token');

      try {
        const res = await fetch(`${API_BASE_URL}/api/admin/experiences/${id}`, {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token || ''}`,
          },
        });

        const resJson = await res.json();

        if (res.ok && resJson.success) {
          Swal.fire({
            icon: 'success',
            title: 'Terhapus!',
            text: 'Data riwayat karier berhasil dihapus.',
            confirmButtonColor: '#1e3a8a',
            timer: 1800,
          });
          fetchExperiences();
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
          title: 'Koneksi Gagal',
          text: 'Tidak dapat terhubung ke server backend.',
          confirmButtonColor: '#1e3a8a',
        });
      }
    }
  };

  return (
    <div>
      {/* Header Halaman */}
      <div className={styles.pageHeader}>
        <div className={styles.titleArea}>
          <h1 className={styles.pageTitle}>Section 5: Pengalaman (Experience)</h1>
          <p className={styles.pageSubtitle}>
            Kelola rekam jejak karier, perusahaan, peran, bullet tanggung jawab, dan tag teknologi yang tampil di Section 5.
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
              <span>Tambah Pengalaman</span>
            </>
          )}
        </button>
      </div>

      {/* Formulir Tambah / Edit */}
      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.card} style={{ border: '1.5px solid #1e3a8a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#1e3a8a', fontWeight: 700 }}>
              {editingId ? 'Edit Riwayat Pengalaman Karier' : 'Tambah Riwayat Pengalaman Karier Baru'}
            </h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Data otomatis tersinkronisasi ke Section 5 (Live Website)
            </span>
          </div>

          <div className={styles.formGrid}>
            {/* 1. Nama Perusahaan / Studio */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Nama Perusahaan / Studio *</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: Tech Solutions Studio / PT Nama Perusahaan"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />
            </div>

            {/* 2. Peran / Posisi Pekerjaan */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Peran / Posisi Pekerjaan *</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: Fullstack Software Engineer / Frontend Developer"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                required
              />
            </div>

            {/* 3. Tipe Kontrak */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Tipe Kontrak / Kerja</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: Full-time / Hybrid, Internship, Freelance"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
              />
            </div>

            {/* 4. Periode Tanggal */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Periode Tanggal *</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: Januari 2023 – Sekarang / 2022 – 2023"
                value={formData.period}
                onChange={(e) => setFormData({ ...formData, period: e.target.value })}
                required
              />
            </div>

            {/* 5. Lokasi */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Lokasi Pekerjaan</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: Jakarta, Indonesia / Remote"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>

            {/* 6. Urutan Tampilan */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Urutan Tampilan (Sort Order)</label>
              <input
                type="number"
                className={styles.input}
                min="1"
                value={formData.sort_order}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 1 })}
              />
            </div>

            {/* 7. Tanggung Jawab & Pencapaian (Textarea) */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>
                Poin Tanggung Jawab & Pencapaian (1 baris per poin)
              </label>
              <textarea
                className={styles.textarea}
                rows={4}
                placeholder={`Mengembangkan 8+ modul web interaktif dengan Next.js App Router dan TypeScript, mempercepat load time sebesar 42%.\nMengimplementasikan sistem desain berbasis komponen atomik dengan CSS Modules dan Tailwind CSS.\nMengintegrasikan pipeline CI/CD otomatis serta containerization Docker untuk deployment tanpa downtime.`}
                value={formData.responsibilities}
                onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
              />
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                Tip: Tekan Enter untuk membuat poin baru. Setiap baris akan otomatis ditampilkan dengan bullet nada musik ♪ di landing page.
              </span>
            </div>

            {/* 8. Teknologi yang Digunakan (Multi-Add dari Tech Stack) */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>
                Teknologi yang Digunakan (Pilih dari Tech Stack atau Tambah Manual)
              </label>

              <div className={styles.techSelectorBox}>
                {/* Bagian A: Daftar Tag Teknologi Terpilih */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                      Teknologi Terpilih ({selectedTechs.length})
                    </span>
                    {selectedTechs.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedTechs([])}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#dc2626',
                          fontSize: '11.5px',
                          cursor: 'pointer',
                          fontWeight: 600,
                          padding: '2px 6px',
                        }}
                      >
                        Reset / Hapus Semua
                      </button>
                    )}
                  </div>

                  <div className={styles.selectedTagsList}>
                    {selectedTechs.length === 0 ? (
                      <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic' }}>
                        Belum ada teknologi yang dipilih. Klik keahlian di bawah atau ketik manual untuk menambahkan.
                      </span>
                    ) : (
                      selectedTechs.map((tech, idx) => (
                        <span key={idx} className={styles.selectedTagChip}>
                          <span>{tech}</span>
                          <button
                            type="button"
                            className={styles.selectedTagRemove}
                            onClick={() => handleRemoveTech(idx)}
                            title={`Hapus ${tech}`}
                          >
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                              <line x1="18" y1="6" x2="6" y2="18" />
                              <line x1="6" y1="6" x2="18" y2="18" />
                            </svg>
                          </button>
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Bagian B: Pilih dari Tech Stack (Section 4) */}
                <div className={styles.techPickerWrap}>
                  <div className={styles.techPickerHeader}>
                    <span>Pilih Cepat dari Tech Stack (Section 4):</span>
                    <div className={styles.techFilterTabs}>
                      {[
                        { key: 'all', label: 'Semua' },
                        { key: 'frontend', label: 'Frontend' },
                        { key: 'backend', label: 'Backend' },
                        { key: 'database', label: 'Database' },
                        { key: 'tools', label: 'Tools' },
                      ].map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          className={`${styles.techFilterTab} ${activeTechCategory === tab.key ? styles.techFilterTabActive : ''}`}
                          onClick={() => setActiveTechCategory(tab.key)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className={styles.techChipsGrid}>
                    {filteredAvailableTechs.length === 0 ? (
                      <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic', padding: '6px 0' }}>
                        Tidak ada item pada kategori ini.
                      </span>
                    ) : (
                      filteredAvailableTechs.map((tech) => {
                        const isSelected = selectedTechs.some((t) => t.toLowerCase() === tech.name.toLowerCase());
                        return (
                          <button
                            key={tech.id}
                            type="button"
                            className={`${styles.techChipOption} ${isSelected ? styles.techChipSelected : ''}`}
                            onClick={() => handleToggleTech(tech.name)}
                            title={isSelected ? `Klik untuk membatalkan ${tech.name}` : `Klik untuk menambahkan ${tech.name}`}
                          >
                            {isSelected ? (
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12" />
                              </svg>
                            ) : (
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="5" x2="12" y2="19" />
                                <line x1="5" y1="12" x2="19" y2="12" />
                              </svg>
                            )}
                            <span>{tech.name}</span>
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Bagian C: Tambah Teknologi Kustom / Manual */}
                <div style={{ paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                    Tambah Teknologi Kustom / Lainnya:
                  </span>
                  <div className={styles.customTechRow}>
                    <input
                      type="text"
                      className={styles.customTechInput}
                      placeholder="Ketik nama teknologi (contoh: GraphQL, Redis, AWS S3)..."
                      value={customTechInput}
                      onChange={(e) => setCustomTechInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomTech();
                        }
                      }}
                    />
                    <button
                      type="button"
                      className={styles.customTechAddBtn}
                      onClick={handleAddCustomTech}
                    >
                      + Tambah ke Daftar
                    </button>
                  </div>
                </div>
              </div>
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                Tip: Seluruh teknologi yang dipilih di atas akan otomatis tampil sebagai tag kapsul di bawah kartu pengalaman pada landing page.
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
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
              {isSaving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Pengalaman Baru'}
            </button>
          </div>
        </form>
      )}

      {/* Tabel Daftar Pengalaman */}
      <div className={styles.card}>
        <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '15px', color: '#1e293b', fontWeight: 600 }}>
            Daftar Pengalaman ({experiences.length} Entri)
          </h3>
          {isLoading && <span style={{ fontSize: '12px', color: '#64748b' }}>Memuat data...</span>}
        </div>

        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '40px' }}>No</th>
                <th>Perusahaan</th>
                <th>Peran / Jabatan</th>
                <th>Periode</th>
                <th>Tipe Kontrak</th>
                <th>Lokasi</th>
                <th>Teknologi</th>
                <th style={{ textAlign: 'right', width: '100px' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {experiences.length === 0 ? (
                <tr>
                  <td colSpan={8} style={{ textAlign: 'center', padding: '36px', color: '#94a3b8' }}>
                    {isLoading
                      ? 'Sedang memuat data dari database...'
                      : 'Belum ada data pengalaman kerja. Klik "Tambah Pengalaman" untuk membuat data pertama.'}
                  </td>
                </tr>
              ) : (
                experiences.map((item, idx) => {
                  // Format tags
                  let techTags: string[] = [];
                  if (item.technologies) {
                    try {
                      const parsed = JSON.parse(item.technologies);
                      techTags = Array.isArray(parsed) ? parsed : [item.technologies];
                    } catch {
                      techTags = item.technologies.split(',').map((s) => s.trim()).filter(Boolean);
                    }
                  }

                  return (
                    <tr key={item.id}>
                      <td style={{ color: '#64748b', fontWeight: 600 }}>{idx + 1}</td>
                      <td style={{ fontWeight: 600, color: '#1e3a8a' }}>{item.company}</td>
                      <td>{item.role}</td>
                      <td>
                        <span style={{ fontSize: '12.5px', color: '#475569' }}>{item.period}</span>
                      </td>
                      <td>
                        <span className={`${styles.badge} ${styles.badgeBlue}`}>
                          {item.type || 'Full-time'}
                        </span>
                      </td>
                      <td style={{ fontSize: '12.5px', color: '#64748b' }}>{item.location || '-'}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', maxWidth: '240px' }}>
                          {techTags.slice(0, 3).map((t, tIdx) => (
                            <span
                              key={tIdx}
                              style={{
                                fontSize: '10.5px',
                                background: '#f1f5f9',
                                border: '1px solid #cbd5e1',
                                padding: '1px 6px',
                                borderRadius: '4px',
                                color: '#334155',
                              }}
                            >
                              {t}
                            </span>
                          ))}
                          {techTags.length > 3 && (
                            <span style={{ fontSize: '10px', color: '#64748b', alignSelf: 'center' }}>
                              +{techTags.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className={styles.actions} style={{ justifyContent: 'flex-end' }}>
                          {/* Tombol Edit */}
                          <button
                            type="button"
                            className={styles.actionBtn}
                            onClick={() => handleOpenEdit(item)}
                            title="Edit Pengalaman"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                          </button>

                          {/* Tombol Hapus */}
                          <button
                            type="button"
                            className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                            onClick={() => handleDelete(item.id, item.company)}
                            title="Hapus Pengalaman"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
