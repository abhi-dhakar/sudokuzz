import type { NextConfig } from 'next';
const nextConfig: NextConfig = { devIndicators: false, distDir: process.env.NODE_ENV === 'production' ? '.next/production' : '.next/development', allowedDevOrigins: ['*.e2b.app'] };
export default nextConfig;
