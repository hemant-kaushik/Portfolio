import { profile } from '@/content/profile';

export const siteConfig = {
  name: profile.name,
  title: `${profile.name} — ${profile.headline}`,
  description: profile.pitch,
  // Set NEXT_PUBLIC_SITE_URL in Vercel once the production URL is known.
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hemant-kaushik.vercel.app',
  locale: 'en_IN',
};
