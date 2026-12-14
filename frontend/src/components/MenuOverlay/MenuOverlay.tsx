/**
 * @file MenuOverlay.tsx
 * @description Komponen layar penuh (fullscreen overlay) menu navigasi utama.
 * Memuat daftar rute situs resmi, tautan eksternal ke toko CD/merchandise,
 * serta animasi transisi bertahap (staggered delay).
 */

'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useArtist } from '../../context/ArtistContext';
import styles from './MenuOverlay.module.css';

interface MenuItem {
  name: string;
  nameJp?: string;
  href: string;
  external?: boolean;
}

const menuItems: MenuItem[] = [
  { name: 'TOP', nameJp: 'トップ', href: '#hero' },
  { name: 'ABOUT ME', nameJp: 'プロフィール', href: '#about' },
  { name: 'EDUCATION', nameJp: '学歴', href: '#education' },
  { name: 'TECH STACK', nameJp: 'スキル', href: '#tech' },
  { name: 'EXPERIENCE', nameJp: '経歴', href: '#experience' },
  { name: 'PROJECTS', nameJp: '制作実績', href: '#projects' },
  { name: 'CONTACT', nameJp: 'お問い合わせ', href: '#contact' },
];

/**
 * Komponen MenuOverlay
 * Menyajikan menu overlay responsif dengan keyboard navigation (Escape to close).
 */
export default function MenuOverlay() {
  const { isMenuOpen, setIsMenuOpen } = useArtist();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, setIsMenuOpen]);

  return (
    <div className={`${styles.menu} ${isMenuOpen ? styles.isOpen : ''}`}>
      <div className={styles.content}>
        <ul className={styles.list}>
          {menuItems.map((item, index) => (
            <li
              key={item.name}
              className={styles.item}
              style={{ transitionDelay: isMenuOpen ? `${0.15 + index * 0.05}s` : '0s' }}
            >
              {item.external ? (
                <a
                  className={styles.itemLink}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ) : (
                <a
                  className={styles.itemLink}
                  href={item.href}
                  onClick={(e) => {
                    setIsMenuOpen(false);
                    if (item.href.startsWith('#')) {
                      e.preventDefault();
                      const target = document.querySelector(item.href);
                      if (target) {
                        target.scrollIntoView({ behavior: 'smooth' });
                      }
                    }
                  }}
                >
                  {item.name}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
