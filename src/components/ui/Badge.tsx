import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Badge({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted',
        className
      )}
    >
      <span className='relative flex size-2'>
        <span className='absolute inline-flex size-full rounded-full bg-accent opacity-75 motion-safe:animate-ping' />
        <span className='relative inline-flex size-2 rounded-full bg-accent' />
      </span>
      {children}
    </span>
  );
}
