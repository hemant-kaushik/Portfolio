import type { Metadata, Viewport } from 'next';
import { Inter_Tight, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { Spotlight } from '@/components/layout/Spotlight';
import { profile } from '@/content/profile';
import { sectionCopy } from '@/content/sections';
import { navItems } from '@/config/sections';
import { siteConfig } from '@/config/site';
import { getAllWork } from '@/lib/work';
import { cn } from '@/lib/cn';
import '@/styles/globals.css';
import { Providers } from './providers';

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0b0d17' },
    { media: '(prefers-color-scheme: light)', color: '#f7f6f2' },
  ],
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const items = navItems.map(({ id, label }) => ({ id, label }));
  const projects = (await getAllWork()).map(({ slug, title }) => ({
    slug,
    title,
  }));
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={cn(interTight.variable, jetbrainsMono.variable)}
    >
      {/* Browser extensions (e.g. Grammarly) add attributes to <body> before hydration. */}
      <body suppressHydrationWarning>
        <Providers>
          <Spotlight />
          <a
            href='#main'
            className='sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg'
          >
            Skip to content
          </a>
          <Navbar
            brand={siteConfig.name}
            resume={{
              href: profile.resume.href,
              label: sectionCopy.nav.resume,
            }}
            items={items}
            projects={projects}
          />
          <main id='main'>{children}</main>
          <Footer items={items} />
        </Providers>
      </body>
    </html>
  );
}
