'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import BackgroundDeco from '../BackgroundDeco';
import Header from '../Header';
import MenuOverlay from '../MenuOverlay';
import VideoModal from '../VideoModal';
import Footer from '../Footer';

/**
 * Komponen GlobalUI
 * Mengisolasi elemen navigasi publik (Header, Hamburger, Social Icons, BackgroundDeco Gunung Fuji, MenuOverlay, Footer)
 * sehingga HANYA muncul di halaman publik portofolio dan 100% TIDAK PERNAH muncul di seluruh halaman /admin.
 */
export default function GlobalUI({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isAdminRoute, setIsAdminRoute] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname.startsWith('/admin');
    }
    return pathname?.startsWith('/admin') ?? false;
  });

  useEffect(() => {
    const isCurrentAdmin = Boolean(
      (pathname && pathname.startsWith('/admin')) ||
      (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin'))
    );
    setIsAdminRoute(isCurrentAdmin);
  }, [pathname]);

  // Jika berada di rute Admin CMS (/admin, /admin/login, /admin/dashboard, dll.),
  // jangan render header, hamburger, ikon sosial, dekorasi gunung fuji, maupun footer publik.
  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <BackgroundDeco />
      <Header />
      <MenuOverlay />
      <VideoModal />
      {children}
      <Footer />
    </>
  );
}

