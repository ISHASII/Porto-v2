import React from 'react';
import styles from './BackgroundDeco.module.css';

export function BackgroundBottomWaves() {
  return (
    <div className={styles.bottomWaves}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1920 180"
        preserveAspectRatio="none"
        className={styles.bottomWavesSvg}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wave_grad_back" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.12" />
          </linearGradient>

          <linearGradient id="wave_grad_mid" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.5" />
            <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.15" />
          </linearGradient>

          <linearGradient id="wave_grad_front" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Tier 1: Ombak Cakrawala Jauh */}
        <path
          className={styles.waveTier1Fill}
          fill="url(#wave_grad_back)"
          d="M 0,80 C 90,52 230,52 320,80 C 410,52 550,52 640,80 C 730,52 870,52 960,80 C 1050,52 1190,52 1280,80 C 1370,52 1510,52 1600,80 C 1690,52 1830,52 1920,80 L 1920,180 L 0,180 Z"
        />
        <path
          className={styles.waveTier1Stroke}
          d="M 0,80 C 90,52 230,52 320,80 C 410,52 550,52 640,80 C 730,52 870,52 960,80 C 1050,52 1190,52 1280,80 C 1370,52 1510,52 1600,80 C 1690,52 1830,52 1920,80"
        />

        {/* Tier 2: Puncak Ombak Bergulung Jepang */}
        <path
          className={styles.waveTier2Fill}
          fill="url(#wave_grad_mid)"
          d="M 0,105 C 70,100 120,62 160,52 C 178,48 192,56 186,68 C 180,78 168,76 172,66 C 188,82 210,100 240,105 C 310,100 360,62 400,52 C 418,48 432,56 426,68 C 420,78 408,76 412,66 C 428,82 450,100 480,105 C 550,100 600,62 640,52 C 658,48 672,56 666,68 C 660,78 648,76 652,66 C 668,82 690,100 720,105 C 790,100 840,62 880,52 C 898,48 912,56 906,68 C 900,78 888,76 892,66 C 908,82 930,100 960,105 C 1030,100 1080,62 1120,52 C 1138,48 1152,56 1146,68 C 1140,78 1128,76 1132,66 C 1148,82 1170,100 1200,105 C 1270,100 1320,62 1360,52 C 1378,48 1392,56 1386,68 C 1380,78 1368,76 1372,66 C 1388,82 1410,100 1440,105 C 1510,100 1560,62 1600,52 C 1618,48 1632,56 1626,68 C 1620,78 1608,76 1612,66 C 1628,82 1650,100 1680,105 C 1750,100 1800,62 1840,52 C 1858,48 1872,56 1866,68 C 1860,78 1848,76 1852,66 C 1868,82 1890,100 1920,105 L 1920,180 L 0,180 Z"
        />
        <path
          className={styles.waveTier2Stroke}
          d="M 0,105 C 70,100 120,62 160,52 C 178,48 192,56 186,68 C 180,78 168,76 172,66 C 188,82 210,100 240,105 C 310,100 360,62 400,52 C 418,48 432,56 426,68 C 420,78 408,76 412,66 C 428,82 450,100 480,105 C 550,100 600,62 640,52 C 658,48 672,56 666,68 C 660,78 648,76 652,66 C 668,82 690,100 720,105 C 790,100 840,62 880,52 C 898,48 912,56 906,68 C 900,78 888,76 892,66 C 908,82 930,100 960,105 C 1030,100 1080,62 1120,52 C 1138,48 1152,56 1146,68 C 1140,78 1128,76 1132,66 C 1148,82 1170,100 1200,105 C 1270,100 1320,62 1360,52 C 1378,48 1392,56 1386,68 C 1380,78 1368,76 1372,66 C 1388,82 1410,100 1440,105 C 1510,100 1560,62 1600,52 C 1618,48 1632,56 1626,68 C 1620,78 1608,76 1612,66 C 1628,82 1650,100 1680,105 C 1750,100 1800,62 1840,52 C 1858,48 1872,56 1866,68 C 1860,78 1848,76 1852,66 C 1868,82 1890,100 1920,105"
        />
        <path
          className={styles.waveTier2Ripple}
          d="M 20,112 C 70,108 120,78 155,70 C 175,68 195,95 225,112 M 260,112 C 310,108 360,78 395,70 C 415,68 435,95 465,112 M 500,112 C 550,108 600,78 635,70 C 655,68 675,95 705,112 M 740,112 C 790,108 840,78 875,70 C 895,68 915,95 945,112 M 980,112 C 1030,108 1080,78 1115,70 C 1135,68 1155,95 1185,112 M 1220,112 C 1270,108 1320,78 1355,70 C 1375,68 1395,95 1425,112 M 1460,112 C 1510,108 1560,78 1595,70 C 1615,68 1635,95 1665,112 M 1700,112 C 1750,108 1800,78 1835,70 C 1855,68 1875,95 1905,112"
        />

        {/* Tier 3: Gelombang Dasar Depan */}
        <path
          className={styles.waveTier3Fill}
          fill="url(#wave_grad_front)"
          d="M 0,130 C 45,104 115,104 160,130 C 205,104 275,104 320,130 C 365,104 435,104 480,130 C 525,104 595,104 640,130 C 685,104 755,104 800,130 C 845,104 915,104 960,130 C 1005,104 1075,104 1120,130 C 1165,104 1235,104 1280,130 C 1325,104 1395,104 1440,130 C 1485,104 1555,104 1600,130 C 1645,104 1715,104 1760,130 C 1805,104 1875,104 1920,130 L 1920,180 L 0,180 Z"
        />
        <path
          className={styles.waveTier3Stroke}
          d="M 0,130 C 45,104 115,104 160,130 C 205,104 275,104 320,130 C 365,104 435,104 480,130 C 525,104 595,104 640,130 C 685,104 755,104 800,130 C 845,104 915,104 960,130 C 1005,104 1075,104 1120,130 C 1165,104 1235,104 1280,130 C 1325,104 1395,104 1440,130 C 1485,104 1555,104 1600,130 C 1645,104 1715,104 1760,130 C 1805,104 1875,104 1920,130"
        />
        <path
          className={styles.waveTier3Ripple}
          d="M 0,148 C 45,126 115,126 160,148 C 205,126 275,126 320,148 C 365,126 435,126 480,148 C 525,126 595,126 640,148 C 685,126 755,126 800,148 C 845,126 915,126 960,148 C 1005,126 1075,126 1120,148 C 1165,126 1235,126 1280,148 C 1325,126 1395,126 1440,148 C 1485,126 1555,126 1600,148 C 1645,126 1715,126 1760,148 C 1805,126 1875,126 1920,148"
        />

        {/* Butiran Buih Ombak Rapi */}
        <circle cx="160" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="160" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="400" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="400" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="640" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="640" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="880" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="880" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="1120" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="1120" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="1360" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="1360" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="1600" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="1600" cy="42" r="2.5" className={styles.wavePearl} />
        <circle cx="1840" cy="42" r="5" className={styles.wavePearlRing} />
        <circle cx="1840" cy="42" r="2.5" className={styles.wavePearl} />
      </svg>
    </div>
  );
}

