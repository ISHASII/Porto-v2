'use client';

import React, { useState } from 'react';
import styles from '../adminPages.module.css';

interface MessageItem {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  date: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: 1,
      name: 'Budi Pratama (Recruiter)',
      email: 'budi.recruiter@example.com',
      subject: 'Peluang Kerja Sama Fullstack Engineer',
      message: 'Halo Ilham, saya melihat portofolio Anda dan sangat terkesan dengan desain serta implementasi Next.js dan backend Golang-nya. Apakah Anda terbuka untuk jadwal wawancara teknis?',
      isRead: false,
      date: '09 Nov 2026',
    },
  ]);

  const [selectedMessage, setSelectedMessage] = useState<MessageItem | null>(null);

  const toggleRead = (id: number) => {
    setMessages(
      messages.map((m) => (m.id === id ? { ...m, isRead: !m.isRead } : m))
    );
  };

  const handleDelete = (id: number) => {
    if (confirm('Hapus pesan ini dari inbox?')) {
      setMessages(messages.filter((m) => m.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div className={styles.titleArea}>
          <h1 className={styles.pageTitle}>Pesan Masuk (Inbox Kontak)</h1>
          <p className={styles.pageSubtitle}>Daftar pesan dan tawaran kerja sama yang dikirimkan pengunjung melalui formulir kontak web.</p>
        </div>
      </div>

      {selectedMessage && (
        <div className={styles.card} style={{ borderLeft: '4px solid #1e3a8a', background: '#f8fafc' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: '#1e3a8a', fontWeight: 700 }}>
              {selectedMessage.subject}
            </h3>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => setSelectedMessage(null)}
              style={{ padding: '4px 10px', fontSize: '12px' }}
            >
              Tutup Pesan
            </button>
          </div>
          <p style={{ margin: '0 0 6px 0', fontSize: '13px', color: '#475569' }}>
            <strong>Pengirim:</strong> {selectedMessage.name} (<a href={`mailto:${selectedMessage.email}`} style={{ color: '#1e3a8a' }}>{selectedMessage.email}</a>) · <span style={{ color: '#94a3b8' }}>{selectedMessage.date}</span>
          </p>
          <div style={{ marginTop: '12px', padding: '14px', background: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px', lineHeight: 1.6, color: '#1e293b' }}>
            {selectedMessage.message}
          </div>
        </div>
      )}

      <div className={styles.card}>
        <div className={styles.tableResponsive}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Status</th>
                <th>Pengirim</th>
                <th>Email</th>
                <th>Subjek Pesan</th>
                <th>Tanggal</th>
                <th style={{ textAlign: 'right' }}>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {messages.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: '32px', color: '#94a3b8' }}>
                    Belum ada pesan masuk di inbox.
                  </td>
                </tr>
              ) : (
                messages.map((item) => (
                  <tr key={item.id} style={{ background: item.isRead ? 'transparent' : '#f0fdf4' }}>
                    <td>
                      {item.isRead ? (
                        <span className={`${styles.badge} ${styles.badgeGray}`}>Dibaca</span>
                      ) : (
                        <span className={`${styles.badge} ${styles.badgeGreen}`}>Baru</span>
                      )}
                    </td>
                    <td style={{ fontWeight: item.isRead ? 400 : 700 }}>{item.name}</td>
                    <td>{item.email}</td>
                    <td style={{ fontWeight: item.isRead ? 400 : 600 }}>{item.subject}</td>
                    <td>{item.date}</td>
                    <td>
                      <div className={styles.actions} style={{ justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className={styles.actionBtn}
                          onClick={() => {
                            setSelectedMessage(item);
                            if (!item.isRead) toggleRead(item.id);
                          }}
                          title="Baca Pesan"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                            <circle cx="12" cy="12" r="3" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          className={`${styles.actionBtn} ${styles.actionBtnDelete}`}
                          onClick={() => handleDelete(item.id)}
                          title="Hapus Pesan"
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="3 6 5 6 21 6" />
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

