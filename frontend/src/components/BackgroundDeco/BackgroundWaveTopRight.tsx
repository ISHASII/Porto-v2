import React from 'react';
import styles from './BackgroundDeco.module.css';

export function BackgroundWaveTopRight() {
  return (
    <div className={`${styles.circuit} ${styles.heart} l-bg__circuit l-bg__heart`}>
      <svg xmlns="http://www.w3.org/2000/svg" version="1.1" viewBox="0 0 1420 1114.3" aria-hidden="true">
        {/* Main Great Wave Crest Arch */}
        <path
          className={styles.waveMain}
          d="M 1420,120 C 1220,120 1020,180 860,340 C 720,480 620,680 540,860 C 480,1000 340,1080 120,1080"
        />

        {/* Curling Wave Claw Fingers (Nami-gashira) */}
        <path
          className={styles.waveClaw}
          d="M 860,340 C 820,380 780,440 790,500 C 800,550 850,560 880,520 C 910,480 890,430 840,430"
        />
        <path
          className={styles.waveClaw}
          d="M 980,250 C 930,220 870,250 860,310 C 850,370 910,400 950,370"
        />
        <path
          className={styles.waveClaw}
          d="M 1120,190 C 1070,160 1010,180 990,240 C 970,290 1020,320 1060,300"
        />
        <path
          className={styles.waveClaw}
          d="M 1240,150 C 1190,120 1140,140 1130,190 C 1120,230 1160,250 1190,230"
        />

        {/* Inner Swell Contour 1 */}
        <path
          className={styles.waveSecondary}
          d="M 1420,240 C 1260,240 1100,320 960,460 C 840,580 760,760 680,940 C 620,1040 500,1114.3 360,1114.3"
        />

        {/* Inner Swell Contour 2 */}
        <path
          className={styles.waveSecondary}
          d="M 1420,360 C 1300,360 1180,440 1060,560 C 960,680 900,840 820,1000 C 760,1080 660,1114.3 560,1114.3"
        />

        {/* Kasumi Cloud Mist Streamers */}
        <path
          className={styles.waveMist}
          d="M 1420,40 C 1280,30 1160,70 1060,120 C 960,170 880,160 820,120 C 760,80 780,20 840,10 C 900,0 960,40 920,80"
        />
        <path
          className={styles.waveMist}
          d="M 1180,0 C 1080,20 980,0 900,40"
        />

        {/* Water Droplets & Spray Bubbles */}
        <circle cx="820" cy="380" r="12" className={styles.waveDropRing} />
        <circle cx="820" cy="380" r="5" className={styles.waveDrop} />

        <circle cx="760" cy="460" r="8" className={styles.waveDropRing} />
        <circle cx="760" cy="460" r="3.5" className={styles.waveDrop} />

        <circle cx="790" cy="300" r="6" className={styles.waveDropRing} />
        <circle cx="790" cy="300" r="2.5" className={styles.waveDrop} />

        <circle cx="910" cy="220" r="10" className={styles.waveDropRing} />
        <circle cx="910" cy="220" r="4.5" className={styles.waveDrop} />

        <circle cx="880" cy="170" r="6" className={styles.waveDropRing} />
        <circle cx="880" cy="170" r="2.5" className={styles.waveDrop} />

        <circle cx="1040" cy="140" r="8" className={styles.waveDropRing} />
        <circle cx="1040" cy="140" r="3.5" className={styles.waveDrop} />

        <circle cx="1160" cy="100" r="7" className={styles.waveDropRing} />
        <circle cx="1160" cy="100" r="3" className={styles.waveDrop} />

        <circle cx="680" cy="620" r="9" className={styles.waveDropRing} />
        <circle cx="680" cy="620" r="4" className={styles.waveDrop} />

        <circle cx="460" cy="940" r="9" className={styles.waveDropRing} />
        <circle cx="460" cy="940" r="4" className={styles.waveDrop} />

        <circle cx="320" cy="1040" r="11" className={styles.waveDropRing} />
        <circle cx="320" cy="1040" r="5" className={styles.waveDrop} />
      </svg>
    </div>
  );
}

