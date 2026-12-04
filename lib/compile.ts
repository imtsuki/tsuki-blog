import path from 'node:path';
import { readFileSync } from 'node:fs';
import { createElement } from 'react';
import * as runtime from 'react/jsx-runtime';

import { evaluate, type EvaluateOptions } from '@mdx-js/mdx';

import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import rehypeKatex from 'rehype-katex';
import rehypeShiki from '@shikijs/rehype';
import rehypeRewrite from 'rehype-rewrite';
import rehypeUnwrapImages from 'rehype-unwrap-images';

import { imageSize } from 'image-size';

import { remarkTransformDirectives } from 'lib/directives';
import * as Log from 'lib/log';

const injectImageSizeAttributes = (node: import('hast').Element) => {
  if (!node.properties || !node.properties.src) {
    Log.warn('img node without src', node);
    return;
  }
  const src = node.properties.src as string;
  if (src.startsWith('/')) {
    const buffer = readFileSync(path.join(process.cwd(), 'public', src));
    const { width, height } = imageSize(buffer);
    node.properties.width = width;
    node.properties.height = height;
  } else {
    Log.warn(`Image ${src} is not local.`);
  }
};

export const mdxOptions = {
  ...runtime,
  remarkPlugins: [remarkGfm, remarkDirective, remarkTransformDirectives, remarkMath],
  rehypePlugins: [
    rehypeUnwrapImages,
    [
      rehypeRewrite,
      {
        selector: 'img',
        rewrite: injectImageSizeAttributes,
      },
    ],
    rehypeKatex,
    [
      rehypeShiki,
      {
        themes: {
          dark: 'aurora-x',
          light: 'one-light',
        },
        defaultColor: false,
      },
    ],
  ],
} satisfies EvaluateOptions;

export const compileMDX = async (
  source: string,
  components?: Parameters<Awaited<ReturnType<typeof evaluate>>['default']>[0]['components'],
) => {
  const { default: Content } = await evaluate(source, mdxOptions);
  return createElement(Content, { components });
};
