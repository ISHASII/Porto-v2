/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'www.sonymusic.co.jp',
      },
      {
        protocol: 'https',
        hostname: 'www.chicoxxx.com',
      },
    ],
  },
};

export default nextConfig;
