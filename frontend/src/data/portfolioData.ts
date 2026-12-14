/**
 * @file src/data/portfolioData.ts
 * @description Single Source of Truth untuk seluruh konten Portofolio Developer.
 * Berisi data terstruktur untuk 7 section utama dengan tetap mempertahankan referensi aset musikal.
 */

export interface PortfolioData {
  developer: {
    name: string;
    alias: string;
    headline: string;
    subheadline: string;
    roles: {
      cwhw: string;   // Persona Pink
      chico: string;  // Persona Biru
    };
    bioShort: string;
    availability: string;
    resumeUrl: string;
    location: string;
  };
  navigation: {
    label: string;
    labelJp: string;
    href: string;
    order: string;
  }[];
  about: {
    title: string;
    titleJp: string;
    intro: string;
    paragraphs: string[];
    avatarPink: string;
    avatarBlue: string;
    stats: {
      label: string;
      value: string;
      unit?: string;
    }[];
    highlights: {
      title: string;
      desc: string;
    }[];
  };
  education: {
    institution: string;
    degree: string;
    period: string;
    status: string;
    gpa: string;
    highlights: {
      label: string;
      value: string;
    }[];
  }[];
  techStack: {
    id: string;
    name: string;
    category: 'frontend' | 'backend' | 'database' | 'tools';
    level: string;
    description: string;
    icon?: string;
    isFeatured?: boolean;
  }[];
  experience: {
    company: string;
    role: string;
    period: string;
    type: string;
    location: string;
    summary: string;
    responsibilities: string[];
    technologies: string[];
  }[];
  projects: {
    id: string;
    title: string;
    category: string;
    tagline: string;
    summary: string;
    thumbnail: string;
    demoUrl: string;
    repoUrl: string;
    youtubeId?: string;
    tags: string[];
  }[];
  contact: {
    headline: string;
    subheadline: string;
    email: string;
    whatsapp: string;
    whatsappUrl: string;
    phoneDisplay: string;
    location: string;
    availabilityStatus: string;
    github: string;
    linkedin: string;
    instagram: string;
    twitter: string;
    resumePdf: string;
  };
}

export type ProjectItem = PortfolioData['projects'][number];
export type ExperienceItem = PortfolioData['experience'][number];
export type TechStackItem = PortfolioData['techStack'][number];
export type EducationItem = PortfolioData['education'][number];
export type ContactData = PortfolioData['contact'];

export const portfolioData: PortfolioData = {
  developer: {
    name: 'ILHAM SAPUTRA',
    alias: 'CHiCO Engineering',
    headline: 'Creative Software Engineer & UI/UX Specialist',
    subheadline: 'Crafting high-performance web applications with rhythmic precision and delightful micro-interactions.',
    roles: {
      cwhw: 'Creative Fullstack Developer',
      chico: 'Frontend & UI/UX Specialist',
    },
    bioShort: 'Passionate developer crafting modern web experiences, blending Japanese aesthetic precision with robust software engineering.',
    availability: 'OPEN TO WORK / AVAILABLE FOR FREELANCE & FULLTIME OPPORTUNITIES',
    resumeUrl: '/assets/resume.pdf',
    location: 'Indonesia',
  },

  navigation: [
    { label: 'TOP', labelJp: 'トップ', href: '#hero', order: '01' },
    { label: 'ABOUT', labelJp: 'プロフィール', href: '#about', order: '02' },
    { label: 'EDUCATION', labelJp: '学歴', href: '#education', order: '03' },
    { label: 'TECH STACK', labelJp: 'スキル', href: '#tech', order: '04' },
    { label: 'EXPERIENCE', labelJp: '経歴', href: '#experience', order: '05' },
    { label: 'PROJECTS', labelJp: '制作実績', href: '#projects', order: '06' },
    { label: 'CONTACT', labelJp: 'お問い合わせ', href: '#contact', order: '07' },
  ],

  about: {
    title: 'ABOUT ME',
    titleJp: '私について',
    intro: 'Software Engineer yang berfokus pada ekosistem web modern, performa tinggi, dan estetika desain interaktif.',
    paragraphs: [
      'Saya adalah seorang pengembang perangkat lunak yang berdedikasi menciptakan antarmuka digital yang tidak hanya fungsional dan scalable, tetapi juga memiliki jiwa dan ritme estetika visual yang berkarakter.',
      'Memadukan arsitektur kode bersih (Clean Architecture) dengan animasi mikro 60 FPS, saya memastikan setiap baris kode berkontribusi langsung pada pengalaman pengguna yang menyenangkan serta performa bisnis yang terukur.',
    ],
    avatarPink: '/assets/img/kv/img_kv_cwhw_1.jpg',
    avatarBlue: '/assets/img/kv/img_kv_chico_1.jpg',
    stats: [
      { label: 'Years Experience', value: '3+' },
      { label: 'Completed Projects', value: '15+' },
    ],
    highlights: [
      {
        title: 'Architectural Thinking',
        desc: 'Merancang komponen modular, reusable, dan type-safe menggunakan TypeScript & Next.js App Router.',
      },
      {
        title: 'Performance & Fluidity',
        desc: 'Mencapai skor Lighthouse 95+ dengan optimasi bundle, GPU-accelerated CSS, dan lazy loading cerdas.',
      },
      {
        title: 'Detail & Craftsmanship',
        desc: 'Ketelitian tinggi dalam menerjemahkan mockup desain Figma menjadi implementasi kode piksel-presisi.',
      },
    ],
  },

  education: [
    {
      institution: 'Universitas Terkemuka (Indonesia)',
      degree: 'Sarjana Komputer (S.Kom) — Teknik Informatika / Sistem Informasi',
      period: '2020 – 2024',
      status: 'Graduated with Honors',
      gpa: 'GPA: 3.82 / 4.00 (Cum Laude)',
      highlights: [
        { label: 'Fokus Keilmuan', value: 'Rekayasa Perangkat Lunak, Algoritma, & Arsitektur Web Terdistribusi' },
        { label: 'Karya Akhir / Skripsi', value: 'Rancang Bangun Sistem Informasi Berbasis Web dengan Next.js & Microservices' },
        { label: 'Organisasi & Proyek', value: 'Ketua Divisi Pengembangan Teknologi & Asisten Laboratorium Komputer' },
        { label: 'Sertifikasi Terkait', value: 'Web Application Specialist & Cloud Computing Fundamentals' },
      ],
    },
  ],

  techStack: [
    {
      id: 'react-next',
      name: 'Next.js & React 18',
      category: 'frontend',
      level: 'Advanced / Core',
      description: 'SSR, SSG, Server Actions, App Router, dan arsitektur komponen modular performa tinggi.',
      isFeatured: true,
    },
    {
      id: 'typescript',
      name: 'TypeScript',
      category: 'frontend',
      level: 'Advanced',
      description: 'Strict type safety, generic interfaces, and robust contract-driven web applications.',
      isFeatured: true,
    },
    {
      id: 'css-tailwind',
      name: 'Tailwind CSS & CSS Modules',
      category: 'frontend',
      level: 'Advanced',
      description: 'Responsive design, GPU-accelerated keyframe animation, design systems, and fluid layouts.',
      isFeatured: true,
    },
    {
      id: 'node-express',
      name: 'Node.js & Express / NestJS',
      category: 'backend',
      level: 'Proficient',
      description: 'RESTful API, WebSockets real-time communication, authentication, and backend services.',
      isFeatured: true,
    },
    {
      id: 'postgresql-prisma',
      name: 'PostgreSQL & Prisma ORM',
      category: 'database',
      level: 'Proficient',
      description: 'Relational database schema modeling, indexing optimization, migrations, and ACID queries.',
      isFeatured: true,
    },
    {
      id: 'docker-git',
      name: 'Git & Docker DevOps',
      category: 'tools',
      level: 'Proficient',
      description: 'Version control workflows, CI/CD pipeline automation, and containerized development.',
      isFeatured: true,
    },
  ],

  experience: [
    {
      company: 'Tech Solutions Studio',
      role: 'Fullstack Software Engineer',
      period: 'Januari 2023 – Sekarang',
      type: 'Full-time / Hybrid',
      location: 'Jakarta, Indonesia',
      summary: 'Memimpin arsitektur antarmuka frontend dan integrasi API skala enterprise untuk platform klien global.',
      responsibilities: [
        'Mengembangkan 8+ modul web interaktif dengan Next.js App Router dan TypeScript, mempercepat load time sebesar 42%.',
        'Mengimplementasikan sistem desain berbasis komponen atomik dengan CSS Modules dan Tailwind CSS.',
        'Mengintegrasikan pipeline CI/CD otomatis serta containerization Docker untuk deployment tanpa downtime.',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    },
    {
      company: 'Digital Innovation Lab',
      role: 'Frontend Developer Intern',
      period: 'Agustus 2022 – Desember 2022',
      type: 'Internship',
      location: 'Bandung, Indonesia',
      summary: 'Mengembangkan prototype produk inovatif dan dashboard analitik interaktif berbasis React.',
      responsibilities: [
        'Membangun dashboard visualisasi data interaktif dengan chart grafis responsif dan animasi transisi halus.',
        'Membantu migrasi codebase legacy JavaScript ke TypeScript modern dengan coverage 90%+ type check.',
      ],
      technologies: ['React', 'JavaScript (ES6+)', 'Tailwind CSS', 'REST API', 'Figma'],
    },
  ],

  projects: [
    {
      id: 'portfolio-music',
      title: 'CHiCO-Inspired Musical Portfolio',
      category: 'Creative Engineering',
      tagline: 'J-Pop Themed Interactive Developer Portfolio',
      summary: 'Portofolio kreatif performa tinggi 60 FPS dengan arsitektur dual-persona, audio-visual micro-interactions, dan 3D theater carousel.',
      thumbnail: '/assets/img/kv/img_kv_cwhw_1.jpg',
      demoUrl: 'https://github.com/ilham',
      repoUrl: 'https://github.com/ilham/portofolio-new',
      youtubeId: 'F2o_K0e_UuE', // video clip HoneyWorks sebagai placeholder demo aktif
      tags: ['Next.js 14', 'TypeScript', 'CSS Modules', 'IntersectionObserver'],
    },
    {
      id: 'saas-dashboard',
      title: 'Enterprise Analytics Dashboard',
      category: 'Fullstack Web App',
      tagline: 'Real-time Metrics & Workspace Management',
      summary: 'Platform analitik cloud modern dengan integrasi database terdistribusi, visualisasi data interaktif, dan kontrol akses berbasis peran (RBAC).',
      thumbnail: '/assets/img/kv/img_kv_chico_1.jpg',
      demoUrl: 'https://github.com/ilham',
      repoUrl: 'https://github.com/ilham',
      youtubeId: 'dQw4w9WgXcQ',
      tags: ['React', 'Node.js', 'PostgreSQL', 'Prisma', 'Tailwind'],
    },
    {
      id: 'e-commerce-hub',
      title: 'Pastel Lifestyle Commerce',
      category: 'E-Commerce Platform',
      tagline: 'Fast, Accessible, & Delightful Shopping Experience',
      summary: 'Aplikasi belanja modern dengan checkout instan, filter produk multi-kriteria cerdas, serta performa Lighthouse 98/100.',
      thumbnail: '/assets/img/project_lofi_dev.jpg',
      demoUrl: 'https://github.com/ilham',
      repoUrl: 'https://github.com/ilham',
      tags: ['Next.js', 'Stripe', 'Zustand', 'Framer Motion'],
    },
  ],

  contact: {
    headline: 'LET’S WORK TOGETHER',
    subheadline: 'Tertarik berkolaborasi untuk proyek baru, mendiskusikan peluang kerja, atau sekadar ingin menyapa? Jangan ragu untuk menghubungi saya!',
    email: 'ilham.engineer@example.com',
    whatsapp: '+62 812-3456-7890',
    whatsappUrl: 'https://wa.me/6281234567890?text=Halo%20Ilham,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi!',
    phoneDisplay: '+62 812-3456-7890',
    location: 'Jakarta / Bandung, Indonesia (Remote / Hybrid)',
    availabilityStatus: 'AVAILABLE FOR FREELANCE & FULLTIME OPPORTUNITIES',
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    twitter: 'https://twitter.com',
    resumePdf: '/assets/resume.pdf',
  },
};
