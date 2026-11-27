/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'] },
  async redirects() {
    return [
      // www → 대표 주소(chronozone.kr)
      { source: '/:path*', has: [{ type: 'host', value: 'www.chronozone.kr' }], destination: 'https://chronozone.kr/:path*', permanent: true },
      // 예전 .html 주소 → 새 주소
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/brand-rolex.html', destination: '/brand/rolex', permanent: true },
      { source: '/area-bundang.html', destination: '/region/bundang', permanent: true },
      { source: '/guide-no-warranty.html', destination: '/condition/no-warranty', permanent: true },
    ];
  },
};
export default nextConfig;
