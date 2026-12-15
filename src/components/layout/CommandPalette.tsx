'use client';

import { useRouter } from 'next/navigation';
import { useTheme } from 'next-themes';
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import type { IconType } from 'react-icons';
import {
  FiArrowRight,
  FiCopy,
  FiDownload,
  FiExternalLink,
  FiFileText,
  FiMoon,
  FiSearch,
} from 'react-icons/fi';
import type { SectionConfig } from '@/config/sections';
import { profile } from '@/content/profile';
import { sectionCopy } from '@/content/sections';
import { cn } from '@/lib/cn';

const copy = sectionCopy.palette;

type Action =
  | { kind: 'go'; sectionId: string }
  | { kind: 'page'; href: string }
  | { kind: 'open'; href: string }
  | { kind: 'copy-email' }
  | { kind: 'theme' };

type Command = {
  id: string;
  label: string;
  group: string;
  icon: IconType;
  action: Action;
};

type CommandPaletteProps = {
  items: Pick<SectionConfig, 'id' | 'label'>[];
  projects: { slug: string; title: string }[];
};

/** ⌘K / Ctrl+K command palette, built on the native <dialog> for focus trapping and Esc. */
export function CommandPalette({ items, projects }: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [notice, setNotice] = useState('');
  const listId = useId();

  const close = useCallback(() => dialogRef.current?.close(), []);

  const open = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    setQuery('');
    setActive(0);
    setNotice('');
    dialog.showModal();
    inputRef.current?.focus();
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      ...items.map((item) => ({
        id: `go-${item.id}`,
        label: item.label,
        group: copy.goTo,
        icon: FiArrowRight,
        action: { kind: 'go', sectionId: item.id } as const,
      })),
      ...projects.map((project) => ({
        id: `work-${project.slug}`,
        label: project.title,
        group: copy.caseStudy,
        icon: FiFileText,
        action: { kind: 'page', href: `/work/${project.slug}` } as const,
      })),
      {
        id: 'cv',
        label: copy.downloadResume,
        group: copy.open,
        icon: FiDownload,
        action: { kind: 'open', href: profile.resume.href },
      },
      {
        id: 'copy-email',
        label: copy.copyEmail,
        group: copy.open,
        icon: FiCopy,
        action: { kind: 'copy-email' },
      },
      {
        id: 'theme',
        label: copy.toggleTheme,
        group: copy.open,
        icon: FiMoon,
        action: { kind: 'theme' },
      },
      ...profile.socials
        .filter((s) => s.key !== 'email')
        .map((s) => ({
          id: `social-${s.key}`,
          label: s.label,
          group: copy.open,
          icon: FiExternalLink,
          action: { kind: 'open', href: s.href } as const,
        })),
    ],
    [items, projects]
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q
      ? commands.filter((c) =>
          `${c.group} ${c.label}`.toLowerCase().includes(q)
        )
      : commands;
  }, [commands, query]);

  // Global shortcut. Ignored while typing in a field outside the palette.
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key.toLowerCase() !== 'k' || !(event.metaKey || event.ctrlKey))
        return;
      const target = event.target as HTMLElement | null;
      const typing =
        target?.closest('input, textarea, [contenteditable="true"]') &&
        !dialogRef.current?.contains(target);
      if (typing) return;
      event.preventDefault();
      if (dialogRef.current?.open) close();
      else open();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close]);

  function runCommand(command: Command | undefined) {
    if (!command) return;
    const { action } = command;
    switch (action.kind) {
      case 'go':
        router.push(`/#${action.sectionId}`);
        break;
      case 'page':
        router.push(action.href);
        break;
      case 'open':
        window.open(action.href, '_blank', 'noopener,noreferrer');
        break;
      case 'theme':
        setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
        break;
      case 'copy-email': {
        const mailto = `mailto:${profile.email}`;
        if (!navigator.clipboard) {
          window.location.href = mailto;
          break;
        }
        navigator.clipboard.writeText(profile.email).then(
          () => {
            setNotice(copy.emailCopied);
            window.setTimeout(close, 900);
          },
          () => {
            window.location.href = mailto;
          }
        );
        // Stay open briefly so the confirmation is visible.
        return;
      }
    }
    close();
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive(
        (i) => (i + step + results.length) % Math.max(results.length, 1)
      );
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(results[active]);
    }
  }

  const activeId = results[active]
    ? `${listId}-${results[active].id}`
    : undefined;

  return (
    <>
      <button
        ref={triggerRef}
        type='button'
        onClick={open}
        aria-haspopup='dialog'
        aria-keyshortcuts='Meta+K Control+K'
        className='inline-flex h-9 items-center gap-2 rounded-lg border border-border-strong px-2.5 font-mono text-xs text-muted transition-colors hover:text-fg'
      >
        <FiSearch aria-hidden className='text-sm' />
        <span className='sr-only md:not-sr-only'>{copy.trigger}</span>
        <kbd className='hidden rounded bg-border px-1.5 py-0.5 font-mono text-[0.6875rem] md:inline'>
          ⌘K
        </kbd>
      </button>

      <dialog
        ref={dialogRef}
        aria-label={copy.title}
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        className='mx-auto mt-[12vh] w-[min(36rem,calc(100%-2rem))] overflow-hidden rounded-xl border border-border-strong bg-surface p-0 text-fg shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm'
      >
        <div className='flex items-center gap-3 border-b border-border px-4'>
          <FiSearch aria-hidden className='text-muted' />
          <input
            ref={inputRef}
            type='text'
            role='combobox'
            aria-expanded
            aria-controls={listId}
            aria-activedescendant={activeId}
            aria-autocomplete='list'
            aria-label={copy.placeholder}
            placeholder={copy.placeholder}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onInputKeyDown}
            className='h-14 flex-1 bg-transparent font-mono text-sm text-fg placeholder:text-muted focus:outline-none'
          />
        </div>

        <ul id={listId} role='listbox' className='max-h-80 overflow-y-auto p-2'>
          {results.map((command, index) => {
            const Icon = command.icon;
            const isActive = index === active;
            return (
              <li
                key={command.id}
                id={`${listId}-${command.id}`}
                role='option'
                aria-selected={isActive}
                onMouseMove={() => setActive(index)}
                onClick={() => runCommand(command)}
                className={cn(
                  'flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm',
                  isActive ? 'bg-accent/10 text-fg' : 'text-soft'
                )}
              >
                <Icon
                  aria-hidden
                  className={isActive ? 'text-accent' : 'text-muted'}
                />
                <span className='flex-1'>{command.label}</span>
                <span className='font-mono text-xs text-muted'>
                  {command.group}
                </span>
              </li>
            );
          })}
          {results.length === 0 && (
            <li className='px-3 py-6 text-center text-sm text-muted'>
              {copy.empty}
            </li>
          )}
        </ul>

        <p
          role='status'
          aria-live='polite'
          className='border-t border-border px-4 py-2.5 font-mono text-xs text-muted'
        >
          {notice ? <span className='text-accent'>{notice}</span> : copy.hint}
        </p>
      </dialog>
    </>
  );
}
