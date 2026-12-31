import type { NextConfig } from 'next';

/** The address in links for search engines and in emails. Vercel knows the site’s address, so it is used until another one is set. */
const { NEXT_PUBLIC_SITE_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;
const siteUrl =
  NEXT_PUBLIC_SITE_URL || (VERCEL_PROJECT_PRODUCTION_URL ? `https://${VERCEL_PROJECT_PRODUCTION_URL}` : '');

/** `npm run build:cpanel` makes plain files in `out`, for a host without Node.js. There a PHP script sends the forms, so routes in `*.node.ts` are left out. */
const plainFiles = !!process.env.PLAIN_FILES;

const config: NextConfig = {
  output: plainFiles ? 'export' : undefined,
  pageExtensions: plainFiles ? ['tsx', 'ts'] : ['node.ts', 'tsx', 'ts'],
  env: { NEXT_PUBLIC_SITE_URL: siteUrl },
  poweredByHeader: false,
  turbopack: { root: __dirname },
  // The logo inside the emails. The host copies only the files that a route is known to read.
  outputFileTracingIncludes: { '/api/enquiry': ['./public/logo-full.png'] },
  images: { unoptimized: plainFiles, formats: ['image/avif', 'image/webp'] },
};

export default config;
