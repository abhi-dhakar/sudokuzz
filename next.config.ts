
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: [
    '*.e2b.app',
    '10.251.244.179',
  ],
};

export default nextConfig;
