import Image from 'next/image';
import type { ImageProps } from 'next/image';
import type { MDXComponents } from 'mdx/types';
import { CodeBlock } from './src/components/portfolio/CodeBlock';

const components: MDXComponents = {
  pre: (props) => <CodeBlock>{props.children}</CodeBlock>,
  img: (props) => {
    const source = props.src;
    if (!source || typeof source !== 'string') return null;

    return (
      <Image
        {...(props as ImageProps)}
        src={source}
        alt={props.alt ?? ''}
        width={Number(props.width) || 1200}
        height={Number(props.height) || 760}
        sizes="(max-width: 760px) 100vw, 800px"
      />
    );
  },
};

export function useMDXComponents(): MDXComponents {
  return components;
}
