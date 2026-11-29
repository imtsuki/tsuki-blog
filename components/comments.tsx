'use client';

import Giscus from '@giscus/react';

import siteConfig from 'site.config.js';

export type CommentsProps = {
  term: string;
};

export const Comments = ({ term }: CommentsProps) => {
  return (
    <section
      aria-label="Comments"
      className="mx-auto mt-12 max-w-prose border-t border-zinc-200 pt-12 dark:border-zinc-700"
    >
      <Giscus {...siteConfig.giscus} mapping="specific" term={term} />
    </section>
  );
};
