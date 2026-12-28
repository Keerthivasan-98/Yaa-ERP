import type { MetadataRoute } from 'next';
import { ROUTES } from '@/lib/routes';
import { SITE, UPDATED } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((r) => ({ url: SITE.url + (r.path === '/' ? '' : r.path), lastModified: r.date ?? UPDATED }));
}
