import React from 'react';
import { portfolioData } from '../../data/portfolioData';
import { GithubIcon, LinkedinIcon, InstagramIcon, WhatsappIcon, EmailIcon } from '../icons/SocialIcons';
import styles from './Footer.module.css';

/**
 * Sub-komponen FooterConnect
 * Menampilkan blok CONNECT di kiri bawah (5 ikon media sosial + hak cipta developer).
 */
export function FooterConnect() {
  const { developer, contact } = portfolioData;

  const socialLinks = [
    {
      name: 'GitHub',
      href: contact.github,
      icon: <GithubIcon size={20} />,
      title: 'GitHub Profile',
      external: true,
    },
    {
      name: 'LinkedIn',
      href: contact.linkedin,
      icon: <LinkedinIcon size={20} />,
      title: 'LinkedIn Profile',
      external: true,
    },
    {
      name: 'Instagram',
      href: contact.instagram,
      icon: <InstagramIcon size={20} />,
      title: 'Instagram Profile',
      external: true,
    },
    {
      name: 'WhatsApp',
      href: contact.whatsappUrl,
      icon: <WhatsappIcon size={20} />,
      title: 'WhatsApp Direct Chat',
      external: true,
    },
    {
      name: 'Email',
      href: `mailto:${contact.email}`,
      icon: <EmailIcon size={20} />,
      title: 'Send Email',
      external: false,
    },
  ];

  return (
    <div className={styles.connectWrap}>
      <div className={`${styles.sns} p-footer__sns`}>
        <div className={`${styles.snsHead} p-footer__sns-head`}>CONNECT</div>
        <ul className={`${styles.snsList} p-footer__sns-list`}>
          {socialLinks.map((item) => (
            <li key={item.name} className={`${styles.snsListItem} p-footer__sns-list-item`}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                title={item.title}
                aria-label={item.name}
              >
                {item.icon}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Hak Cipta Developer */}
      <div className={`${styles.copy} p-footer__copy`}>
        <small>© 2026 {developer.name}. All rights reserved.</small>
      </div>
    </div>
  );
}

