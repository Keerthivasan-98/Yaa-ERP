import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/site';

// AI crawlers are allowed. TODO(client): confirm this choice.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: '*', allow: '/', disallow: '/api/' }, sitemap: `${SITE.url}/sitemap.xml` };
}
