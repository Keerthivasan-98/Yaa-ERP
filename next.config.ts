import type { NextConfig } from 'next';

const config: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: __dirname },
  images: { formats: ['image/avif', 'image/webp'] },
};

export default config;
