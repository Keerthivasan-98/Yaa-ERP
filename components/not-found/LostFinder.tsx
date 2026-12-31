'use client';
import { type Entry, Finder } from '@/components/ui/Finder';
import { ALSO } from '@/content/features';
import { modulePath, MODULES } from '@/content/modules';
import { RESOURCES } from '@/content/nav';
import { INDUSTRIES, POSTS } from '@/content/pages';
import { toolPath, TOOLS } from '@/content/tools';

/** Every page a visitor may have been after, with one line about each. */
const PAGES: Entry[] = [
  ...MODULES.map((m) => ({
    name: m.name,
    text: m.summary,
    also: ALSO[m.slug],
    href: modulePath(m),
    more: `Open ${m.name}`,
  })),
  ...TOOLS.map((t) => ({ name: t.name, text: t.summary, href: toolPath(t.slug), more: 'Open the tool' })),
  ...RESOURCES.flatMap((g) => g.items).map((r) => ({
    name: r.name,
    text: `${r.note}.`,
    also: r.href === '/glossary' ? 'hsn sac word meaning glossary' : '',
    href: r.href,
    more: `Open ${r.name}`,
  })),
  ...INDUSTRIES.map((i) => ({ name: i.name, text: i.answer, href: `/industries/${i.slug}`, more: `Open ${i.name}` })),
  ...POSTS.map((p) => ({
    name: p.title,
    text: p.description,
    also: 'guide blog article',
    href: `/blog/${p.slug}`,
    more: 'Read the guide',
  })),
  {
    name: 'Pricing',
    text: 'What a plan depends on, and how to ask for a price.',
    also: 'price cost plan',
    href: '/pricing',
    more: 'Open Pricing',
  },
  {
    name: 'Why YAA ERP',
    text: 'How it compares with billing apps, desktop accounting and lead tracking apps.',
    also: 'compare alternative',
    href: '/why-yaa-erp',
    more: 'Open Why YAA ERP',
  },
  {
    name: 'Book a demo',
    text: 'Choose what you’d like to see, and we’ll show you those parts.',
    also: 'trial call',
    href: '/demo',
    more: 'Open the demo page',
  },
  {
    name: 'Talk to us',
    text: 'Send us a question, or write to us by email.',
    also: 'contact support help email phone',
    href: '/contact',
    more: 'Open Talk to us',
  },
  {
    name: 'Privacy policy',
    text: 'What this website collects, and what it doesn’t.',
    also: 'data cookies',
    href: '/privacy',
    more: 'Open the policy',
  },
  {
    name: 'Terms and conditions',
    text: 'The rules for using this website and YAA ERP.',
    also: 'legal',
    href: '/terms',
    more: 'Open the terms',
  },
];

export const LostFinder = () => (
  <Finder
    tool="page-not-found"
    label="What were you looking for?"
    tries={['GST calculator', 'inventory', 'payment reminder', 'pharmacy', 'pricing']}
    items={PAGES}
  />
);
