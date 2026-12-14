/**
 * @file src/app/layout.tsx
 * @description Layout akar (RootLayout) aplikasi Next.js CHiCO with HoneyWorks Clone.
 * Menginisialisasi font Google Outfit & Noto Sans JP, menyuntikkan tema ArtistProvider,
 * serta menyusun elemen antarmuka global (BackgroundDeco, Header, MenuOverlay, VideoModal, Footer).
 */

import type { Metadata } from 'next';
import { Outfit, Noto_Sans_JP } from 'next/font/google';
import '../styles/globals.css';
import '../styles/chico.css';
import { ArtistProvider } from '../context/ArtistContext';
import GlobalUI from '../components/GlobalUI/GlobalUI';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const notoSansJP = Noto_Sans_JP({
  subsets: ['latin'],
  weight: ['100', '300', '400', '500', '700', '900'],
  variable: '--font-noto',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muhammad Ilham | Fullstack Software Engineer Portfolio',
  description: 'Creative Developer Portfolio crafted with Next.js, TypeScript, and interactive audio-visual aesthetics.',
  icons: {
    icon: '/favicon.png',
  },
};

/**
 * Komponen RootLayout
 * Membungkus seluruh rute halaman Next.js.
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${outfit.variable} ${notoSansJP.variable}`}>
      <body>
        <ArtistProvider>
          <GlobalUI>
            {children}
          </GlobalUI>
        </ArtistProvider>
      </body>
    </html>
  );
}
