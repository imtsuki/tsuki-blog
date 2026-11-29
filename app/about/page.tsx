import { type Metadata } from 'next';

import { Comments } from 'components/comments';

const title = '关于我';

export const metadata: Metadata = {
  title,
  description: 'About me',
};

const AboutPage = () => {
  return (
    <>
      <article className="prose prose-zinc dark:prose-invert prose-headings:font-black mx-auto max-w-prose">
        <h1>{title}</h1>
      </article>
      <Comments term="About" />
    </>
  );
};

export default AboutPage;
