'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { ArtistType } from '../types';

interface ArtistContextType {
  artist: ArtistType;
  setArtist: (artist: ArtistType) => void;
  isMenuOpen: boolean;
  setIsMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  activeVideoId: string | null;
  openVideoModal: (videoId: string) => void;
  closeVideoModal: () => void;
  isLoaded: boolean;
  isScrolled: boolean;
  isTop: boolean;
}

const ArtistContext = createContext<ArtistContextType | undefined>(undefined);

export function ArtistProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isTop = pathname === '/';

  const [artist, setArtist] = useState<ArtistType>('cwhw');
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(!isTop);

  useEffect(() => {
    // Initial entrance sequence
    document.body.classList.add('is-ready');
    const timer = setTimeout(() => {
      setIsLoaded(true);
      document.body.classList.add('is-load');
      if (!isTop) {
        document.body.classList.add('is-in-load');
      }
    }, 100);

    // Route-specific body class
    if (isTop) {
      document.body.classList.add('is-top');
      document.body.classList.remove('is-in');
      document.body.classList.remove('is-in-load');

      const handleScroll = () => {
        const scrollY = window.scrollY;
        const threshold = window.innerHeight * 0.7;
        const active = scrollY > threshold;
        setIsScrolled(active);
        document.body.classList.toggle('is-active', active);
      };

      handleScroll();
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        clearTimeout(timer);
        window.removeEventListener('scroll', handleScroll);
        document.body.classList.remove('is-active');
      };
    } else {
      document.body.classList.remove('is-top');
      document.body.classList.add('is-in');
      document.body.classList.add('is-in-load');
      document.body.classList.add('is-active');
      setIsScrolled(true);

      return () => {
        clearTimeout(timer);
      };
    }
  }, [pathname, isTop]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('is-menu-open');
    } else {
      document.body.classList.remove('is-menu-open');
    }
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const openVideoModal = (videoId: string) => setActiveVideoId(videoId);
  const closeVideoModal = () => setActiveVideoId(null);

  return (
    <ArtistContext.Provider
      value={{
        artist,
        setArtist,
        isMenuOpen,
        setIsMenuOpen,
        toggleMenu,
        activeVideoId,
        openVideoModal,
        closeVideoModal,
        isLoaded,
        isScrolled,
        isTop,
      }}
    >
      {children}
    </ArtistContext.Provider>
  );
}

export function useArtist() {
  const context = useContext(ArtistContext);
  if (!context) {
    throw new Error('useArtist must be used within an ArtistProvider');
  }
  return context;
}
