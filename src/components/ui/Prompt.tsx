import { cn } from '@/lib/cn';

/** A `$ command` line, optionally with a blinking caret. */
export function Prompt({
  command,
  symbol = '$',
  caret = false,
  className,
}: {
  command?: string;
  symbol?: string;
  caret?: boolean;
  className?: string;
}) {
  return (
    <p className={cn('font-mono', className)}>
      <span className='text-accent'>{symbol}</span>
      {command && <span> {command}</span>}
      {caret && (
        <span
          aria-hidden
          className='ml-1.5 inline-block h-[1.1em] w-2.5 translate-y-0.5 bg-accent motion-safe:animate-caret'
        />
      )}
    </p>
  );
}
