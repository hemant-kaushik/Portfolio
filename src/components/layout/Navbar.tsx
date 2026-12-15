'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RxCross2, RxHamburgerMenu } from 'react-icons/rx';
import { Container, ThemeToggle } from '@/components/ui';
import type { SectionConfig } from '@/config/sections';

type NavbarProps = {
  brand: string;
  items: Pick<SectionConfig, 'id' | 'label'>[];
};

export function Navbar({ brand, items }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur'>
      <Container className='flex h-16 items-center justify-between'>
        <Link
          href='/#hero'
          className='font-display text-2xl'
          aria-label={`${brand}, back to top`}
        >
          {brand
            .split(' ')
            .map((part) => part[0])
            .join('')}
        </Link>

        <nav aria-label='Primary' className='hidden items-center gap-8 md:flex'>
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className='text-sm text-muted transition-colors hover:text-fg'
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        <div className='flex items-center gap-3 md:hidden'>
          <ThemeToggle />
          <button
            type='button'
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls='mobile-nav'
            aria-label={open ? 'Close menu' : 'Open menu'}
            className='inline-flex size-9 items-center justify-center rounded-full border border-border text-fg'
          >
            {open ? <RxCross2 /> : <RxHamburgerMenu />}
          </button>
        </div>
      </Container>

      {open && (
        <nav
          id='mobile-nav'
          aria-label='Mobile'
          className='border-t border-border bg-bg md:hidden'
        >
          <Container className='flex flex-col py-4'>
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                onClick={() => setOpen(false)}
                className='py-3 text-base text-muted transition-colors hover:text-fg'
              >
                {item.label}
              </Link>
            ))}
          </Container>
        </nav>
      )}
    </header>
  );
}
