import { type Metadata } from 'next';
import Link from 'next/link';

import { getPostsMetadata } from 'lib/content';

export const metadata: Metadata = {
  title: 'Tags',
  description: 'Tags',
};

const TagsPage = async () => {
  const posts = await getPostsMetadata();
  const tags = posts.reduce(
    (
      acc: Record<string, { title: string; slug: string; date: string }[]>,
      { slug, frontmatter: { title, date, tags } },
    ) => {
      tags.forEach((tag) => {
        if (!acc[tag]) {
          acc[tag] = [];
        }
        acc[tag].push({ slug, title, date });
      });
      return acc;
    },
    {},
  );

  return (
    <article className="mx-auto prose max-w-prose prose-zinc dark:prose-invert prose-headings:font-black">
      <h1>Tags</h1>
      {Object.entries(tags).map(([tag, taggedPosts]) => (
        <div key={tag}>
          <h2>{tag}</h2>
          <ul>
            {taggedPosts.map(({ title, slug, date }) => (
              <li className="flex items-baseline gap-x-4 max-[320px]:flex-col" key={slug}>
                <time
                  className="shrink-0 grow-0 text-zinc-500 lining-nums tabular-nums dark:text-zinc-400"
                  dateTime={date}
                >
                  {date}
                </time>
                <Link className="text-lg" href={`/posts/${slug}`}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <hr />
    </article>
  );
};

export default TagsPage;
