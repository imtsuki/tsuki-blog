import { cva, type VariantProps } from 'class-variance-authority';

import type { JSX } from 'react';

const callout = cva(
  [
    'my-5',
    'px-4',
    'py-3',
    'font-sans',
    'text-sm',
    'leading-normal',
    'rounded-md',
    '*:last:mb-0',
    '*:first:mt-0',
    '*:first:before:font-bold',
  ],
  {
    variants: {
      type: {
        note: [
          'bg-zinc-100',
          'dark:bg-zinc-800',
          "*:first:before:content-['Note:_']",
        ],
        info: [
          'bg-blue-100/50',
          'dark:bg-blue-700/25',
          'dark:text-blue-50',
          "*:first:before:content-['Info:_']",
        ],
        tip: [
          'bg-green-100/75',
          'dark:bg-green-700/25',
          'dark:text-green-50',
          "*:first:before:content-['Tip:_']",
        ],
        warning: [
          'bg-amber-100/50',
          'dark:bg-amber-700/25',
          'dark:text-amber-50',
          "*:first:before:content-['Warning:_']",
        ],
        danger: [
          'bg-red-100/50',
          'dark:bg-red-700/25',
          'dark:text-red-50',
          "*:first:before:content-['Danger:_']",
        ],
      },
    },
    defaultVariants: {
      type: 'warning',
    },
  },
);

export type CalloutProps = JSX.IntrinsicElements['aside'] &
  VariantProps<typeof callout>;

export const Callout = ({ type = 'warning', children }: CalloutProps) => (
  <aside role="note" className={callout({ type })}>
    {children}
  </aside>
);
