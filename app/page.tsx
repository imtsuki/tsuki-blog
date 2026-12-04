import { type Metadata } from 'next';
import Link from 'next/link';

import { getPostsMetadata } from 'lib/content';
import siteConfig from 'site.config';

export const metadata: Metadata = {
  title: `Posts | ${siteConfig.title}`,
};

const IndexPage = async () => {
  const posts = await getPostsMetadata();

  return (
    <ul className="mx-auto max-w-lg">
      {posts.map((post) => (
        <li className="flex items-baseline gap-x-4 max-[320px]:flex-col" key={post.slug}>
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
