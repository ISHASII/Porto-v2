import React from 'react';
import { ProjectItem } from '../../data/portfolioData';
import { GithubIcon } from '../icons/SocialIcons';
import { HankoSeal, SeigaihaWave } from '../icons/HankoSeal';
import styles from './ProjectSection.module.css';

interface ProjectDetailCardProps {
  currentProject: ProjectItem;
  currentIndex: number;
  onOpenVideoModal?: (youtubeId: string) => void;
}

const kanjiNumbers = ['壱', '弐', '参', '四', '伍', '六'];
const kanjiWatermarks = ['作', '創', '響'];

/**
 * Sub-komponen ProjectDetailCard
 * Menampilkan rincian spesifikasi proyek aktif: watermark kanji, tag teknologi, link demo & repo.
 */
export function ProjectDetailCard({
  currentProject,
  currentIndex,
  onOpenVideoModal,
}: ProjectDetailCardProps) {
  return (
    <div className={styles.detailCard}>
      {/* Kanji Background Watermark */}
      <span className={styles.kanjiWatermark} aria-hidden="true">
        {kanjiWatermarks[currentIndex % kanjiWatermarks.length]}
      </span>

      {/* Ornamen Ombak Seigaiha */}
      <SeigaihaWave className={styles.seigaihaWave} />

      {/* Header Kartu: Kategori & Stempel Hanko */}
      <div className={styles.cardHead}>
        <div className={styles.tagGroup}>
          <span className={styles.numeralTag}>
            {kanjiNumbers[currentIndex] || '壱'}
          </span>
          <span className={styles.categoryTag}>PROJECT</span>
          <span className={styles.categoryJpTag}>制作実績 / SHOWCASE</span>
        </div>

        {/* Stempel Hanko Tradisional */}
        <HankoSeal
          className={styles.hankoSeal}
          borderClass={styles.hankoBorder}
          textClass={styles.hankoText}
          text={currentIndex === 0 ? '傑作' : '公開中'}
          title="Kategori: Proyek Unggulan"
        />
      </div>

      <div className={styles.detailCardTop}>
        <div className={styles.detailMeta}>
          <span className={styles.detailCategory}>{currentProject.category}</span>
          <h3 className={styles.detailTitle}>{currentProject.title}</h3>
          <p className={styles.detailTagline}>{currentProject.tagline}</p>
        </div>
        <span className={styles.provenTag}>本格実装</span>
      </div>

      <p className={styles.detailSummary}>{currentProject.summary}</p>

      {/* Tags Stack Teknologi */}
      {Array.isArray(currentProject.tags) && currentProject.tags.length > 0 && (
        <div className={styles.tagsList}>
          {currentProject.tags.map((tag, idx) => (
            <span key={idx} className={styles.tagPill}>
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* Tombol Aksi (Live Demo, Source Code, Video Preview) */}
      <div className={styles.actionGroup}>
        {(currentProject.demoUrl || (currentProject as any).demo_url) && (
          <a
            href={currentProject.demoUrl || (currentProject as any).demo_url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnPrimary}
          >
            <span>LIVE DEMO</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M7 17L17 7M17 7H7M17 7V17" />
            </svg>
          </a>
        )}

        {(currentProject.repoUrl || (currentProject as any).repo_url) && (
          <a
            href={currentProject.repoUrl || (currentProject as any).repo_url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.btnSecondary}
          >
            <GithubIcon size={16} />
            <span>SOURCE CODE</span>
          </a>
        )}

        {(currentProject.youtubeId || (currentProject as any).youtube_id) && onOpenVideoModal && (
          <button
            type="button"
            onClick={() => onOpenVideoModal(currentProject.youtubeId || (currentProject as any).youtube_id)}
            className={styles.btnSecondary}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="#1e3a8a" aria-hidden="true">
              <polygon points="5,3 19,12 5,21" />
            </svg>
            <span>WATCH VIDEO PREVIEW</span>
          </button>
        )}
      </div>
    </div>
  );
}

