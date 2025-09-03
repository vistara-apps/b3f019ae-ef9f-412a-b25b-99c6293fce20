/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.myanimelist.net',
      },
      {
        protocol: 'https',
        hostname: 'img1.ak.crunchyroll.com',
      },
      {
        protocol: 'https',
        hostname: 'static.crunchyroll.com',
      }
    ],
  },
  experimental: {
    optimizePackageImports: ['@coinbase/onchainkit'],
  },
};

export default nextConfig;
