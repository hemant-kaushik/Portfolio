'use client';

import { useState, type FormEvent } from 'react';
import { Button, Card } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { contactLimits } from '@/lib/contact';

type Status = 'idle' | 'sending' | 'success' | 'error';

const copy = sectionCopy.contact.form;
const fieldClass =
  'w-full rounded-lg border border-border-strong bg-bg px-4 py-3 font-mono text-sm text-fg placeholder:text-muted/70 transition-colors focus:border-accent focus:outline-none';

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus('sending');
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data: { error?: string } = await response.json().catch(() => ({}));

      if (response.ok) {
        form.reset();
        setStatus('success');
        return;
      }
      setError(
        response.status === 429
          ? copy.rateLimited
          : response.status === 400 && data.error
            ? data.error
            : copy.error
      );
      setStatus('error');
    } catch {
      setError(copy.error);
      setStatus('error');
    }
  }

  return (
    <Card>
      <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='contact-name'
            className='font-mono text-xs text-muted'
          >
            {copy.name}
          </label>
          <input
            id='contact-name'
            name='name'
            type='text'
            required
            maxLength={contactLimits.name}
            autoComplete='name'
            placeholder={copy.namePlaceholder}
            className={fieldClass}
          />
        </div>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='contact-email'
            className='font-mono text-xs text-muted'
          >
            {copy.email}
          </label>
          <input
            id='contact-email'
            name='email'
            type='email'
            required
            maxLength={contactLimits.email}
            autoComplete='email'
            placeholder={copy.emailPlaceholder}
            className={fieldClass}
          />
        </div>
        <div className='flex flex-col gap-2'>
          <label
            htmlFor='contact-message'
            className='font-mono text-xs text-muted'
          >
            {copy.message}
          </label>
          <textarea
            id='contact-message'
            name='message'
            required
            rows={5}
            minLength={contactLimits.messageMin}
            maxLength={contactLimits.message}
            placeholder={copy.messagePlaceholder}
            className={fieldClass}
          />
        </div>

        {/* Honeypot: hidden from people and assistive tech, bots tend to fill it. */}
        <div aria-hidden className='sr-only'>
          <label htmlFor='contact-company'>Company</label>
          <input
            id='contact-company'
            name='company'
            type='text'
            tabIndex={-1}
            autoComplete='off'
          />
        </div>

        <Button
          type='submit'
          disabled={status === 'sending'}
          className='self-start'
        >
          {status === 'sending' ? copy.sending : copy.submit}
        </Button>

        <p role='status' aria-live='polite' className='min-h-5 text-sm'>
          {status === 'success' && (
            <span className='text-accent'>{copy.success}</span>
          )}
          {status === 'error' && <span className='text-danger'>{error}</span>}
        </p>
      </form>
    </Card>
  );
}
