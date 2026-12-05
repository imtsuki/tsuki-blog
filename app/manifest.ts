import type { MetadataRoute } from 'next';

import siteConfig from 'site.config';

const manifest = (): MetadataRoute.Manifest => ({
  name: siteConfig.title,
  short_name: siteConfig.title,
  description: siteConfig.description,
  start_url: '/',
  display: 'standalone',
  icons: [
    {
      src: '/icon-192.png',
      sizes: '192x192',
      type: 'image/png',
    },
    {
      src: '/icon-512.png',
      sizes: '512x512',
      type: 'image/png',
    },
  ],
});

export default manifest;
