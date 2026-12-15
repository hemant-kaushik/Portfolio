import type { ReactNode } from 'react';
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

export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn('py-16 md:py-24', className)}
    >
      <Container>
        <Reveal>
          {eyebrow && (
            <p className='mb-3 font-mono text-xs tracking-widest text-accent uppercase'>
              {eyebrow}
            </p>
          )}
          <h2
            id={headingId}
            className='mb-10 font-display text-4xl md:text-5xl'
          >
            {title}
          </h2>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
