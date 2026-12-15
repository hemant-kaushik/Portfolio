import type { MDXComponents } from 'mdx/types';
import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { SequenceDiagram } from '@/components/work/SequenceDiagram';

function MdxLink({
  href = '',
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const className =
    'text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent';
  if (href.startsWith('/')) {
    return <Link href={href} className={className} {...props} />;
  }
  return (
    <a
      href={href}
      className={className}
      target='_blank'
      rel='noopener noreferrer'
      {...props}
    />
  );
}

/** Styles for case-study MDX (src/content/work). Components here are usable in MDX without imports. */
const components: MDXComponents = {
  h2: (props) => (
    <h2
      className='mt-14 mb-4 scroll-mt-24 text-2xl font-semibold tracking-tight text-fg md:text-3xl'
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className='mt-8 mb-3 text-lg font-semibold text-fg' {...props} />
  ),
  p: (props) => <p className='my-4 leading-relaxed text-soft' {...props} />,
  ul: (props) => <ul className='my-4 space-y-2 text-soft' {...props} />,
  ol: (props) => (
    <ol
      className='my-4 list-decimal space-y-2 pl-5 text-soft marker:font-mono marker:text-accent'
      {...props}
    />
  ),
  li: (props) => (
    <li
      className="relative pl-5 leading-relaxed before:absolute before:left-0 before:font-mono before:text-accent before:content-['+'] [ol>&]:pl-1 [ol>&]:before:content-none"
      {...props}
    />
  ),
  strong: (props) => <strong className='font-semibold text-fg' {...props} />,
  a: MdxLink,
  code: (props) => (
    <code
      className='rounded-md border border-border bg-surface px-1.5 py-0.5 font-mono text-sm text-fg'
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className='my-6 border-l-2 border-accent pl-4 text-fg italic'
      {...props}
    />
  ),
  hr: () => <hr className='my-12 border-border' />,
  SequenceDiagram,
};

export function useMDXComponents(): MDXComponents {
  return components;
}
