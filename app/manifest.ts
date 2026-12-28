import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return { name: 'YAA ERP', short_name: 'YAA ERP', start_url: '/', display: 'browser', background_color: '#efefef', theme_color: '#153a4c', icons: [{ src: '/logo-icon.png', sizes: '256x256', type: 'image/png' }] };
}
