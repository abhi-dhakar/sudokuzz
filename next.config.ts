
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: [
    '*.e2b.app',
    '10.251.244.179',
  ],
  async redirects() {
    return [
      { source: '/cookies', destination: '/cookie-policy', permanent: true },
      { source: '/en/cookies', destination: '/en/cookie-policy', permanent: true },
      { source: '/de/cookies', destination: '/de/cookie-policy', permanent: true },
      { source: '/fr/cookies', destination: '/fr/cookie-policy', permanent: true },
      { source: '/es/cookies', destination: '/es/cookie-policy', permanent: true },
      { source: '/ja/cookies', destination: '/ja/cookie-policy', permanent: true },
    ];
  },
};

export default nextConfig;
