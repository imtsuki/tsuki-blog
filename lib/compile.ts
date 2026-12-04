import path from 'node:path';
import { readFileSync } from 'node:fs';
import * as runtime from 'react/jsx-runtime';

import { type EvaluateOptions } from '@mdx-js/mdx';

import remarkDirective from 'remark-directive';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

import rehypeKatex from 'rehype-katex';
import rehypeShiki from '@shikijs/rehype';
import rehypeUnwrapImages from 'rehype-unwrap-images';

import { visit } from 'unist-util-visit';
import type { Element, Root } from 'hast';
import type { VFile } from 'vfile';

import { imageSize } from 'image-size';

import { remarkTransformDirectives } from 'lib/directives';

const injectImageSizeAttributes = (node: Element, file: VFile) => {
  if (!node.properties || !node.properties.src) {
    console.warn(`img node without src in ${file.path ?? '<unknown>'}`, node);
    return;
  }
  const src = node.properties.src as string;
  if (src.startsWith('/')) {
    const buffer = readFileSync(path.join(process.cwd(), 'public', src));
    const { width, height } = imageSize(buffer);
    node.properties.width = width;
    node.properties.height = height;
  } else {
    console.warn(`Image ${src} in ${file.path ?? '<unknown>'} is not local.`);
  }
};

const rehypeImageSize = () => (tree: Root, file: VFile) => {
  visit(tree, 'element', (node) => {
    if (node.tagName === 'img') {
      injectImageSizeAttributes(node, file);
    }
  });
};

export const mdxOptions = {
  ...runtime,
  remarkPlugins: [remarkGfm, remarkDirective, remarkTransformDirectives, remarkMath],
  rehypePlugins: [
    rehypeUnwrapImages,
    rehypeImageSize,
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
