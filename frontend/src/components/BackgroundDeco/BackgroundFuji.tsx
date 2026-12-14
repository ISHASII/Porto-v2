import React from 'react';
import styles from './BackgroundDeco.module.css';

export function BackgroundFuji() {
  return (
    <div className={styles.fuji}>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 560" className={styles.fujiSvg} aria-hidden="true">
        <defs>
          <linearGradient id="fuji_body_grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.55" />
            <stop offset="35%" stopColor="#93c5fd" stopOpacity="0.38" />
            <stop offset="70%" stopColor="#64748b" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#334155" stopOpacity="0.08" />
          </linearGradient>

          <linearGradient id="fuji_snow_grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
            <stop offset="65%" stopColor="#ffffff" stopOpacity="0.90" />
            <stop offset="100%" stopColor="#f0f9ff" stopOpacity="0.75" />
          </linearGradient>

          <radialGradient id="fuji_sun_grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="45%" stopColor="#e0e7ff" stopOpacity="0.45" />
            <stop offset="75%" stopColor="#93c5fd" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
          </radialGradient>
        </defs>

        <circle cx="500" cy="140" r="100" fill="url(#fuji_sun_grad)" />
        <circle cx="500" cy="140" r="100" className={styles.fujiSunRing} />

        <path
          className={styles.fujiSlope}
          fill="url(#fuji_body_grad)"
          d="M 440,118 Q 500,124 560,118 C 630,240 760,420 980,560 L 20,560 C 240,420 370,240 440,118 Z"
        />

        <path
          className={styles.fujiOutline}
          d="M 20,560 C 240,420 370,240 440,118 Q 500,124 560,118 C 630,240 760,420 980,560"
        />

        <path
          className={styles.fujiSnow}
          fill="url(#fuji_snow_grad)"
          d="M 440,118 Q 500,124 560,118 C 585,170 605,210 630,250 Q 600,230 580,265 Q 560,235 540,285 Q 515,245 495,295 Q 475,245 450,275 Q 430,235 410,260 Q 395,225 370,250 C 395,210 415,170 440,118 Z"
        />

        <path className={styles.fujiRidge} d="M 460,120 Q 450,190 430,240" />
        <path className={styles.fujiRidge} d="M 485,122 Q 480,200 470,260" />
        <path className={styles.fujiRidge} d="M 500,123 Q 500,210 495,280" />
        <path className={styles.fujiRidge} d="M 518,122 Q 525,200 535,260" />
        <path className={styles.fujiRidge} d="M 540,120 Q 555,190 575,245" />

        <path
          className={styles.fujiMist}
          d="M 120,430 C 260,410 380,445 500,420 C 620,395 740,430 880,415"
        />
        <path
          className={styles.fujiMist}
          d="M 220,480 C 340,460 460,495 580,470 C 700,445 800,480 920,465"
        />
      </svg>
    </div>
  );
}

