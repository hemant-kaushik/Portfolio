import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Card } from './Card';

type TileSize = 'sm' | 'md' | 'lg' | 'full';

/** Spans on a 12-column grid (6 on tablet, 1 on mobile). */
const spans: Record<TileSize, string> = {
  sm: 'md:col-span-3 lg:col-span-3',
  md: 'md:col-span-3 lg:col-span-4',
  lg: 'md:col-span-6 lg:col-span-8',
  full: 'md:col-span-6 lg:col-span-12',
};

type BentoTileProps = HTMLAttributes<HTMLDivElement> & { size?: TileSize };

export function BentoTile({
  size = 'md',
  className,
  ...props
}: BentoTileProps) {
  return (
    <Card className={cn('col-span-1', spans[size], className)} {...props} />
  );
}

export function BentoGrid({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12',
        className
      )}
      {...props}
    />
  );
}
