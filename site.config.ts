import type { GiscusProps } from '@giscus/react';

const siteConfig = {
  title: '静海',
  description: "Tsuki's Blog",
  url: 'https://tsuki.blog',
  author: {
    name: 'imtsuki',
    email: 'me@qjx.app',
  },
  links: {
    github: 'https://github.com/imtsuki',
    twitter: 'https://twitter.com/imtsuki',
    mastodon: 'https://mastodon.social/@imtsuki',
    linkedin: 'https://www.linkedin.com/in/jxqiu/',
    instagram: 'https://www.instagram.com/iimtsuki/',
    telegram: 'https://t.me/imtsuki',
  },
  twitter: {
    handle: '@imtsuki',
  },
  giscus: {
    repo: 'imtsuki/tsuki-blog',
    repoId: 'MDEwOlJlcG9zaXRvcnkxNTA1OTAxMTg=',
    category: 'Announcements',
    categoryId: 'DIC_kwDOCPnSps4CSV3-',
    strict: '1',
    reactionsEnabled: '1',
    emitMetadata: '0',
    inputPosition: 'top',
    theme: 'preferred_color_scheme',
    lang: 'en',
    loading: 'lazy',
  } satisfies Omit<GiscusProps, 'mapping' | 'term'>,
};

export default siteConfig;
