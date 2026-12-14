/**
 * @file src/app/page.tsx
 * @description Halaman utama (Top Page) Developer Portfolio.
 * Mengintegrasikan seluruh 7 section utama berurutan dengan desain visual autentik CHiCO with HoneyWorks:
 * 1. Hero Key Visual (HeroKV) - #hero
 * 2. About Me (AboutSection) - #about
 * 3. Education (EducationSection) - #education
 * 4. Tech Stack (TechStackSection) - #tech
 * 5. Experience (ExperienceSection) - #experience
 * 6. Projects Showcase (ProjectSection) - #projects
 * 7. Contact & Message Form (ContactSection) - #contact
 * (Bagian global bottom bar, hak cipta, dan maskot PAGE TOP dirender di RootLayout).
 */

import React from 'react';
import HeroKV from '../components/HeroKV';
import AboutSection from '../components/AboutSection';
import EducationSection from '../components/EducationSection';
import TechStackSection from '../components/TechStackSection';
import ExperienceSection from '../components/ExperienceSection';
import ProjectSection from '../components/ProjectSection';
import ContactSection from '../components/ContactSection';

/**
 * Komponen Halaman Utama Portofolio (Home)
 */
export default function Home() {
  return (
    <main className="p-main --top">
      <HeroKV />
      <AboutSection />
      <EducationSection />
      <TechStackSection />
      <ExperienceSection />
      <ProjectSection />
      <ContactSection />
    </main>
  );
}
