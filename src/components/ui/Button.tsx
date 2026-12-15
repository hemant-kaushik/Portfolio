import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
};

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-fg hover:opacity-90 motion-safe:hover:-translate-y-0.5',
  secondary:
    'border border-border-strong text-fg hover:bg-surface motion-safe:hover:-translate-y-0.5',
  ghost: 'text-muted hover:text-fg',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm gap-2',
};

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center rounded-lg font-medium transition disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className
  );

  if (props.href !== undefined) {
    const { href, ...rest } = props as ButtonAsLink;
    // Internal page links use next/link; files (e.g. the resume PDF) stay plain anchors.
    const isFile = /\.[a-z0-9]+$/i.test(href.split(/[?#]/)[0]);
    if (href.startsWith('/') && !isFile) {
      return <Link href={href} className={classes} {...rest} />;
    }
    const external = href.startsWith('http');
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      />
    );
  }

  const { type = 'button', ...rest } = props as ButtonAsButton;
  return <button type={type} className={classes} {...rest} />;
}
