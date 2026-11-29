import fs from 'node:fs';
import path from 'node:path';

import matter from 'gray-matter';

// POSTS_PATH is useful when you want to get the path to a specific file
export const POSTS_ROOT = path.join(process.cwd(), 'posts');

// postFiles is the list of all mdx files inside the POSTS_PATH directory
export const postFiles = fs
  .readdirSync(POSTS_ROOT)
  // Only include md(x) files
  .filter((path) => /\.mdx?$/.test(path));

export const postSlugs = postFiles.map((filename) =>
  filename.replace(/\.mdx?$/, ''),
);

export const getFilePathBySlug = (slug: string) => {
  const mdxFilePath = path.join(POSTS_ROOT, `${slug}.mdx`);
  const mdFilePath = path.join(POSTS_ROOT, `${slug}.md`);
  // prefer mdx over md
  const filePath = fs.existsSync(mdxFilePath) ? mdxFilePath : mdFilePath;
  return filePath;
};

const getSourceBySlug = async (slug: string) => {
  const filePath = getFilePathBySlug(slug);

  const source = await fs.promises.readFile(filePath, 'utf8');
  return source;
};

const getSourceBySlugSync = (slug: string) => {
  const filePath = getFilePathBySlug(slug);

  const source = fs.readFileSync(filePath, 'utf8');
  return source;
};

export const postSlugExists = (slug: string) => {
  return postSlugs.includes(slug);
};

export type Frontmatter = {
  title: string;
  date: string;
  description?: string;
  tags: string[];
};

const parseFrontmatter = (
  data: Record<string, unknown>,
  slug: string,
): Frontmatter => {
  if (!(data.date instanceof Date)) {
    throw new Error(`Invalid frontmatter date for post "${slug}"`);
  }

  return {
    ...(data as Omit<Frontmatter, 'date'>),
    date: data.date.toISOString().slice(0, 10),
    description: (data.description as string | null) || undefined,
  };
};

export const getPostBySlug = async (slug: string) => {
  const source = await getSourceBySlug(slug);
  const { data, content } = matter(source);

  return {
    frontmatter: parseFrontmatter(data, slug),
    content,
  };
};

export const postsMetadata = postSlugs
  .map((slug) => {
    const source = getSourceBySlugSync(slug);
    const { data } = matter(source);

    return {
      frontmatter: parseFrontmatter(data, slug),
      slug,
    };
  })
  .sort((a, b) => b.frontmatter.date.localeCompare(a.frontmatter.date));
