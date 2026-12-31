import { LEGAL } from '@/content/legal';
import { modulePath, MODULES } from '@/content/modules';
import { RESOURCES } from '@/content/nav';
import { INDUSTRIES, POSTS } from '@/content/pages';
import { toolPath, TOOLS } from '@/content/tools';

/** Every page that should be indexed, for the sitemap and llms.txt. */
export const ROUTES: { path: string; name: string; note: string; date?: string }[] = [
  { path: '/', name: 'Home', note: 'Overview of YAA ERP' },
  { path: '/features', name: 'All features', note: 'Every module in both suites' },
  { path: '/sale-management', name: 'Sale Management', note: 'Suite for traders, retailers and distributors' },
  { path: '/client-management', name: 'Client Management', note: 'Suite for agencies and service businesses' },
  ...MODULES.map((m) => ({ path: modulePath(m), name: m.name, note: m.summary })),
  {
    path: '/why-yaa-erp',
    name: 'Why YAA ERP',
    note: 'Comparison with other kinds of software, and when they suit better',
  },
  ...INDUSTRIES.map((i) => ({ path: `/industries/${i.slug}`, name: i.name, note: i.answer })),
  { path: '/pricing', name: 'Pricing', note: '7-day free trial; prices on request' },
  { path: '/resources', name: 'Resources', note: 'Free tools, message templates, checklists and GST help' },
  ...RESOURCES.flatMap((g) => g.items).map((i) => ({ path: i.href, name: i.name, note: i.note })),
  ...TOOLS.map((t) => ({ path: toolPath(t.slug), name: t.name, note: t.summary })),
  ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, name: p.title, note: p.description, date: p.date })),
  { path: '/contact', name: 'Talk to us', note: 'Contact the YAA ERP team by form or email' },
  { path: '/demo', name: 'Book a demo', note: 'Request form' },
  ...(LEGAL.approved
    ? [
        { path: '/privacy', name: 'Privacy policy', note: 'What is collected, why and who sees it' },
        { path: '/terms', name: 'Terms and conditions', note: 'The terms for the website and the software' },
      ]
    : []),
];
