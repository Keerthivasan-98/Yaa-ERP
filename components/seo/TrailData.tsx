import { SITE } from '@/lib/site';
import { JsonLd } from './JsonLd';

/** Tells search engines where a page stands in the site: Home, then `trail`. Visitors don’t see it. */
export const TrailData = ({ trail }: { trail: { name: string; href?: string }[] }) => (
  <JsonLd
    data={{
      '@type': 'BreadcrumbList',
      itemListElement: [{ name: 'Home', href: '/' }, ...trail].map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.name,
        ...(c.href ? { item: SITE.url + c.href } : {}),
      })),
    }}
  />
);
