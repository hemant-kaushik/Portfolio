'use client';

import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 15_000);
  return () => window.clearInterval(id);
}

/** Current time in the given time zone. Renders a placeholder on the server to avoid hydration mismatches. */
export function LocalTime({
  timeZone,
  className,
}: {
  timeZone: string;
  className?: string;
}) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat('en-IN', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZoneName: 'short',
      }).format(new Date()),
    () => null
  );

  return (
    <time className={className} suppressHydrationWarning>
      {time ?? '--:--'}
    </time>
  );
}
