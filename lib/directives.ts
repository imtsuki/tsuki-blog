import { visit } from 'unist-util-visit';

import type { Paragraph, Root, Text } from 'mdast';
import type {
  ContainerDirective,
  LeafDirective,
  TextDirective,
} from 'mdast-util-directive';
import type { MdxJsxFlowElement, MdxJsxTextElement } from 'mdast-util-mdx-jsx';

import type { AnnotationProps } from 'components/annotation';
import type { CalloutProps } from 'components/callout';

export const exhaustiveVariants =
  <T>() =>
  <U extends T[]>(
    array: U & ([T] extends [U[number]] ? unknown : 'missing array member(s)'),
  ) =>
    array;

export const CALLOUT_TYPES = exhaustiveVariants<
  NonNullable<CalloutProps['type']>
>()(['note', 'info', 'tip', 'warning', 'danger']);

export const ANNOTATION_TYPES = exhaustiveVariants<
  NonNullable<AnnotationProps['type']>
>()(['box', 'circle', 'highlight', 'underline']);

const isAnnotationType = (
  name: string,
): name is (typeof ANNOTATION_TYPES)[number] =>
  (ANNOTATION_TYPES as readonly string[]).includes(name);

const isCalloutType = (name: string): name is (typeof CALLOUT_TYPES)[number] =>
  (CALLOUT_TYPES as readonly string[]).includes(name);

const toAnnotation = (node: TextDirective): MdxJsxTextElement => ({
  type: 'mdxJsxTextElement',
  name: 'Annotation',
  attributes: [{ type: 'mdxJsxAttribute', name: 'type', value: node.name }],
  children: node.children,
});

const toCallout = (node: ContainerDirective): MdxJsxFlowElement => ({
  type: 'mdxJsxFlowElement',
  name: 'Callout',
  attributes: [{ type: 'mdxJsxAttribute', name: 'type', value: node.name }],
  children: node.children,
});

const toTweet = (node: LeafDirective): MdxJsxFlowElement => ({
  type: 'mdxJsxFlowElement',
  name: 'Tweet',
  attributes: [
    { type: 'mdxJsxAttribute', name: 'id', value: node.attributes?.id },
  ],
  children: [],
});

export const remarkTransformDirectives = () => {
  return (tree: Root) => {
    visit(tree, 'textDirective', (node, index, parent) => {
      if (index === undefined || !parent) return;

      if (isAnnotationType(node.name)) {
        parent.children[index] = toAnnotation(node);
        return;
      }

      const fallback: Text = { type: 'text', value: `:${node.name}` };
      parent.children[index] = fallback;
    });

    visit(tree, 'leafDirective', (node, index, parent) => {
      if (index === undefined || !parent) return;

      if (node.name === 'tweet') {
        parent.children[index] = toTweet(node);
        return;
      }

      const fallback: Paragraph = {
        type: 'paragraph',
        children: [{ type: 'text', value: `::${node.name}` }],
      };
      parent.children[index] = fallback;
    });

    visit(tree, 'containerDirective', (node, index, parent) => {
      if (index === undefined || !parent) return;

      if (isCalloutType(node.name)) {
        parent.children[index] = toCallout(node);
        return;
      }

      const fallback: Paragraph = {
        type: 'paragraph',
        children: [{ type: 'text', value: `:::${node.name}` }],
      };
      parent.children[index] = fallback;
    });
  };
};
