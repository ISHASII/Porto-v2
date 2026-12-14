/**
 * @file TechStackSection.tsx
 * @description Komponen Tech Stack portofolio dengan sentuhan Japanese Craftsmanship & Modern Tech.
 * Terhubung dinamis ke API backend Golang (/api/portfolio) untuk menyajikan keahlian teknologi secara fleksibel.
 */

'use client';

import React, { useEffect, useState } from 'react';
import { useArtist } from '../../context/ArtistContext';
import { useInView } from '../../hooks/useInView';
import { portfolioData } from '../../data/portfolioData';
import { API_BASE_URL } from '../../config/api';
import { TechCard, TechMetadata } from './TechCard';
import styles from './TechStackSection.module.css';

type FilterCategory = 'all' | 'frontend' | 'backend' | 'database' | 'tools';

interface TechItem {
  id: string | number;
  name: string;
  category: string;
  category_key?: string;
  description: string;
}

const techMetaMap: Record<string, TechMetadata> = {
  'react-next': {
    kanjiWatermark: '表',
    categoryJp: 'フロントエンド',
    subJp: '次世代Web・アーキテクチャ',
  },
  'typescript': {
    kanjiWatermark: '表',
    categoryJp: 'フロントエンド',
    subJp: '厳格な静的型付けシステム',
  },
  'css-tailwind': {
    kanjiWatermark: '表',
    categoryJp: 'フロントエンド',
    subJp: 'UI/UX・レスポンシブ表現',
  },
  'node-express': {
    kanjiWatermark: '裏',
    categoryJp: 'バックエンド',
    subJp: '高可用性API・分散処理',
  },
  'postgresql-prisma': {
    kanjiWatermark: '基',
    categoryJp: 'データベース',
    subJp: '関係モデル・クエリ最適化',
  },
  'docker-git': {
    kanjiWatermark: '具',
    categoryJp: '開発環境',
    subJp: 'CI/CD・コンテナ仮想化',
  },
};

const kanjiNumerals = ['壱', '弐', '参', '四', '伍', '六', '七', '八', '九', '拾', '拾壱', '拾弐'];

export default function TechStackSection() {
  const { artist } = useArtist();
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.15, triggerOnce: true });
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const isChico = artist === 'chico';
  const filterScrollRef = React.useRef<HTMLDivElement>(null);

  const [skills, setSkills] = useState<TechItem[]>(
    portfolioData.techStack.map((t) => ({
      id: t.id,
      name: t.name,
      category: t.category,
      category_key: t.category,
      description: t.description,
    }))
  );

  useEffect(() => {
    const fetchTechStack = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && Array.isArray(resJson.data?.tech_categories)) {
            const allItems: TechItem[] = [];
            resJson.data.tech_categories.forEach((cat: { key: string; items?: TechItem[] }) => {
              if (Array.isArray(cat.items)) {
                cat.items.forEach((item) => {
                  allItems.push({
                    id: item.id,
                    name: item.name,
                    category: item.category_key || cat.key,
                    category_key: item.category_key || cat.key,
                    description: item.description,
                  });
                });
              }
            });
            if (allItems.length > 0) {
              setSkills(allItems);
            }
          }
        }
      } catch {
        // Fallback ke default portfolioData jika server belum siap
      }
    };

    fetchTechStack();
  }, []);

  const scrollFilter = (direction: 'left' | 'right') => {
    if (filterScrollRef.current) {
      const scrollAmount = direction === 'left' ? -150 : 150;
      filterScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const filteredItems = activeFilter === 'all'
    ? skills
    : skills.filter((t) => (t.category_key || t.category) === activeFilter);

  const filters: { key: FilterCategory; label: string; labelJp: string }[] = [
    { key: 'all', label: 'ALL SKILLS', labelJp: '全技術' },
    { key: 'frontend', label: 'FRONTEND', labelJp: 'フロント' },
    { key: 'backend', label: 'BACKEND', labelJp: 'バックエンド' },
    { key: 'database', label: 'DATABASE & CLOUD', labelJp: 'データベース' },
    { key: 'tools', label: 'TOOLS & DEVOPS', labelJp: '開発環境' },
  ];

  const getMeta = (item: TechItem): TechMetadata => {
    const stringId = String(item.id);
    if (techMetaMap[stringId]) return techMetaMap[stringId];

    const cat = item.category_key || item.category;
    const kanji = cat === 'frontend' ? '表' : cat === 'backend' ? '裏' : cat === 'database' ? '基' : '具';
    const catJp = cat === 'frontend' ? 'フロントエンド' : cat === 'backend' ? 'バックエンド' : cat === 'database' ? 'データベース' : '開発環境';

    return {
      kanjiWatermark: kanji,
      categoryJp: catJp,
      subJp: 'ソフトウェア工学',
    };
  };

  return (
    <section
      id="tech"
      ref={ref}
      className={`${styles.tech} ${inView ? styles.inView : ''}`}
    >
      {/* Title Header */}
      <div className={styles.titleWrapper}>
        <div className={styles.titleGraphic}>
          <img src="/assets/img/ttl/ttl_info.png" alt="TECH STACK" />
        </div>
        <h2 className={styles.titleText}>TECH STACK</h2>
        <div className={`${styles.titleJp} ${isChico ? styles.isChico : ''}`}>
          技術スタック・職人技と近代工学
        </div>
      </div>

      {/* Category Filters with Interactive Arrows & Visual Hint */}
      <div className={styles.filterWrapper}>
        <button
          type="button"
          className={`${styles.filterNavBtn} ${styles.filterNavLeft}`}
          onClick={() => scrollFilter('left')}
          aria-label="Geser kategori ke kiri"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div ref={filterScrollRef} className={styles.categoryFilter}>
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className={`${styles.filterBtn} ${
                activeFilter === f.key ? `${styles.isActive} ${isChico ? styles.isChico : ''}` : ''
              }`}
            >
              <span className={styles.filterEn}>{f.label}</span>
              <span className={styles.filterJp}>[{f.labelJp}]</span>
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.filterNavBtn} ${styles.filterNavRight}`}
          onClick={() => scrollFilter('right')}
          aria-label="Geser kategori ke kanan"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Petunjuk Visual Geser / Swipe pada Mobile */}
      <div className={styles.filterHint}>
        <span className={styles.hintChevron}>‹</span>
        <span className={styles.hintText}>GESER KATEGORI LAINNYA</span>
        <span className={styles.hintChevron}>›</span>
      </div>

      {/* Tech Cards Grid */}
      <ul className={styles.grid}>
        {filteredItems.map((item, idx) => (
          <TechCard
            key={item.id}
            item={item}
            meta={getMeta(item)}
            numeral={kanjiNumerals[idx] || `${idx + 1}`}
            index={idx}
            isChico={isChico}
          />
        ))}
      </ul>

      {/* Pill Button MORE VIEW */}
      <div className={styles.more}>
        <a
          href="#projects"
          className={`${styles.moreLink} ${isChico ? styles.isChico : ''}`}
        >
          <span className={styles.morePlus}>+</span>
          <span>VIEW FEATURED PROJECTS</span>
        </a>
      </div>
    </section>
  );
}
