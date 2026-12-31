import type { MetadataRoute } from 'next';
import { COLOR } from '@/lib/tokens';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'YAA ERP',
    short_name: 'YAA ERP',
    start_url: '/',
    display: 'browser',
    background_color: COLOR.page,
    theme_color: COLOR.ink,
    icons: [{ src: '/logo-icon.png', sizes: '256x256', type: 'image/png' }],
  };
}
