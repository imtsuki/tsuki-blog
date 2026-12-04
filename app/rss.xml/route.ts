import { Feed } from 'feed';

import { getPostsMetadata } from 'lib/content';
import siteConfig from 'site.config';

export const dynamic = 'force-static';

export const GET = async () => {
  const getPublicUrlBySlug = (slug: string) => `${siteConfig.url}/posts/${slug}`;

  const feed = new Feed({
    title: siteConfig.title,
    description: siteConfig.description,
    id: siteConfig.url,
    link: siteConfig.url,
    image: `${siteConfig.url}/icon-512.png`,
    favicon: `${siteConfig.url}/icon.svg`,
    copyright: siteConfig.author.name,
    author: {
      name: siteConfig.author.name,
      link: siteConfig.url,
    },
  });

  const posts = await getPostsMetadata();
  posts.forEach(({ frontmatter, slug }) => {
    feed.addItem({
      title: frontmatter.title,
      description: frontmatter.description,
      id: getPublicUrlBySlug(slug),
      link: getPublicUrlBySlug(slug),
      date: new Date(frontmatter.date),
    });
  });

  const rss = feed.rss2();

  return new Response(rss, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
