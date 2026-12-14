import React from 'react';
import { SakuraBloom } from '../icons/SakuraBloom';
import styles from './HeroKV.module.css';

const menuItems = [
  { name: 'TOP', href: '#hero' },
  { name: 'ABOUT', href: '#about' },
  { name: 'EDUCATION', href: '#education' },
  { name: 'TECH STACK', href: '#tech' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'CONTACT', href: '#contact' },
];

/**
 * Sub-komponen HeroSidebarMenu
 * Navigasi menu vertikal di kiri bawah Hero dengan ikon sakura mekar interaktif.
 */
export function HeroSidebarMenu() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const el = document.querySelector(href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.menu}>
      <ul className={styles.menuList}>
        {menuItems.map((item, index) => (
          <li
            key={item.name}
            className={styles.menuItem}
            style={{ '--item-index': index } as React.CSSProperties}
          >
            <a
              className={styles.menuLink}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
            >
              <span className={styles.sakuraIcon} aria-hidden="true">
                <SakuraBloom id={index} className={styles.sakuraSvg} />
              </span>
              <span className={styles.menuText}>{item.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

