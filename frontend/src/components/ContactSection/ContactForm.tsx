import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import styles from './ContactSection.module.css';

/**
 * Sub-komponen ContactForm (Kolom Kanan Contact)
 * Menangani input formulir pesan, validasi lokal, dan pengiriman otomatis via Mailto client.
 */
export function ContactForm() {
  const { developer, contact } = portfolioData;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Mohon lengkapi Nama, Email, dan Pesan terlebih dahulu.');
      return;
    }

    setIsSubmitting(true);

    const formattedSubject = `[Portfolio Contact] ${formData.subject || 'Diskusi Kolaborasi'}`;
    const formattedBody = `Halo ${developer.name},%0D%0A%0D%0ANama Pengirim: ${encodeURIComponent(formData.name)}%0D%0AEmail Pengirim: ${encodeURIComponent(formData.email)}%0D%0A%0D%0AIsi Pesan:%0D%0A${encodeURIComponent(formData.message)}%0D%0A%0D%0A---%0D%0ADikirim melalui Form Kontak Website Portofolio`;

    const mailtoLink = `mailto:${contact.email}?subject=${encodeURIComponent(formattedSubject)}&body=${formattedBody}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 6000);
    }, 400);
  };

  return (
    <div className={styles.formCol}>
      <div className={styles.cardHead}>
        <span className={styles.categoryTag}>MESSAGE FORM</span>
        <span className={styles.heart}>✦</span>
      </div>

      <h3 className={styles.formTitle}>Kirim Pesan Langsung</h3>
      <p className={styles.formDesc}>
        Isi formulir di bawah untuk mengirim pesan langsung ke email saya.
      </p>

      <form onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="form-name">
            <span>Nama Lengkap</span>
            <span className={styles.labelRequired}>*</span>
          </label>
          <input
            id="form-name"
            type="text"
            required
            placeholder="Nama Anda atau Perusahaan"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="form-email">
            <span>Alamat Email</span>
            <span className={styles.labelRequired}>*</span>
          </label>
          <input
            id="form-email"
            type="email"
            required
            placeholder="email.anda@domain.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="form-subject">
            <span>Subject / Perihal</span>
          </label>
          <input
            id="form-subject"
            type="text"
            placeholder="Contoh: Tawaran Proyek / Diskusi Kolaborasi"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            className={styles.input}
          />
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label} htmlFor="form-message">
            <span>Isi Pesan</span>
            <span className={styles.labelRequired}>*</span>
          </label>
          <textarea
            id="form-message"
            required
            rows={4}
            placeholder="Tuliskan rincian pesan, proyek, atau penawaran Anda..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className={styles.textarea}
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className={styles.submitBtn}
        >
          <span className={styles.btnIcon} aria-hidden="true">✦</span>
          <span className={styles.btnText}>
            {isSubmitting ? 'MENYIAPKAN PESAN...' : 'KIRIM PESAN'}
          </span>
          <span className={styles.btnIcon} aria-hidden="true">✦</span>
        </button>

        {submitted && (
          <div className={styles.alertSuccess}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M20 6L9 17l-5-5" />
            </svg>
            <span>Aplikasi email Anda sedang dibuka dengan pesan yang telah diformat! Terima kasih.</span>
          </div>
        )}
      </form>
    </div>
  );
}

