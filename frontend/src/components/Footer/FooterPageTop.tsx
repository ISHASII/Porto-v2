import React from 'react';
import styles from './Footer.module.css';

interface FooterPageTopProps {
  onScrollToTop: () => void;
}

/**
 * Sub-komponen FooterPageTop
 * Widget maskot melompat interaktif di kanan bawah footer untuk scroll kembali ke paling atas halaman.
 */
export function FooterPageTop({ onScrollToTop }: FooterPageTopProps) {
  return (
    <div
      className={`${styles.pagetop} p-footer__pagetop js-pagetop`}
      onClick={onScrollToTop}
      title="PAGE TOP"
      role="button"
      tabIndex={0}
      aria-label="Scroll to top of page"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onScrollToTop();
        }
      }}
    >
      <div className={`${styles.pagetopChara} p-footer__pagetop-chara`}>
        <div className={`${styles.charaItem} p-in-item js-pagetop-chara`}>
          <img
            src="/assets/img/btn_pagetop_mascot.png"
            alt="Page Top Mascot"
          />
        </div>
      </div>
    </div>
  );
}

