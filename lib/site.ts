import type { Metadata } from 'next';

export const SITE = {
  name: 'YAA ERP',
  company: 'YAA Creations',
  companyUrl: 'https://yaacreations.com',
  tagline: 'Plan • Manage • Grow',
  email: 'support@yaacreations.com',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3100').replace(/\/$/, ''),
  /** Home page search description. */
  metaDescription:
    'GST billing, inventory, purchases, collections, leads and client subscriptions in one login. Browser-based software for Indian businesses. Free for 7 days.',
  description:
    'YAA ERP brings GST billing, inventory, purchases, collections, leads and client subscriptions together in one login for Indian businesses.',
};

/** Change this when page content changes, so search engines and visitors get a true date. */
export const UPDATED = '2026-12-29';

/** Written out by hand, because the browser’s date formatter is slow to start and this file is part of every page. */
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const [year, month, day] = UPDATED.split('-').map(Number);

export const updatedLabel = `${day} ${MONTHS[month - 1]} ${year}`;

/** What a page is, for search engines: its name, its description and when it last changed. */
export const pageData = (name: string, description: string, path: string) => ({
  '@type': 'WebPage',
  '@id': `${SITE.url}${path}#page`,
  url: SITE.url + path,
  name,
  description,
  inLanguage: 'en-IN',
  dateModified: UPDATED,
  isPartOf: { '@id': `${SITE.url}/#site` },
  about: { '@id': `${SITE.url}/#app` },
});

const appUrl = (process.env.NEXT_PUBLIC_APP_URL || '').replace(/\/$/, '');

/** Until the app address is configured, the trial button leads to the demo form and the log-in link is hidden. */
export const LOGIN_URL = appUrl ? `${appUrl}/login` : '';

export const TRIAL_URL = LOGIN_URL || '/demo';

export const pageMeta = (title: string, description: string, path: string, noindex = false): Metadata => ({
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title: `${title} | ${SITE.name}`,
    description,
    url: path,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_IN',
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', title: `${title} | ${SITE.name}`, description, images: ['/opengraph-image'] },
  ...(noindex ? { robots: { index: false, follow: true } } : {}),
});
