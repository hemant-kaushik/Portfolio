import type { ReactNode } from 'react';
import { navItems } from '@/config/sections';
import { cn } from '@/lib/cn';
import { Container } from './Container';
import { Reveal } from './Reveal';

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
  className?: string;
};

/** Numbered from the nav order in src/config/sections.ts: `// 01 · about`. */
export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;
  const position = navItems.findIndex((item) => item.id === id) + 1;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('border-t border-border py-20 md:py-28', className)}
    >
      <Container>
        <Reveal>
          {eyebrow && (
            <p className='mb-4 font-mono text-sm text-accent'>
              {'// '}
              {position > 0 && `${String(position).padStart(2, '0')} · `}
              {eyebrow.toLowerCase()}
            </p>
          )}
          <h2
            id={headingId}
            className='mb-10 max-w-3xl font-display text-4xl leading-tight font-semibold tracking-tight md:mb-12 md:text-5xl'
          >
            {title}
          </h2>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
