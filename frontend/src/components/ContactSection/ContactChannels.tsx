import React, { useState } from 'react';
import { portfolioData } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, WhatsappIcon, EmailIcon } from '../icons/SocialIcons';
import styles from './ContactSection.module.css';

/**
 * Sub-komponen ContactChannels (Kolom Kiri Contact)
 * Menampilkan kartu kontak langsung: Email dengan tombol salin, WhatsApp chat, dan tautan profil developer.
 */
export function ContactChannels() {
  const { contact } = portfolioData;
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      alert(`Email: ${contact.email}`);
    }
  };

  return (
    <div className={styles.infoCol}>
      <div>
        <h3 className={styles.infoHead}>{contact.headline}</h3>
        <p className={styles.infoSub}>{contact.subheadline}</p>
      </div>

      {/* Kartu Email Langsung */}
      <div className={styles.contactCard}>
        <div className={styles.cardHead}>
          <div className={styles.cardMeta}>
            <div className={styles.iconWrap}>
              <EmailIcon size={22} />
            </div>
            <div className={styles.cardTextGroup}>
              <span className={styles.cardLabel}>EMAIL RESMI</span>
              <span className={styles.cardValue}>{contact.email}</span>
            </div>
          </div>
          <span className={styles.heart}>✦</span>
        </div>

        <div className={styles.cardActions}>
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
            title="Salin alamat email ke clipboard"
          >
            <span>{copiedEmail ? 'Tersalin! ✓' : 'Salin Email'}</span>
          </button>

          <a
            href={`mailto:${contact.email}`}
            className={`${styles.actionBtn} ${styles.actionBtnSecondary}`}
            title="Buka langsung di aplikasi email"
          >
            <span>Buka Email ↗</span>
          </a>
        </div>
      </div>

      {/* Kartu WhatsApp Langsung */}
      <div className={styles.contactCard}>
        <div className={styles.cardHead}>
          <div className={styles.cardMeta}>
            <div className={styles.iconWrap}>
              <WhatsappIcon size={22} />
            </div>
            <div className={styles.cardTextGroup}>
              <span className={styles.cardLabel}>WHATSAPP CHAT</span>
              <span className={styles.cardValue}>{contact.whatsapp}</span>
            </div>
          </div>
          <span className={styles.heart}>✦</span>
        </div>

        <div className={styles.cardActions}>
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.actionBtn} ${styles.actionBtnPrimary}`}
            title="Buka chat WhatsApp langsung"
          >
            <span>Chat via WhatsApp ↗</span>
          </a>
        </div>
      </div>

      {/* Tautan Profil Profesional (GitHub & LinkedIn) */}
      <div className={styles.channelsGroup}>
        <a
          href={contact.github}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.channelPill}
          title="GitHub Profile"
        >
          <GithubIcon size={16} />
          <span>GitHub</span>
        </a>

        <a
          href={contact.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.channelPill}
          title="LinkedIn Profile"
        >
          <LinkedinIcon size={16} />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

