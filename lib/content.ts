import fs from 'node:fs';
import path from 'node:path';
import { cache } from 'react';

import { VFile } from 'vfile';
import { matter } from 'vfile-matter';

declare module 'vfile' {
  interface DataMap {
    matter?: Record<string, unknown>;
  }
}

const POSTS_ROOT = path.join(process.cwd(), 'posts');

export type Frontmatter = {
  title: string;
  date: string;
  description?: string;
  tags: string[];
};

export type PostMetadata = {
  slug: string;
  frontmatter: Frontmatter;
};

export type Post = PostMetadata & {
  file: VFile;
};

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const readPostFile = async (filePath: string, strip = false) => {
  const value = await fs.promises.readFile(filePath, 'utf8');
  const file = new VFile({ path: filePath, value });
  matter(file, { strip });

  const data = file.data.matter ?? {};
  if (typeof data.date !== 'string' || !DATE_RE.test(data.date)) {
    throw new Error(`Invalid frontmatter date for post "${file.stem ?? file.path}"`);
  }

  return { frontmatter: data as Frontmatter, file };
};

const getPostFilePaths = cache(async () => {
  const entries = await fs.promises.readdir(POSTS_ROOT);
  return new Map(
    entries
      .filter((entry) => /\.mdx?$/.test(entry))
      // ensure .mdx overwrites .md when both exist for the same slug
      .toSorted((a, b) => Number(a.endsWith('.mdx')) - Number(b.endsWith('.mdx')))
      .flatMap((entry) => {
        const file = new VFile({ path: path.join(POSTS_ROOT, entry) });
        return file.stem ? [[file.stem, file.path] as const] : [];
      }),
  );
});

export const getPostsMetadata = cache(async (): Promise<PostMetadata[]> => {
  const filePaths = await getPostFilePaths();
  const posts = await Promise.all(
    [...filePaths.entries()].map(async ([slug, filePath]) => {
      const { frontmatter } = await readPostFile(filePath);
      return { slug, frontmatter };
    }),
  );
  return posts.sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
});

export const getPost = cache(async (slug: string): Promise<Post> => {
  const filePaths = await getPostFilePaths();
  const filePath = filePaths.get(slug);
  if (!filePath) {
    throw new Error(`Post not found for slug "${slug}"`);
  }
  return {
    slug,
    ...(await readPostFile(filePath, true)),
  };
});
