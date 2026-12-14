'use client';

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../../config/api';
import styles from '../adminPages.module.css';

interface SkillItem {
  id: number;
  name: string;
  category_id?: number;
  category_key?: string;
  category?: string;
  description: string;
  sort_order?: number;
}

const categoryIdMap: Record<string, number> = {
  frontend: 1,
  backend: 2,
  database: 3,
  tools: 4,
};

const emptyForm = {
  name: '',
  category_key: 'frontend',
  description: '',
  sort_order: 1,
};

export default function AdminTechStackPage() {
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');

  // Form State: Tambah / Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  // Ambil data keahlian dari API
  const fetchSkills = async () => {
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');

    try {
      // 1. Coba fetch dari /api/admin/tech-categories (yang sudah memiliki items preloaded)
      const catRes = await fetch(`${API_BASE_URL}/api/admin/tech-categories`, {
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      if (catRes.ok) {
        const catJson = await catRes.json();
        if (catJson.success && Array.isArray(catJson.data) && catJson.data.length > 0) {
          const allItems: SkillItem[] = [];
          catJson.data.forEach((cat: { id: number; key: string; items?: SkillItem[] }) => {
            if (Array.isArray(cat.items)) {
              cat.items.forEach((item) => {
                allItems.push({
                  ...item,
                  category_id: item.category_id || cat.id,
                  category_key: item.category_key || cat.key,
                });
              });
            }
          });
          if (allItems.length > 0) {
            setSkills(allItems);
            return;
          }
        }
      }

      // 2. Coba fetch dari /api/admin/tech-items
      const res = await fetch(`${API_BASE_URL}/api/admin/tech-items`, {
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      if (res.ok) {
        const resJson = await res.json();
        if (resJson.success && Array.isArray(resJson.data) && resJson.data.length > 0) {
          setSkills(resJson.data);
          return;
        }
      }

      // 3. Fallback ke endpoint publik /api/portfolio jika belum login admin
      const pubRes = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`);
      if (pubRes.ok) {
        const pubJson = await pubRes.json();
        if (pubJson.success && Array.isArray(pubJson.data?.tech_categories)) {
          const allItems: SkillItem[] = [];
          pubJson.data.tech_categories.forEach((cat: { id: number; key: string; items?: SkillItem[] }) => {
            if (Array.isArray(cat.items)) {
              cat.items.forEach((item) => {
                allItems.push({
                  ...item,
                  category_id: item.category_id || cat.id,
                  category_key: item.category_key || cat.key,
                });
              });
            }
          });
          if (allItems.length > 0) {
            setSkills(allItems);
          }
        }
      }
    } catch (err) {
      console.error('Gagal mengambil data keahlian teknologi:', err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, []);

  // Buka Form Tambah
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setIsFormOpen(true);
  };

  // Buka Form Edit
  const handleOpenEdit = (item: SkillItem) => {
    setEditingId(item.id);
    setFormData({
      name: item.name || '',
      category_key: item.category_key || item.category || 'frontend',
      description: item.description || '',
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

  // Submit Simpan (Create / Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    const token = localStorage.getItem('admin_token');

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/admin/tech-items/${editingId}`
        : `${API_BASE_URL}/api/admin/tech-items`;

      const method = editingId ? 'PUT' : 'POST';

      const catKey = formData.category_key || 'frontend';
      const catId = categoryIdMap[catKey] || 1;

      const payload = {
        name: formData.name,
        category_id: catId,
        category_key: catKey,
        description: formData.description,
        sort_order: formData.sort_order || 1,
      };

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
          title: editingId ? 'Berhasil Diperbarui' : 'Berhasil Ditambahkan',
          text: editingId
            ? 'Teknologi telah berhasil diperbarui.'
            : 'Teknologi baru berhasil ditambahkan.',
          confirmButtonColor: '#1e3a8a',
        });
        handleCloseForm();
        fetchSkills();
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

  // Hapus Skill
  const handleDelete = async (id: number) => {
    const confirmRes = await Swal.fire({
      title: 'Hapus Teknologi Ini?',
      text: 'Keahlian ini akan dihapus secara permanen dari kartu website.',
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
      const res = await fetch(`${API_BASE_URL}/api/admin/tech-items/${id}`, {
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
          text: 'Teknologi telah berhasil dihapus.',
          confirmButtonColor: '#1e3a8a',
        });
        fetchSkills();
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

  // Filter List berdasarkan kategori
  const filteredSkills = filterCategory === 'all'
    ? skills
    : skills.filter((s) => (s.category_key || s.category) === filterCategory);

  return (
    <div>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className={styles.titleArea}>
          <h1 className={styles.pageTitle}>Section 4: Keahlian (Tech Stack)</h1>
          <p className={styles.pageSubtitle}>
            Kelola nama teknologi, kategori pengelompokan, dan deskripsi kemampuan yang tampil pada kartu Section 4.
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
              <span>Tambah Teknologi</span>
            </>
          )}
        </button>
      </div>

      {/* Form Tambah / Edit Teknologi */}
      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.card}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#1e3a8a', fontWeight: 700 }}>
              {editingId ? 'Edit Keahlian Teknologi' : 'Tambah Teknologi Baru'}
            </h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Data otomatis tersinkronisasi ke Section 4 (Live Website)
            </span>
          </div>

          <div className={styles.formGrid}>
            {/* 1. Nama Teknologi */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Nama Teknologi <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <input
                type="text"
                className={styles.input}
                placeholder="Contoh: Next.js & React 18, TypeScript, Golang, PostgreSQL"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            {/* 2. Kategori */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Kategori <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <select
                className={styles.select}
                value={formData.category_key}
                onChange={(e) => setFormData({ ...formData, category_key: e.target.value })}
                required
              >
                <option value="frontend">Frontend</option>
                <option value="backend">Backend</option>
                <option value="database">Database</option>
                <option value="tools">Tools &amp; DevOps</option>
              </select>
            </div>

            {/* 3. Deskripsi */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>
                Deskripsi Teknologi / Penggunaan <span style={{ color: '#ef4444' }}>*</span>
              </label>
              <textarea
                className={styles.textarea}
                rows={3}
                placeholder="Tuliskan ringkasan implementasi atau arsitektur yang digunakan. Contoh: SSR, Server Actions, App Router, dan arsitektur komponen modular performa tinggi."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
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
              {isSaving ? 'Menyimpan...' : editingId ? 'Perbarui Teknologi' : 'Simpan Teknologi'}
            </button>
          </div>
        </form>
      )}

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        {[
          { key: 'all', label: 'ALL SKILLS' },
          { key: 'frontend', label: 'FRONTEND' },
          { key: 'backend', label: 'BACKEND' },
          { key: 'database', label: 'DATABASE' },
          { key: 'tools', label: 'TOOLS & DEVOPS' },
        ].map((cat) => (
          <button
            key={cat.key}
            type="button"
            onClick={() => setFilterCategory(cat.key)}
            style={{
              padding: '7px 16px',
              borderRadius: '20px',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.04em',
              border: '1.5px solid',
              cursor: 'pointer',
              textTransform: 'uppercase',
              background: filterCategory === cat.key ? '#1e3a8a' : '#ffffff',
              color: filterCategory === cat.key ? '#ffffff' : '#64748b',
              borderColor: filterCategory === cat.key ? '#1e3a8a' : '#cbd5e1',
              boxShadow: filterCategory === cat.key ? '0 4px 12px rgba(30, 58, 138, 0.2)' : 'none',
              transition: 'all 0.2s ease',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Tabel Data Keahlian */}
      <div className={styles.card}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <h2 style={{ margin: 0, fontSize: '15px', color: '#1e3a8a', fontWeight: 700 }}>
            Daftar Keahlian ({filteredSkills.length} Teknologi)
          </h2>
        </div>

        {isLoading ? (
          <div style={{ padding: '30px', textAlign: 'center', color: '#64748b' }}>
            Memuat data keahlian teknologi...
          </div>
        ) : filteredSkills.length === 0 ? (
          <div style={{ padding: '36px', textAlign: 'center', color: '#64748b' }}>
            Belum ada teknologi pada kategori ini. Klik &ldquo;Tambah Teknologi&rdquo; di atas untuk menambahkan.
          </div>
        ) : (
          <div className={styles.tableResponsive}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th style={{ width: '22%' }}>Nama Teknologi</th>
                  <th style={{ width: '15%' }}>Kategori</th>
                  <th>Deskripsi</th>
                  <th style={{ textAlign: 'right', width: '12%' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredSkills.map((item) => {
                  const catKey = item.category_key || item.category || 'frontend';
                  return (
                    <tr key={item.id}>
                      <td style={{ fontWeight: 600, color: '#1e3a8a' }}>
                        {item.name}
                      </td>
                      <td>
                        <span className={`${styles.badge} ${styles.badgeBlue}`}>
                          {catKey.toUpperCase()}
                        </span>
                      </td>
                      <td style={{ fontSize: '13px', color: '#475569', lineHeight: 1.5 }}>
                        {item.description}
                      </td>
                      <td>
                        <div className={styles.actions} style={{ justifyContent: 'flex-end' }}>
                          {/* Tombol Edit */}
                          <button
                            type="button"
                            className={styles.actionBtn}
                            onClick={() => handleOpenEdit(item)}
                            title="Edit Teknologi"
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
                            title="Hapus Teknologi"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
