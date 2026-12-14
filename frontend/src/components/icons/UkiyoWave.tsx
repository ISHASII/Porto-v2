import React from 'react';

interface UkiyoWaveProps {
  className?: string;
  waveMainClass?: string;
  waveClawClass?: string;
  waveDropRingClass?: string;
  waveDropClass?: string;
}

/**
 * Komponen Vektor Ombak Tradisional Ukiyo-e (The Great Wave & Kasumi Mist)
 * Memindahkan 150+ baris koordinat kurva SVG mentah dari HeroKV ke komponen terisolasi.
 */
export function UkiyoWave({
  className,
  waveMainClass,
  waveClawClass,
  waveDropRingClass,
  waveDropClass,
}: UkiyoWaveProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1420 1114.3"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* Ukiyo-e Ocean Wave Gradient (Electric Cyan -> Ocean Blue -> Deep Navy) */}
        <linearGradient id="hero_wave_primary" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.85" />
          <stop offset="45%" stopColor="#2563eb" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.4" />
        </linearGradient>

        {/* Foam & Crest Gradient */}
        <linearGradient id="hero_wave_foam" x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.25" />
        </linearGradient>

        {/* Kasumi Mist Gradient */}
        <linearGradient id="hero_wave_mist" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0.15" />
        </linearGradient>
      </defs>

      {/* Primary Great Wave Arc */}
      <path
        fill="none"
        stroke="url(#hero_wave_primary)"
        className={waveMainClass}
        d="M 960,320 C 1140,200 1280,240 1340,380 C 1390,500 1320,680 1350,820 C 1370,920 1260,1020 1060,1040 C 900,1055 760,1040 680,1040"
      />

      {/* Wave Crest Claw Curls */}
      <path
        fill="none"
        stroke="url(#hero_wave_foam)"
        className={waveClawClass}
        d="M 1340,380 C 1390,340 1420,380 1380,430 C 1350,470 1310,440 1330,400"
      />
      <path
        fill="none"
        stroke="url(#hero_wave_foam)"
        className={waveClawClass}
        d="M 1370,500 C 1415,480 1425,540 1375,570 C 1335,595 1315,550 1350,520"
      />
      <path
        fill="none"
        stroke="url(#hero_wave_foam)"
        className={waveClawClass}
        d="M 1345,670 C 1390,650 1400,710 1355,735 C 1320,755 1300,715 1330,685"
      />
      <path
        fill="none"
        stroke="url(#hero_wave_foam)"
        className={waveClawClass}
        d="M 1365,810 C 1410,810 1405,870 1360,885 C 1320,895 1310,850 1345,825"
      />

      {/* Secondary Wave Ridge */}
      <path
        fill="none"
        stroke="url(#hero_wave_primary)"
        className={waveMainClass}
        d="M 920,440 C 1080,340 1200,390 1240,510 C 1270,600 1220,740 1240,860 C 1255,940 1160,1015 1010,1035"
      />

      {/* Third Inner Foam Ridge */}
      <path
        fill="none"
        stroke="url(#hero_wave_foam)"
        className={waveClawClass}
        d="M 980,560 C 1100,480 1170,540 1180,630 C 1190,720 1140,830 1145,910 C 1150,965 1080,1010 960,1025"
      />

      {/* Left Kasumi Ribbon Stream */}
      <path
        fill="none"
        stroke="url(#hero_wave_primary)"
        className={waveMainClass}
        d="M 380,100 C 180,180 80,340 120,520 C 150,660 60,810 80,950 C 95,1030 220,1070 420,1060 C 580,1050 680,1040 760,1040"
      />

      {/* Left Kasumi Inner Curve */}
      <path
        fill="none"
        stroke="url(#hero_wave_mist)"
        className={waveClawClass}
        d="M 440,210 C 270,280 180,410 200,560 C 220,680 150,800 160,910 C 170,980 280,1025 460,1030"
      />

      {/* Right Wing Spray Drops */}
      <circle cx="1395" cy="360" r="10" className={waveDropRingClass} />
      <circle cx="1395" cy="360" r="4.5" className={waveDropClass} />

      <circle cx="1425" cy="460" r="8" className={waveDropRingClass} />
      <circle cx="1425" cy="460" r="3.5" className={waveDropClass} />

      <circle cx="1410" cy="590" r="11" className={waveDropRingClass} />
      <circle cx="1410" cy="590" r="5" className={waveDropClass} />

      <circle cx="1390" cy="740" r="9" className={waveDropRingClass} />
      <circle cx="1390" cy="740" r="4" className={waveDropClass} />

      <circle cx="1400" cy="860" r="12" className={waveDropRingClass} />
      <circle cx="1400" cy="860" r="5.5" className={waveDropClass} />

      <circle cx="1280" cy="980" r="8" className={waveDropRingClass} />
      <circle cx="1280" cy="980" r="3.5" className={waveDropClass} />

      <circle cx="1140" cy="1030" r="11" className={waveDropRingClass} />
      <circle cx="1140" cy="1030" r="5" className={waveDropClass} />

      <circle cx="700" cy="1040" r="9" className={waveDropRingClass} />
      <circle cx="700" cy="1040" r="4" className={waveDropClass} />

      {/* Left Wing Spray Drops */}
      <circle cx="150" cy="560" r="9" className={waveDropRingClass} />
      <circle cx="150" cy="560" r="4" className={waveDropClass} />

      <circle cx="120" cy="650" r="7" className={waveDropRingClass} />
      <circle cx="120" cy="650" r="3" className={waveDropClass} />

      <circle cx="90" cy="800" r="10" className={waveDropRingClass} />
      <circle cx="90" cy="800" r="4.5" className={waveDropClass} />

      <circle cx="30" cy="950" r="11" className={waveDropRingClass} />
      <circle cx="30" cy="950" r="5" className={waveDropClass} />

      <circle cx="210" cy="230" r="8" className={waveDropRingClass} />
      <circle cx="210" cy="230" r="3.5" className={waveDropClass} />
    </svg>
  );
}

