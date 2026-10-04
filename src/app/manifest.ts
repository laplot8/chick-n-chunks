import type { MetadataRoute } from 'next';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Chick N Chunks',
    short_name: 'CNC',
    description: 'Premium fast food ordering experience for Chick N Chunks.',
    start_url: '/',
    display: 'standalone',
    background_color: '#FFF8ED',
    theme_color: '#111111',
    icons: [{ src: '/logo-mark.svg', sizes: '128x128', type: 'image/svg+xml' }]
  };
}
