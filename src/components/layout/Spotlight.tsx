'use client';

import { useEffect } from 'react';

/**
 * Page-wide grid + glow that follow the pointer. Writes CSS variables on <html>
 * (no React re-renders). On touch screens or with reduced motion it stays at the
 * default position set in globals.css.
 */
export function Spotlight() {
  useEffect(() => {
    const canTrack = window.matchMedia(
      '(pointer: fine) and (prefers-reduced-motion: no-preference)'
    );
    if (!canTrack.matches) return;

    const root = document.documentElement;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty('--spot-x', `${event.clientX}px`);
        root.style.setProperty('--spot-y', `${event.clientY}px`);
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(frame);
      root.style.removeProperty('--spot-x');
      root.style.removeProperty('--spot-y');
    };
  }, []);

  return (
    <div aria-hidden className='pointer-events-none fixed inset-0 -z-10'>
      <div className='bg-spotlight-grid absolute inset-0' />
      <div className='bg-spotlight-glow absolute inset-0' />
    </div>
  );
}
