import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type TerminalWindowProps = HTMLAttributes<HTMLDivElement> & {
  title: string;
};

/** Card with a traffic-light title bar and a mono body. */
export function TerminalWindow({
  title,
  className,
  children,
  ...props
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        'overflow-hidden rounded-xl border border-border bg-surface/90 font-mono text-sm shadow-2xl shadow-black/10 backdrop-blur',
        className
      )}
      {...props}
    >
      <div className='flex items-center gap-2 border-b border-border px-4 py-3'>
        <span aria-hidden className='size-2.5 rounded-full bg-red-400' />
        <span aria-hidden className='size-2.5 rounded-full bg-amber-400' />
        <span aria-hidden className='size-2.5 rounded-full bg-green-500' />
        <span className='ml-2 text-xs text-muted'>{title}</span>
      </div>
      <div className='p-5'>{children}</div>
    </div>
  );
}
