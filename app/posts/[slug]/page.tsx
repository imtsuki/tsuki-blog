import { type Metadata } from 'next';

import { compileMDX } from 'next-mdx-remote/rsc';

import { IconTag } from '@tabler/icons-react';

import { mdxOptions } from 'lib/compile';
import { getPostBySlug, postSlugs, postsMetadata } from 'lib/content';
import * as Log from 'lib/log';

import { Giscus } from 'components/giscus';
import { mdxComponents } from 'components/mdx';

import { globalMetadata } from 'app/metadata';
import siteConfig from 'site.config.js';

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
    twitter: {
      ...globalMetadata.twitter,
      title,
      description,
    },
    openGraph: {
      ...globalMetadata.openGraph,
      type: 'article',
      publishedTime: metadata.frontmatter.date,
      title,
      description,
    },
  };
};

const PostPage = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const {
    frontmatter: { title, date, tags },
    content: source,
  } = await getPostBySlug(params.slug);

  const { content } = await compileMDX({
    source,
    options: { mdxOptions },
    components: mdxComponents,
  });

  return (
    <article className="prose prose-zinc mx-auto max-w-prose dark:prose-invert prose-headings:font-black">
      <h1>
        <span className="shadow-highlight shadow-franklin dark:shadow-blurple">
          {title}
        </span>
      </h1>
      <time
        className="mr-2 text-sm text-zinc-500 dark:text-zinc-400"
        dateTime={date}
      >
        {date}
      </time>
      <span className="font-fira-code space-x-2 text-sm capitalize text-zinc-500 dark:text-zinc-400">
        {tags.map((tag) => (
          <span key={tag} className="inline-flex items-baseline">
            <IconTag className="mr-0.5 inline self-center" size="1em" />
            {tag}
          </span>
        ))}
      </span>
      {content}
      <hr />
      <Giscus {...siteConfig.giscus} mapping="specific" term={title} />
    </article>
  );
};

export const generateStaticParams = async () => {
  return postSlugs.map((slug) => ({ slug }));
};

export default PostPage;
