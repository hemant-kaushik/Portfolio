'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { Tag } from '@/components/ui';
import type { WorkItem } from '@/content/types';
import { cn } from '@/lib/cn';

type WorkListProps = { items: WorkItem[]; readLabel: string };

/** Rows link to case studies. On large screens, hover/focus previews a row in the side panel. */
export function WorkList({ items, readLabel }: WorkListProps) {
  const [active, setActive] = useState(0);
  const selected = items[active];

  return (
    <div className='grid gap-6 lg:grid-cols-12 lg:gap-8'>
      <ol className='border-b border-border lg:col-span-7'>
        {items.map((item, index) => {
          const isActive = index === active;
          return (
            <li key={item.slug}>
              <Link
                href={`/work/${item.slug}`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                className={cn(
                  'group grid grid-cols-[2.5rem_1fr_auto] items-start gap-x-4 gap-y-1 border-t border-border px-2 py-5 transition-colors md:px-4',
                  isActive && 'lg:bg-accent/5'
                )}
              >
                <span className='pt-1 font-mono text-xs text-muted'>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span
                    className={cn(
                      'block text-xl font-semibold tracking-tight transition-colors md:text-2xl',
                      isActive ? 'lg:text-accent' : 'text-fg',
                      'group-hover:text-accent'
                    )}
                  >
                    {item.title}
                  </span>
                  <span className='mt-1 block text-sm text-soft lg:hidden'>
                    {item.summary}
                  </span>
                  <span className='mt-2 block font-mono text-xs text-muted'>
                    {item.kind}
                  </span>
                </span>
                <FiArrowRight
                  aria-hidden
                  className='mt-1.5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-accent'
                />
              </Link>
            </li>
          );
        })}
      </ol>

      {selected && (
        <aside
          aria-label={`${selected.title} preview`}
          className='hidden lg:col-span-5 lg:block'
        >
          <div className='sticky top-24 flex flex-col gap-5 rounded-xl border border-accent/40 bg-surface p-6'>
            <p className='font-mono text-xs text-accent'>
              $ cat {selected.slug}.md
            </p>
            {selected.cover && (
              <Image
                src={selected.cover.src}
                alt=''
                width={selected.cover.width}
                height={selected.cover.height}
                sizes='28rem'
                className='h-auto w-full rounded-lg border border-border'
              />
            )}
            <div>
              <h3 className='text-2xl font-semibold tracking-tight'>
                {selected.title}
              </h3>
              <p className='mt-2 text-soft'>{selected.summary}</p>
            </div>
            <ul className='space-y-2 text-sm text-soft'>
              {selected.highlights.map((h) => (
                <li key={h} className='flex gap-3'>
                  <span aria-hidden className='font-mono text-accent'>
                    +
                  </span>
                  {h}
                </li>
              ))}
            </ul>
            <ul className='flex flex-wrap gap-2'>
              {selected.stack.slice(0, 6).map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
            <Link
              href={`/work/${selected.slug}`}
              tabIndex={-1}
              className='inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline'
            >
              {readLabel}
              <FiArrowUpRight aria-hidden />
            </Link>
          </div>
        </aside>
      )}
    </div>
  );
}
