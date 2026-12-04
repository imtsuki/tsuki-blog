import type { Route } from 'next';
import Image, { type ImageProps } from 'next/image';
import Link from 'next/link';
import { evaluate } from '@mdx-js/mdx';
import { Tweet } from 'react-tweet';

import { mdxOptions } from 'lib/compile';

import { Callout } from 'components/callout';
import { Annotation } from 'components/annotation';

import type { JSX } from 'react';
import type { Compatible } from 'vfile';

/** Custom components/renderers to pass to MDX. */
export const mdxComponents = {
  a: ({ href, children, ...props }: JSX.IntrinsicElements['a']) => {
    if (href && href.startsWith('/')) {
      return (
        <Link href={href as Route} {...props}>
          {children}
        </Link>
      );
    } else if (href && !href.startsWith('#')) {
      return (
        <a href={href} target="_blank" rel="noreferrer" {...props}>
          {children}
        </a>
      );
    } else {
      return (
        <a href={href} {...props}>
          {children}
        </a>
      );
    }
  },
  img: ({
    title,
    src,
    alt,
    width,
    height,
    ...props
  }: Omit<JSX.IntrinsicElements['img'], 'srcSet' | 'ref' | 'placeholder'>) => (
    <figure>
      <Image
        title={title}
        src={src as ImageProps['src']}
        alt={alt as ImageProps['alt']}
        width={width as ImageProps['width']}
        height={height as ImageProps['height']}
        loading="lazy"
        {...props}
      />
      {title && <figcaption>{title}</figcaption>}
    </figure>
  ),
  Annotation,
  Callout,
  Tweet: (props: Parameters<typeof Tweet>[0]) => (
    <div className="not-prose">
      <Tweet {...props} />
    </div>
  ),
};

export const MDXContent = async ({ file }: { file: Compatible }) => {
  const { default: Content } = await evaluate(file, mdxOptions);
  return <Content components={mdxComponents} />;
};
