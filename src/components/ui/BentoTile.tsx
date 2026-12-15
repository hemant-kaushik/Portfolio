import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';
import { Card } from './Card';

type TileSize = 'sm' | 'md' | 'lg' | 'full';

/** Spans on a 12-column grid (6 on tablet, 2 on mobile: `sm` tiles sit two per row). */
const spans: Record<TileSize, string> = {
  sm: 'col-span-1 md:col-span-3 lg:col-span-3',
  md: 'col-span-2 md:col-span-3 lg:col-span-4',
  lg: 'col-span-2 md:col-span-6 lg:col-span-8',
  full: 'col-span-2 md:col-span-6 lg:col-span-12',
};

type BentoTileProps = HTMLAttributes<HTMLDivElement> & { size?: TileSize };

export function BentoTile({
  size = 'md',
  className,
  ...props
}: BentoTileProps) {
  return <Card className={cn(spans[size], className)} {...props} />;
}

export function BentoGrid({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4 lg:grid-cols-12',
        className
      )}
      {...props}
    />
  );
}
