'use client';

import React, { useState, useEffect, useRef } from 'react';
import Swal from 'sweetalert2';
import { API_BASE_URL } from '../../../../config/api';
import { portfolioData } from '../../../../data/portfolioData';
import styles from '../adminPages.module.css';

interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  category: string;
  tagline: string;
  summary: string;
  thumbnail: string;
  demo_url: string;
  repo_url: string;
  youtube_id?: string;
  tags: string; // JSON serialized string array
  sort_order?: number;
}

interface TechItem {
  id: number | string;
  name: string;
  category_key?: string;
}

const emptyForm = {
  slug: '',
  title: '',
  category: '',
  tagline: '',
  summary: '',
  thumbnail: '/assets/img/kv/img_kv_cwhw_1.jpg',
  demo_url: '',
  repo_url: '',
  youtube_id: '',
  sort_order: 1,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [availableTechs, setAvailableTechs] = useState<TechItem[]>([]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [activeTechCategory, setActiveTechCategory] = useState<string>('all');
  const [customTagInput, setCustomTagInput] = useState<string>('');

  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  // Form State: Tambah / Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState(emptyForm);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Ambil daftar proyek dari backend API
  const fetchProjects = async () => {
    setIsLoading(true);
    const token = localStorage.getItem('admin_token');

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/projects`, {
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
      });

      if (res.ok) {
        const resJson = await res.json();
        if (resJson.success && Array.isArray(resJson.data)) {
          setProjects(resJson.data);
        }
      }
    } catch (err) {
      console.error('Gagal memuat proyek:', err);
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
    fetchProjects();
    fetchTechItems();
  }, []);

  // Filter keahlian berdasarkan kategori tab yang aktif
  const filteredAvailableTechs = availableTechs.filter((tech) => {
    if (activeTechCategory === 'all') return true;
    const cat = (tech.category_key || '').toLowerCase();
    return cat === activeTechCategory.toLowerCase();
  });

  // Toggle tag teknologi terpilih
  const handleToggleTag = (tagName: string) => {
    const trimmed = tagName.trim();
    if (!trimmed) return;

    if (selectedTags.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setSelectedTags(selectedTags.filter((t) => t.toLowerCase() !== trimmed.toLowerCase()));
    } else {
      setSelectedTags([...selectedTags, trimmed]);
    }
  };

  // Hapus salah satu tag terpilih
  const handleRemoveTag = (index: number) => {
    setSelectedTags(selectedTags.filter((_, i) => i !== index));
  };

  // Tambah tag kustom / manual
  const handleAddCustomTag = () => {
    const trimmed = customTagInput.trim();
    if (!trimmed) return;

    if (!selectedTags.some((t) => t.toLowerCase() === trimmed.toLowerCase())) {
      setSelectedTags([...selectedTags, trimmed]);
    }
    setCustomTagInput('');
  };

  // Upload file gambar thumbnail ke server
  const handleUploadImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      Swal.fire({
        icon: 'error',
        title: 'File Terlalu Besar',
        text: 'Ukuran file gambar maksimal 10MB.',
        confirmButtonColor: '#1e3a8a',
      });
      return;
    }

    setIsUploading(true);
    const token = localStorage.getItem('admin_token');
    const uploadData = new FormData();
    uploadData.append('file', file);

    try {
      const res = await fetch(`${API_BASE_URL}/api/admin/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token || ''}`,
        },
        body: uploadData,
      });

      const resJson = await res.json();
      if (res.ok && resJson.success) {
        setFormData({ ...formData, thumbnail: resJson.file_url });
        Swal.fire({
          icon: 'success',
          title: 'Gambar Terupload!',
          text: 'Thumbnail proyek berhasil diperbarui.',
          confirmButtonColor: '#1e3a8a',
          timer: 1500,
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Upload',
          text: resJson.error || 'Terjadi kesalahan saat mengunggah file.',
          confirmButtonColor: '#1e3a8a',
        });
      }
    } catch {
      Swal.fire({
        icon: 'error',
        title: 'Koneksi Gagal',
        text: 'Tidak dapat terhubung ke server upload.',
        confirmButtonColor: '#1e3a8a',
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  // Buka Form Tambah Baru
  const handleOpenAdd = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setSelectedTags([]);
    setCustomTagInput('');
    setIsFormOpen(true);
  };

  // Buka Form Edit
  const handleOpenEdit = (item: ProjectItem) => {
    setEditingId(item.id);

    // Parsing tags jika bentuknya JSON string array
    let tagsArr: string[] = [];
    if (item.tags) {
      try {
        const parsed = JSON.parse(item.tags);
        tagsArr = Array.isArray(parsed) ? parsed : [item.tags];
      } catch {
        tagsArr = item.tags.split(',').map((s) => s.trim()).filter(Boolean);
      }
    }

    setFormData({
      slug: item.slug || '',
      title: item.title || '',
      category: item.category || '',
      tagline: item.tagline || '',
      summary: item.summary || '',
      thumbnail: item.thumbnail || '/assets/img/kv/img_kv_cwhw_1.jpg',
      demo_url: item.demo_url || '',
      repo_url: item.repo_url || '',
      youtube_id: item.youtube_id || '',
      sort_order: item.sort_order || 1,
    });
    setSelectedTags(tagsArr);
    setCustomTagInput('');
    setIsFormOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Tutup Form
  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormData(emptyForm);
    setSelectedTags([]);
    setCustomTagInput('');
  };

  // Simpan Data (POST Tambah / PUT Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.category.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Formulir Belum Lengkap',
        text: 'Judul Proyek dan Kategori wajib diisi.',
        confirmButtonColor: '#1e3a8a',
      });
      return;
    }

    setIsSaving(true);
    const token = localStorage.getItem('admin_token');

    const payload = {
      slug: formData.slug.trim(),
      title: formData.title.trim(),
      category: formData.category.trim(),
      tagline: formData.tagline.trim(),
      summary: formData.summary.trim(),
      thumbnail: formData.thumbnail.trim(),
      demo_url: formData.demo_url.trim(),
      repo_url: formData.repo_url.trim(),
      youtube_id: formData.youtube_id.trim(),
      tags: JSON.stringify(selectedTags),
      sort_order: Number(formData.sort_order) || 1,
    };

    try {
      const url = editingId
        ? `${API_BASE_URL}/api/admin/projects/${editingId}`
        : `${API_BASE_URL}/api/admin/projects`;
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
            ? 'Karya proyek berhasil diperbarui dan tersinkronisasi ke Section Projects.'
            : 'Karya proyek baru berhasil ditambahkan dan tersinkronisasi ke Section Projects.',
          confirmButtonColor: '#1e3a8a',
          timer: 2000,
        });

        handleCloseForm();
        fetchProjects();
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Gagal Menyimpan',
          text: resJson.error || 'Terjadi kesalahan saat menyimpan data proyek.',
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

  // Hapus Data Proyek
  const handleDelete = async (id: number, title: string) => {
    const result = await Swal.fire({
      title: 'Hapus Karya Proyek?',
      text: `Apakah Anda yakin ingin menghapus proyek "${title}"?`,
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
        const res = await fetch(`${API_BASE_URL}/api/admin/projects/${id}`, {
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
            text: 'Proyek berhasil dihapus.',
            confirmButtonColor: '#1e3a8a',
            timer: 1800,
          });
          fetchProjects();
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Gagal Menghapus',
            text: resJson.error || 'Terjadi kesalahan saat menghapus proyek.',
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
          <h1 className={styles.pageTitle}>Section 6: Proyek (Showcase)</h1>
          <p className={styles.pageSubtitle}>
            Kelola karya portofolio, visual coverflow carousel, deskripsi, live demo, repositori GitHub, dan video preview.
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
              <span>Tambah Proyek</span>
            </>
          )}
        </button>
      </div>

      {/* Formulir Tambah / Edit */}
      {isFormOpen && (
        <form onSubmit={handleSubmit} className={styles.card} style={{ border: '1.5px solid #1e3a8a' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#1e3a8a', fontWeight: 700 }}>
              {editingId ? 'Edit Karya Proyek Showcase' : 'Tambah Karya Proyek Showcase Baru'}
            </h3>
            <span style={{ fontSize: '12px', color: '#64748b' }}>
              Data otomatis tersinkronisasi ke 3D Coverflow Section 6
            </span>
          </div>

          <div className={styles.formGrid}>
            {/* 1. Judul Proyek */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Judul Proyek *</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: CHiCO-Inspired Musical Portfolio"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            {/* 2. Kategori */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Kategori Proyek *</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: Creative Engineering / Fullstack Web App"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
            </div>

            {/* 3. Tagline Singkat */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Tagline Singkat (Sub-Judul)</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: J-Pop Themed Interactive Developer Portfolio"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
              />
            </div>

            {/* 4. Urutan Tampilan */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Urutan Tampilan Carousel (Sort Order)</label>
              <input
                type="number"
                className={styles.input}
                min="1"
                value={formData.sort_order}
                onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 1 })}
              />
            </div>

            {/* 5. Thumbnail Gambar Visual (Upload & URL) */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>Gambar Thumbnail Visual Proyek (Cover 3D Carousel)</label>
              <div className={styles.imageUploadContainer}>
                {/* Preview Image */}
                <img
                  src={formData.thumbnail || '/assets/img/kv/img_kv_cwhw_1.jpg'}
                  alt="Thumbnail Preview"
                  className={styles.imagePreviewThumb}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_cwhw_1.jpg';
                  }}
                />
                <div className={styles.imageUploadControls}>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="/assets/img/... atau https://..."
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      type="file"
                      ref={fileInputRef}
                      style={{ display: 'none' }}
                      accept="image/png,image/jpeg,image/webp,image/svg+xml"
                      onChange={handleUploadImage}
                    />
                    <button
                      type="button"
                      className={styles.secondaryBtn}
                      style={{ padding: '6px 14px', fontSize: '12px' }}
                      onClick={() => fileInputRef.current?.click()}
                      disabled={isUploading}
                    >
                      {isUploading ? 'Mengunggah...' : 'Pilih Gambar dari Komputer'}
                    </button>
                    <span style={{ fontSize: '11px', color: '#64748b', alignSelf: 'center' }}>
                      Format .jpg, .png, .webp (Maksimal 10MB)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Ringkasan & Deskripsi Proyek */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>Ringkasan & Spesifikasi Proyek (Summary)</label>
              <textarea
                className={styles.textarea}
                rows={3}
                placeholder="Portofolio kreatif performa tinggi 60 FPS dengan arsitektur dual-persona, audio-visual micro-interactions, dan 3D theater carousel."
                value={formData.summary}
                onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
              />
            </div>

            {/* 7. Tag Stack Teknologi (Multi-Add dari Tech Stack) */}
            <div className={`${styles.formGroup} ${styles.formGridFull}`}>
              <label className={styles.label}>
                Tag Stack Teknologi (Pilih dari Tech Stack atau Tambah Manual)
              </label>

              <div className={styles.techSelectorBox}>
                {/* Daftar Tag Terpilih */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155' }}>
                      Tag Teknologi Terpilih ({selectedTags.length})
                    </span>
                    {selectedTags.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedTags([])}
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
                    {selectedTags.length === 0 ? (
                      <span style={{ fontSize: '12px', color: '#94a3b8', fontStyle: 'italic' }}>
                        Belum ada tag yang dipilih. Klik keahlian di bawah untuk menambahkan.
                      </span>
                    ) : (
                      selectedTags.map((tag, idx) => (
                        <span key={idx} className={styles.selectedTagChip}>
                          <span>#{tag}</span>
                          <button
                            type="button"
                            className={styles.selectedTagRemove}
                            onClick={() => handleRemoveTag(idx)}
                            title={`Hapus ${tag}`}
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

                {/* Pilih Cepat dari Tech Stack */}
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
                    {filteredAvailableTechs.map((tech) => {
                      const isSelected = selectedTags.some((t) => t.toLowerCase() === tech.name.toLowerCase());
                      return (
                        <button
                          key={tech.id}
                          type="button"
                          className={`${styles.techChipOption} ${isSelected ? styles.techChipSelected : ''}`}
                          onClick={() => handleToggleTag(tech.name)}
                          title={isSelected ? `Batal pilih ${tech.name}` : `Pilih ${tech.name}`}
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
                    })}
                  </div>
                </div>

                {/* Tambah Tag Kustom */}
                <div style={{ paddingTop: '8px', borderTop: '1px solid #e2e8f0' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155', display: 'block', marginBottom: '6px' }}>
                    Tambah Tag Kustom / Lainnya:
                  </span>
                  <div className={styles.customTechRow}>
                    <input
                      type="text"
                      className={styles.customTechInput}
                      placeholder="Ketik tag tambahan (contoh: Stripe, Redis, WebSockets)..."
                      value={customTagInput}
                      onChange={(e) => setCustomTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddCustomTag();
                        }
                      }}
                    />
                    <button
                      type="button"
                      className={styles.customTechAddBtn}
                      onClick={handleAddCustomTag}
                    >
                      + Tambah Tag
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 8. URL Live Demo */}
            <div className={styles.formGroup}>
              <label className={styles.label}>URL Live Demo (Tombol LIVE DEMO)</label>
              <input
                type="url"
                className={styles.input}
                placeholder="https://..."
                value={formData.demo_url}
                onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
              />
            </div>

            {/* 9. URL GitHub Repo */}
            <div className={styles.formGroup}>
              <label className={styles.label}>URL Repositori GitHub (Tombol SOURCE CODE)</label>
              <input
                type="url"
                className={styles.input}
                placeholder="https://github.com/username/project"
                value={formData.repo_url}
                onChange={(e) => setFormData({ ...formData, repo_url: e.target.value })}
              />
            </div>

            {/* 10. YouTube Video ID */}
            <div className={styles.formGroup}>
              <label className={styles.label}>YouTube Video ID (Tombol WATCH VIDEO PREVIEW)</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: F2o_K0e_UuE"
                value={formData.youtube_id}
                onChange={(e) => setFormData({ ...formData, youtube_id: e.target.value })}
              />
              <span style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                Jika diisi, pengunjung dapat menonton video demo proyek via modal player interaktif.
              </span>
            </div>

            {/* 11. Slug URL */}
            <div className={styles.formGroup}>
              <label className={styles.label}>Slug URL (Opsional / Otomatis)</label>
              <input
                type="text"
                className={styles.input}
                placeholder="contoh: portfolio-music"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              />
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '24px' }}>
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
              {isSaving ? 'Menyimpan...' : editingId ? 'Simpan Perubahan' : 'Simpan Proyek Baru'}
            </button>
          </div>
        </form>
      )}

      {/* Tabel Daftar Proyek */}
      <div className={styles.card}>
        <div style={{ marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '15px', color: '#1e293b', fontWeight: 600 }}>
            Daftar Karya Proyek ({projects.length} Entri)
          </h3>
          {isLoading && <span style={{ fontSize: '12px', color: '#64748b' }}>Memuat data...</span>}
        </div>

        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th style={{ width: '40px' }}>No</th>
                <th style={{ width: '90px' }}>Visual</th>
                <th>Judul Proyek</th>
                <th>Kategori</th>
                <th>Tautan Aksi</th>
                <th>Tags Teknologi</th>
                <th style={{ textAlign: 'right', width: '100px' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={7} style={{ textAlign: 'center', padding: '36px', color: '#94a3b8' }}>
                    {isLoading
                      ? 'Sedang memuat data dari database...'
                      : 'Belum ada data karya proyek. Klik "Tambah Proyek" untuk membuat karya pertama.'}
                  </td>
                </tr>
              ) : (
                projects.map((item, idx) => {
                  let tagsArr: string[] = [];
                  if (item.tags) {
                    try {
                      const parsed = JSON.parse(item.tags);
                      tagsArr = Array.isArray(parsed) ? parsed : [item.tags];
                    } catch {
                      tagsArr = item.tags.split(',').map((s) => s.trim()).filter(Boolean);
                    }
                  }

                  return (
                    <tr key={item.id}>
                      <td style={{ color: '#64748b', fontWeight: 600 }}>{idx + 1}</td>
                      <td>
                        <img
                          src={item.thumbnail || '/assets/img/kv/img_kv_cwhw_1.jpg'}
                          alt={item.title}
                          style={{
                            width: '70px',
                            height: '45px',
                            borderRadius: '6px',
                            objectFit: 'cover',
                            border: '1px solid #cbd5e1',
                          }}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = '/assets/img/kv/img_kv_cwhw_1.jpg';
                          }}
                        />
                      </td>
                      <td>
                        <div style={{ fontWeight: 600, color: '#1e3a8a' }}>{item.title}</div>
                        {item.tagline && (
                          <div style={{ fontSize: '11.5px', color: '#64748b', marginTop: '2px' }}>
                            {item.tagline}
                          </div>
                        )}
                      </td>
                      <td>
                        <span className={`${styles.badge} ${styles.badgeBlue}`}>{item.category}</span>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {item.demo_url && (
                            <a
                              href={item.demo_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`${styles.badge} ${styles.badgeGreen}`}
                              title="Live Demo"
                            >
                              Demo
                            </a>
                          )}
                          {item.repo_url && (
                            <a
                              href={item.repo_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`${styles.badge} ${styles.badgeBlue}`}
                              title="GitHub Repo"
                            >
                              GitHub
                            </a>
                          )}
                          {item.youtube_id && (
                            <span className={`${styles.badge} ${styles.badgeGray}`} title={`YouTube: ${item.youtube_id}`}>
                              Video
                            </span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap', maxWidth: '240px' }}>
                          {tagsArr.slice(0, 3).map((t, tIdx) => (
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
                              #{t}
                            </span>
                          ))}
                          {tagsArr.length > 3 && (
                            <span style={{ fontSize: '10px', color: '#64748b', alignSelf: 'center' }}>
                              +{tagsArr.length - 3}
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
                            title="Edit Proyek"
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
                            onClick={() => handleDelete(item.id, item.title)}
                            title="Hapus Proyek"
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
