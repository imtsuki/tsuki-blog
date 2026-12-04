import { type Metadata } from 'next';

import { IconTag } from '@tabler/icons-react';

import { getPostBySlug, postSlugs, postsMetadata } from 'lib/content';
import * as Log from 'lib/log';

import { Comments } from 'components/comments';
import { MDXContent } from 'components/mdx';

import { globalMetadata } from 'app/metadata';

export const dynamicParams = false;

export const generateMetadata = async (props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const params = await props.params;
  const metadata = postsMetadata.find((post) => post.slug === params.slug);

  if (!metadata) {
    Log.warn('no metadata found for slug', params.slug);
    return {};
  }

  const title = metadata.frontmatter.title;
  const description = metadata.frontmatter.description ?? title;

  return {
    title,
    description,
    openGraph: {
      ...globalMetadata.openGraph,
      type: 'article',
      publishedTime: metadata.frontmatter.date,
    },
  };
};

const PostPage = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const {
    frontmatter: { title, date, tags },
    content: source,
  } = await getPostBySlug(params.slug);

  return (
    <>
      <article className="mx-auto prose max-w-prose prose-zinc dark:prose-invert prose-headings:font-black">
        <header>
          <h1>
            <span className="shadow-highlight shadow-franklin dark:shadow-blurple">{title}</span>
          </h1>
          <div className="not-prose flex flex-wrap items-baseline gap-x-2 text-sm text-zinc-500 dark:text-zinc-400">
            <time dateTime={date}>{date}</time>
            <ul className="flex flex-wrap items-baseline gap-x-2 font-fira-code capitalize">
              {tags.map((tag) => (
                <li key={tag} className="inline-flex items-baseline">
                  <IconTag aria-hidden="true" className="mr-0.5 self-center" size="1em" />
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </header>
        <MDXContent source={source} />
      </article>
      <Comments term={title} />
    </>
  );
};

export const generateStaticParams = async () => {
  return postSlugs.map((slug) => ({ slug }));
};

export default PostPage;
