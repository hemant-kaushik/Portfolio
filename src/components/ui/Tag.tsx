import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Tag({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border px-2.5 py-0.5 font-mono text-xs text-muted',
        className
      )}
      {...props}
    />
  );
}
