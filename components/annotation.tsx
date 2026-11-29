'use client';

import { useCallback, useRef, type JSX } from 'react';
import { useOnInView } from 'react-intersection-observer';

import { annotate } from 'rough-notation';

export type AnnotationProps = JSX.IntrinsicElements['span'] & {
  type: 'box' | 'circle' | 'highlight' | 'underline';
};

export const Annotation = ({ type, children, ...props }: AnnotationProps) => {
  const annotationRef = useRef<ReturnType<typeof annotate> | null>(null);

  const inViewRef = useOnInView(
    (inView, entry) => {
      if (inView && entry.target instanceof HTMLElement) {
        annotationRef.current?.remove();
        const annotation = annotate(entry.target, {
          type,
          color: `var(--annotation-${type})`,
          strokeWidth: 2,
          multiline: true,
        });
        annotationRef.current = annotation;
        annotation.show();
      }
    },
    {
      root: null,
      rootMargin: '0% 0% -25% 0%',
      threshold: 0.5,
      triggerOnce: true,
    },
  );

  const setRef = useCallback(
    (node: HTMLSpanElement | null) => {
      const cleanupInView = inViewRef(node);

      return () => {
        cleanupInView?.();
        annotationRef.current?.remove();
        annotationRef.current = null;
      };
    },
    [inViewRef],
  );

  return (
    <span ref={setRef} {...props}>
      {children}
    </span>
  );
};
