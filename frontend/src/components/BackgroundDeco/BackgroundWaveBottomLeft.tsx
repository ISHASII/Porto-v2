import React from 'react';
import styles from './BackgroundDeco.module.css';

export function BackgroundWaveBottomLeft() {
  return (
    <div className={`${styles.line} l-bg__line`}>
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 1420 1114.3" aria-hidden="true">
        {/* Main Great Wave Surge Arch */}
        <path
          className={styles.waveMain}
          d="M 0,994 C 200,994 400,934 560,774 C 700,634 800,434 880,254 C 940,114 1080,34 1300,34"
        />

        {/* Curling Wave Claw Fingers (Nami-gashira) */}
        <path
          className={styles.waveClaw}
          d="M 560,774 C 600,734 640,674 630,614 C 620,564 570,554 540,594 C 510,634 530,684 580,684"
        />
        <path
          className={styles.waveClaw}
          d="M 440,864 C 490,894 550,864 560,804 C 570,744 510,714 470,744"
        />
        <path
          className={styles.waveClaw}
          d="M 300,924 C 350,954 410,934 430,874 C 450,824 400,794 360,814"
        />
        <path
          className={styles.waveClaw}
          d="M 180,964 C 230,994 280,974 290,924 C 300,884 260,864 230,884"
        />

        {/* Inner Swell Contour 1 */}
        <path
          className={styles.waveSecondary}
          d="M 0,874 C 160,874 320,794 460,654 C 580,534 660,354 740,174 C 800,74 920,0 1060,0"
        />

        {/* Inner Swell Contour 2 */}
        <path
          className={styles.waveSecondary}
          d="M 0,754 C 120,754 240,674 360,554 C 460,434 520,274 600,114 C 660,34 760,0 860,0"
        />

        {/* Kasumi Cloud Mist Streamers */}
        <path
          className={styles.waveMist}
          d="M 0,1074 C 140,1084 260,1044 360,994 C 460,944 540,954 600,994 C 660,1034 640,1094 580,1104 C 520,1114 460,1074 500,1034"
        />

        {/* Water Droplets & Spray Bubbles */}
        <circle cx="600" cy="734" r="12" className={styles.waveDropRing} />
        <circle cx="600" cy="734" r="5" className={styles.waveDrop} />

        <circle cx="660" cy="654" r="8" className={styles.waveDropRing} />
        <circle cx="660" cy="654" r="3.5" className={styles.waveDrop} />

        <circle cx="630" cy="814" r="6" className={styles.waveDropRing} />
        <circle cx="630" cy="814" r="2.5" className={styles.waveDrop} />

        <circle cx="510" cy="894" r="10" className={styles.waveDropRing} />
        <circle cx="510" cy="894" r="4.5" className={styles.waveDrop} />

        <circle cx="380" cy="974" r="8" className={styles.waveDropRing} />
        <circle cx="380" cy="974" r="3.5" className={styles.waveDrop} />

        <circle cx="740" cy="494" r="9" className={styles.waveDropRing} />
        <circle cx="740" cy="494" r="4" className={styles.waveDrop} />

        <circle cx="960" cy="174" r="9" className={styles.waveDropRing} />
        <circle cx="960" cy="174" r="4" className={styles.waveDrop} />

        <circle cx="1100" cy="74" r="11" className={styles.waveDropRing} />
        <circle cx="1100" cy="74" r="5" className={styles.waveDrop} />
      </svg>
    </div>
  );
}

