import { type Metadata } from 'next';
import Link from 'next/link';

import { postsMetadata } from 'lib/content';
import siteConfig from 'site.config.js';

export const metadata: Metadata = {
  title: `Posts | ${siteConfig.title}`,
};

const IndexPage = () => {
  return (
    <ul className="mx-auto max-w-lg">
      {postsMetadata.map((post) => (
        <li className="flex space-x-4 max-[320px]:flex-col" key={post.slug}>
          <time
            className="shrink-0 grow-0 text-zinc-500 lining-nums tabular-nums dark:text-zinc-400"
            dateTime={post.frontmatter.date}
          >
            {post.frontmatter.date}
          </time>
          <Link className="text-lg" href={`/posts/${post.slug}`}>
            {post.frontmatter.title}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default IndexPage;
