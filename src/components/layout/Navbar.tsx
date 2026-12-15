'use client';

import Link from 'next/link';
import { useState } from 'react';
import { RxCross2, RxHamburgerMenu } from 'react-icons/rx';
import { FiDownload } from 'react-icons/fi';
import { Button, Container, ThemeToggle } from '@/components/ui';
import type { SectionConfig } from '@/config/sections';
import { CommandPalette } from './CommandPalette';

type NavbarProps = {
  brand: string;
  resume: { href: string; label: string };
  items: Pick<SectionConfig, 'id' | 'label'>[];
  projects: { slug: string; title: string }[];
};

export function Navbar({ brand, resume, items, projects }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const handle = brand
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toLowerCase();

  return (
    <header className='fixed inset-x-0 top-0 z-50 border-b border-border bg-bg/80 backdrop-blur'>
      <Container className='flex h-16 items-center justify-between'>
        <Link
          href='/#hero'
          className='font-mono text-sm text-fg'
          aria-label={`${brand}, back to top`}
        >
          {handle}
          <span className='text-muted'>@portfolio:~$</span>
        </Link>

        <div className='flex items-center gap-6'>
          <nav
            aria-label='Primary'
            className='hidden items-center gap-6 md:flex lg:gap-8'
          >
            {items.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className='text-sm text-muted transition-colors hover:text-fg'
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className='flex items-center gap-2'>
            <CommandPalette items={items} projects={projects} />
            <Button
              href={resume.href}
              variant='secondary'
              size='sm'
              target='_blank'
              rel='noopener'
              className='hidden md:inline-flex'
            >
              <FiDownload aria-hidden />
              {resume.label}
            </Button>
            <ThemeToggle />
            <button
              type='button'
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls='mobile-nav'
              aria-label={open ? 'Close menu' : 'Open menu'}
              className='inline-flex size-9 items-center justify-center rounded-lg border border-border-strong text-fg md:hidden'
            >
              {open ? <RxCross2 /> : <RxHamburgerMenu />}
            </button>
          </div>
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
            <a
              href={resume.href}
              target='_blank'
              rel='noopener'
              className='py-3 text-base text-accent'
            >
              {resume.label}
            </a>
          </Container>
        </nav>
      )}
    </header>
  );
}
