/**
 * @file src/hooks/useInView.ts
 * @description Hook ringan berbasis IntersectionObserver untuk mendeteksi elemen saat masuk ke viewport.
 * Digunakan untuk memicu animasi scroll-reveal (fade-in, staggered cascade, dsb.) secara efisien.
 */

'use client';

import { useState, useEffect, useRef, RefObject } from 'react';

export interface UseInViewOptions {
  /** Nilai rasio keterlihatan (0.0 sampai 1.0) untuk memicu inView */
  threshold?: number | number[];
  /** Margin batas deteksi viewport */
  rootMargin?: string;
  /** Apakah hanya terpicu satu kali (default: true) */
  triggerOnce?: boolean;
}

/**
 * Hook useInView
 * @returns [ref, inView] tuple untuk disambungkan ke elemen DOM
 */
export function useInView<T extends HTMLElement = HTMLElement>(
  options: UseInViewOptions = {}
): [RefObject<T>, boolean] {
  const { threshold = 0.15, rootMargin = '0px 0px -40px 0px', triggerOnce = true } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Fallback jika browser tidak mendukung IntersectionObserver
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setInView(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [threshold, rootMargin, triggerOnce]);

  return [ref, inView];
}

export default useInView;

