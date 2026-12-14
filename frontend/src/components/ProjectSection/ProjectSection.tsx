'use client';

import React, { useState, useEffect } from 'react';
import { useInView } from '../../hooks/useInView';
import { useArtist } from '../../context/ArtistContext';
import { portfolioData, ProjectItem } from '../../data/portfolioData';
import { API_BASE_URL } from '../../config/api';
import { ProjectCoverflow } from './ProjectCoverflow';
import { ProjectControls } from './ProjectControls';
import { ProjectDetailCard } from './ProjectDetailCard';
import styles from './ProjectSection.module.css';

/**
 * Komponen Utama ProjectSection (Clean Container)
 * Terhubung langsung ke backend Golang (/api/portfolio) secara dinamis.
 * Mengorkestrasi carousel 3D Coverflow, tombol kontrol panah, pagination, dan kartu detail spesifikasi.
 */
export default function ProjectSection() {
  const { openVideoModal } = useArtist();
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.1 });
  const [currentIndex, setCurrentIndex] = useState(0);
  const [projects, setProjects] = useState<ProjectItem[]>(portfolioData.projects);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/portfolio?t=${Date.now()}`, {
          cache: 'no-store',
        });
        if (res.ok) {
          const resJson = await res.json();
          if (resJson.success && Array.isArray(resJson.data?.projects) && resJson.data.projects.length > 0) {
            const mapped = resJson.data.projects.map((p: any) => {
              let tagList: string[] = [];
              if (Array.isArray(p.tags)) {
                tagList = p.tags;
              } else if (typeof p.tags === 'string') {
                try {
                  const parsed = JSON.parse(p.tags);
                  tagList = Array.isArray(parsed) ? parsed : [p.tags];
                } catch {
                  tagList = p.tags.split(',').map((s: string) => s.trim()).filter(Boolean);
                }
              }

              return {
                id: p.slug || p.id?.toString() || 'project',
                title: p.title || '',
                category: p.category || '',
                tagline: p.tagline || '',
                summary: p.summary || '',
                thumbnail: p.thumbnail || '/assets/img/kv/img_kv_cwhw_1.jpg',
                demoUrl: p.demo_url || p.demoUrl || '',
                repoUrl: p.repo_url || p.repoUrl || '',
                youtubeId: p.youtube_id || p.youtubeId || '',
                tags: tagList,
              };
            });
            setProjects(mapped);
          }
        }
      } catch {
        // Fallback default
      }
    };

    fetchProjects();
  }, []);

  const total = projects.length;

  const handleNext = () => setCurrentIndex((prev) => (total > 0 ? (prev + 1) % total : 0));
  const handlePrev = () => setCurrentIndex((prev) => (total > 0 ? (prev - 1 + total) % total : 0));

  const currentProject = projects[currentIndex] || portfolioData.projects[0];
  const nextProject = projects[(currentIndex + 1) % total] || currentProject;
  const prevProject = projects[(currentIndex - 1 + total) % total] || currentProject;

  const handleCardClick = (project: ProjectItem) => {
    const yId = project.youtubeId || (project as any).youtube_id;
    const demo = project.demoUrl || (project as any).demo_url;
    if (yId) {
      openVideoModal(yId);
    } else if (demo) {
      window.open(demo, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`${styles.section} ${inView ? styles.inView : ''}`}
      id="projects"
    >
      {/* Header Section: Judul & Tautan Semua Repositori GitHub */}
      <div className={styles.head}>
        <div className={styles.titleArea}>
          <h2>
            <span className={styles.titleText}>PROJECTS</span>
          </h2>
          <span className={styles.subTitle}>制作実績 / PORTFOLIO WORKS</span>
        </div>

        <div>
          <a
            className={styles.moreLink}
            href={portfolioData.contact.github}
            target="_blank"
            rel="noopener noreferrer"
            title="Explore all repositories on GitHub"
          >
            <span className={styles.morePlus}>+</span>
            <span>GITHUB REPOS</span>
          </a>
        </div>
      </div>

      {/* Konten Carousel: 3D Coverflow, Navigasi Kontrol, & Kartu Rincian */}
      <div className={styles.content}>
        <ProjectCoverflow
          currentProject={currentProject}
          prevProject={prevProject}
          nextProject={nextProject}
          onPrev={handlePrev}
          onNext={handleNext}
          onCardClick={handleCardClick}
        />

        <ProjectControls
          currentIndex={currentIndex}
          total={total}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectIndex={setCurrentIndex}
        />

        <ProjectDetailCard
          currentProject={currentProject}
          currentIndex={currentIndex}
          onOpenVideoModal={openVideoModal}
        />
      </div>
    </section>
  );
}
