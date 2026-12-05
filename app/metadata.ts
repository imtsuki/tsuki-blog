import type { Viewport, Metadata } from 'next';
import siteConfig from 'site.config';

export const globalMetadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.title}`,
  },
  description: siteConfig.description,
  twitter: {
    card: 'summary',
    site: siteConfig.twitter.handle,
    creator: siteConfig.twitter.handle,
  },
  openGraph: {
    siteName: siteConfig.title,
    type: 'website',
  },
} satisfies Metadata;

export const globalViewport = {
  /**
   * Indicate dark mode support.
   * Improves the default styling in dark mode, such as system controls
   * and scrollbars.
   * @see https://web.dev/color-scheme/
   */
  colorScheme: 'light dark',
} satisfies Viewport;
