'use client';

import { useState } from 'react';
import { FiCheck, FiCopy } from 'react-icons/fi';
import { Button } from './Button';

type CopyButtonProps = {
  value: string;
  label: string;
  copiedLabel: string;
  /** Used when the Clipboard API is unavailable. */
  fallbackHref: string;
};

export function CopyButton({
  value,
  label,
  copiedLabel,
  fallbackHref,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleClick() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = fallbackHref;
    }
  }

  return (
    <Button variant='secondary' onClick={handleClick} aria-live='polite'>
      {copied ? <FiCheck aria-hidden /> : <FiCopy aria-hidden />}
      {copied ? copiedLabel : label}
    </Button>
  );
}
