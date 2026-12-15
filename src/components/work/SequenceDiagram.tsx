'use client';

import { useReducedMotion } from 'framer-motion';
import { useEffect, useId, useState } from 'react';
import { FiPause, FiPlay, FiSkipForward } from 'react-icons/fi';
import { cn } from '@/lib/cn';

type Actor = { id: string; label: string };
type Step = { from: string; to: string; label: string; detail?: string };

type SequenceDiagramProps = {
  title: string;
  actors: Actor[];
  steps: Step[];
  /** Milliseconds per step while playing. */
  interval?: number;
};

/**
 * Data-driven sequence diagram. Desktop: lifelines with arrows. Mobile: a numbered list.
 * "Play" walks through the steps; with reduced motion nothing plays on its own.
 */
export function SequenceDiagram({
  title,
  actors,
  steps,
  interval = 1800,
}: SequenceDiagramProps) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const captionId = useId();
  const columns = actors.length;
  const center = (id: string) =>
    ((actors.findIndex((a) => a.id === id) + 0.5) / columns) * 100;
  const label = (id: string) => actors.find((a) => a.id === id)?.label ?? id;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setActive((i) => {
        if (i >= steps.length - 1) {
          setPlaying(false);
          return i;
        }
        return i + 1;
      });
    }, interval);
    return () => window.clearInterval(timer);
  }, [playing, interval, steps.length]);

  function togglePlay() {
    if (!playing && active >= steps.length - 1) setActive(0);
    setPlaying((p) => !p);
  }

  const current = steps[active];

  return (
    <figure
      aria-labelledby={captionId}
      className='not-prose my-10 overflow-hidden rounded-xl border border-border bg-surface'
    >
      <div className='flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3'>
        <figcaption id={captionId} className='font-mono text-xs text-muted'>
          {title}
        </figcaption>
        <div className='flex items-center gap-2'>
          {!reduceMotion && (
            <button
              type='button'
              onClick={togglePlay}
              className='inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-strong px-3 font-mono text-xs text-fg transition-colors hover:bg-bg'
            >
              {playing ? <FiPause aria-hidden /> : <FiPlay aria-hidden />}
              {playing ? 'Pause' : 'Play'}
            </button>
          )}
          <button
            type='button'
            onClick={() => {
              setPlaying(false);
              setActive((i) => (i + 1) % steps.length);
            }}
            className='inline-flex h-8 items-center gap-1.5 rounded-lg border border-border-strong px-3 font-mono text-xs text-fg transition-colors hover:bg-bg'
          >
            <FiSkipForward aria-hidden />
            Next step
          </button>
        </div>
      </div>

      {/* Desktop: lifelines and arrows */}
      <div className='relative hidden px-4 pt-5 pb-4 md:block'>
        <div
          className='grid gap-3'
          style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        >
          {actors.map((actor) => (
            <div
              key={actor.id}
              className='rounded-lg border border-border-strong bg-bg px-2 py-2 text-center font-mono text-xs text-fg'
            >
              {actor.label}
            </div>
          ))}
        </div>

        <div className='relative mt-2'>
          {actors.map((actor) => (
            <span
              key={actor.id}
              aria-hidden
              className='absolute inset-y-0 border-l border-dashed border-border-strong'
              style={{ left: `${center(actor.id)}%` }}
            />
          ))}

          <ol>
            {steps.map((step, index) => {
              const a = center(step.from);
              const b = center(step.to);
              const left = Math.min(a, b);
              const width = Math.abs(b - a);
              const reverse = b < a;
              const isActive = index === active;
              const isDone = index < active;
              return (
                <li key={`${step.from}-${step.to}-${step.label}`}>
                  <button
                    type='button'
                    onClick={() => {
                      setPlaying(false);
                      setActive(index);
                    }}
                    aria-current={isActive ? 'step' : undefined}
                    className={cn(
                      'relative block h-14 w-full text-left transition-opacity duration-300',
                      !isActive && !isDone && 'opacity-55',
                      isDone && 'opacity-80'
                    )}
                  >
                    <span className='sr-only'>
                      {`Step ${index + 1}: ${label(step.from)} to ${label(step.to)}, ${step.label}`}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        'absolute top-1 -translate-x-1/2 px-1 text-center font-mono text-xs leading-tight whitespace-nowrap',
                        isActive ? 'text-accent' : 'text-soft'
                      )}
                      style={{ left: `${left + width / 2}%` }}
                    >
                      {index + 1}. {step.label}
                    </span>
                    <span
                      aria-hidden
                      className={cn(
                        'absolute top-9 h-0.5 rounded-full transition-colors duration-300',
                        isActive ? 'bg-accent' : 'bg-muted'
                      )}
                      style={{ left: `${left}%`, width: `${width}%` }}
                    >
                      <span
                        className={cn(
                          'absolute -top-[5px] size-0 border-y-[6px] border-y-transparent',
                          reverse
                            ? '-left-1 border-r-[8px]'
                            : '-right-1 border-l-[8px]',
                          isActive
                            ? reverse
                              ? 'border-r-accent'
                              : 'border-l-accent'
                            : reverse
                              ? 'border-r-muted'
                              : 'border-l-muted'
                        )}
                      />
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* Mobile: numbered list */}
      <ol className='space-y-1 p-3 md:hidden'>
        {steps.map((step, index) => (
          <li key={`${step.from}-${step.to}-${step.label}`}>
            <button
              type='button'
              onClick={() => {
                setPlaying(false);
                setActive(index);
              }}
              aria-current={index === active ? 'step' : undefined}
              className={cn(
                'w-full rounded-lg px-3 py-2 text-left text-sm transition-colors',
                index === active ? 'bg-accent/10 text-fg' : 'text-soft'
              )}
            >
              <span className='font-mono text-xs text-muted'>
                {index + 1}. {label(step.from)} → {label(step.to)}
              </span>
              <span className='block'>{step.label}</span>
            </button>
          </li>
        ))}
      </ol>

      {current?.detail && (
        <p
          aria-live='polite'
          className='border-t border-border px-4 py-3 text-sm text-soft'
        >
          <span className='font-mono text-xs text-accent'>
            step {active + 1}/{steps.length} ·{' '}
          </span>
          {current.detail}
        </p>
      )}
    </figure>
  );
}
