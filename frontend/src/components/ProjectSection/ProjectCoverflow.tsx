import React from 'react';
import { ProjectItem } from '../../data/portfolioData';
import { RotatingBadge } from '../icons/RotatingBadge';
import styles from './ProjectSection.module.css';

interface ProjectCoverflowProps {
  currentProject: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
  onPrev: () => void;
  onNext: () => void;
  onCardClick: (project: ProjectItem) => void;
}

/**
 * Sub-komponen ProjectCoverflow
 * Track 3D Coverflow carousel dengan slide preview kiri/kanan duotone dan kartu aktif di tengah.
 */
export function ProjectCoverflow({
  currentProject,
  prevProject,
  nextProject,
  onPrev,
  onNext,
  onCardClick,
}: ProjectCoverflowProps) {
  return (
    <div className={styles.track}>
      {/* Slide Sebelumnya (Duotone Pink Monochrome) */}
      <div
        className={`${styles.sideSlide} ${styles.sideSlideLeft}`}
        onClick={onPrev}
        title={`Previous: ${prevProject.title}`}
      >
        <img
          src={prevProject.thumbnail}
          alt={prevProject.title}
          className={styles.sideImage}
        />
        <div className={styles.duotoneMultiply} />
        <div className={styles.duotoneScreen} />
      </div>

      {/* Slide Utama Aktif (Tengah) */}
      <div className={styles.centerSlideWrapper}>
        {/* Rotating Project Badge Trigger */}
        <div
          className={styles.badgeTrigger}
          onClick={() => onCardClick(currentProject)}
          title="View Demo"
        >
          <RotatingBadge
            size={96}
            className={styles.badgeSvg}
            centerDiscClass={styles.badgeCenterDisc}
          />
        </div>

        {/* Kartu Gambar Proyek */}
        <div
          className={styles.mainCard}
          onClick={() => onCardClick(currentProject)}
        >
          <img
            src={currentProject.thumbnail}
            alt={currentProject.title}
            className={styles.mainImage}
          />

          {/* Badge Kategori di Kanan Bawah */}
          <div className={styles.pillBadge}>
            <span className={styles.badgeTitle}>{currentProject.title}</span>
            <span className={styles.badgeDivider}>/</span>
            <span className={styles.badgeCategory}>
              {currentProject.category}
            </span>
          </div>
        </div>
      </div>

      {/* Slide Berikutnya (Duotone Pink Monochrome) */}
      <div
        className={`${styles.sideSlide} ${styles.sideSlideRight}`}
        onClick={onNext}
        title={`Next: ${nextProject.title}`}
      >
        <img
          src={nextProject.thumbnail}
          alt={nextProject.title}
          className={styles.sideImage}
        />
        <div className={styles.duotoneMultiply} />
        <div className={styles.duotoneScreen} />
      </div>
    </div>
  );
}

