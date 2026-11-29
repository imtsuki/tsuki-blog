import { MetadataRoute } from 'next';

import { postsMetadata } from 'lib/content';

import siteConfig from 'site.config.js';

const sitemap = (): MetadataRoute.Sitemap => {
  const latestPostDate = postsMetadata[0]
    ? new Date(postsMetadata[0].frontmatter.date)
    : undefined;

  const routes: MetadataRoute.Sitemap = [
    ...['', '/tags', '/rss.xml'].map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: latestPostDate,
    })),
    {
      url: `${siteConfig.url}/about`,
    },
  ];

  const posts = postsMetadata.map(({ slug, frontmatter }) => ({
    url: `${siteConfig.url}/posts/${slug}`,
    lastModified: new Date(frontmatter.date),
  }));

  return [...routes, ...posts];
};

export default sitemap;
