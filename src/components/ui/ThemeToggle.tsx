'use client';

import { useTheme } from 'next-themes';
import { useSyncExternalStore } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';

const subscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  // false on the server, true after hydration — avoids a theme mismatch.
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      type='button'
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={
        mounted
          ? `Switch to ${isDark ? 'light' : 'dark'} theme`
          : 'Toggle theme'
      }
      className='inline-flex size-9 items-center justify-center rounded-lg border border-border-strong text-muted transition-colors hover:text-fg'
    >
      {mounted ? isDark ? <FiSun /> : <FiMoon /> : <span className='size-4' />}
    </button>
  );
}
