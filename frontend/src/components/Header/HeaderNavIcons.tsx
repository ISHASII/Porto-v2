import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import {
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  WhatsappIcon,
  EmailIcon,
} from '../icons/SocialIcons';
import styles from './Header.module.css';

/**
 * Sub-komponen HeaderNavIcons
 * Menampilkan 6 ikon navigasi/sosial di bar header kanan atas.
 */
export function HeaderNavIcons() {
  const { contact } = portfolioData;

  const navLinks = [
    {
      id: 'download',
      href: contact.resumePdf,
      title: 'Download Resume / CV',
      icon: <DownloadIcon size={20} />,
      download: 'Resume-Ilham-Saputra.pdf',
    },
    {
      id: 'github',
      href: contact.github,
      title: 'GitHub Profile',
      icon: <GithubIcon size={20} />,
      external: true,
    },
    {
      id: 'linkedin',
      href: contact.linkedin,
      title: 'LinkedIn Profile',
      icon: <LinkedinIcon size={20} />,
      external: true,
    },
    {
      id: 'instagram',
      href: contact.instagram,
      title: 'Instagram Profile',
      icon: <InstagramIcon size={20} />,
      external: true,
    },
    {
      id: 'whatsapp',
      href: contact.whatsappUrl,
      title: 'WhatsApp Direct Chat',
      icon: <WhatsappIcon size={20} />,
      external: true,
    },
    {
      id: 'email',
      href: `mailto:${contact.email}`,
      title: 'Send Email',
      icon: <EmailIcon size={20} />,
    },
  ];

  return (
    <div className={styles.sns}>
      <ul className={styles.snsList}>
        {navLinks.map((link) => (
          <li key={link.id} className={styles.snsItem}>
            <a
              href={link.href}
              download={link.download}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              title={link.title}
              aria-label={link.title}
            >
              {link.icon}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

