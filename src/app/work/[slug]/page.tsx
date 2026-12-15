import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { FiArrowLeft, FiArrowRight, FiExternalLink } from 'react-icons/fi';
import { SiGithub } from 'react-icons/si';
import { Button, Card, Container, Prompt, Tag } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { getWork, getWorkSlugs } from '@/lib/work';

const copy = sectionCopy.caseStudy;

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const work = await getWork((await params).slug);
  if (!work) return {};
  const { item } = work;
  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: `/work/${item.slug}` },
    openGraph: {
      title: item.title,
      description: item.summary,
      url: `/work/${item.slug}`,
      type: 'article',
    },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const work = await getWork((await params).slug);
  if (!work) notFound();
  const { item, Content, prev, next } = work;

  return (
    <article className='pt-28 pb-20 md:pt-36'>
      <Container className='max-w-4xl'>
        <Link
          href='/#work'
          className='inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-fg'
        >
          <FiArrowLeft aria-hidden />
          {copy.back}
        </Link>

        <header className='mt-10 space-y-6'>
          <Prompt
            command={`cat ~/work/${item.slug}.md`}
            className='text-sm text-muted'
          />
          <p className='font-mono text-sm text-accent'>{item.kind}</p>
          <h1 className='font-display text-5xl font-semibold tracking-tighter md:text-7xl'>
            {item.title}
          </h1>
          <p className='max-w-2xl text-lg text-soft md:text-xl'>
            {item.summary}
          </p>

          <dl className='grid gap-y-1 border-y border-border py-6 font-mono text-sm md:grid-cols-[8rem_1fr] md:gap-x-4 md:gap-y-4'>
            <dt className='text-muted'>{copy.role}</dt>
            <dd className='mb-3 text-fg md:mb-0'>{item.role}</dd>
            {item.period && (
              <>
                <dt className='text-muted'>{copy.period}</dt>
                <dd className='mb-3 text-fg md:mb-0'>{item.period}</dd>
              </>
            )}
            <dt className='text-muted'>{copy.stack}</dt>
            <dd>
              <ul className='flex flex-wrap gap-2'>
                {item.stack.map((s) => (
                  <li key={s}>
                    <Tag>{s}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </dl>

          {(item.links?.repo || item.links?.live) && (
            <div className='flex flex-wrap gap-3'>
              {item.links.live && (
                <Button href={item.links.live}>
                  <FiExternalLink aria-hidden />
                  {copy.live}
                </Button>
              )}
              {item.links.repo && (
                <Button href={item.links.repo} variant='secondary'>
                  <SiGithub aria-hidden />
                  {copy.repo}
                </Button>
              )}
            </div>
          )}
        </header>

        {item.metrics && (
          <ul className='mt-10 grid gap-3 sm:grid-cols-3'>
            {item.metrics.map((m) => (
              <li key={m.label}>
                <Card className='h-full p-5'>
                  <p className='font-display text-3xl font-semibold tracking-tight text-accent'>
                    {m.value}
                  </p>
                  <p className='mt-1 text-sm text-muted'>{m.label}</p>
                </Card>
              </li>
            ))}
          </ul>
        )}

        {item.cover && (
          <Image
            src={item.cover.src}
            alt={item.cover.alt}
            width={item.cover.width}
            height={item.cover.height}
            sizes='(min-width: 1024px) 56rem, 100vw'
            className='mt-10 h-auto w-full rounded-xl border border-border'
            priority
          />
        )}

        <div className='mt-6 max-w-3xl'>
          <Content />
        </div>

        <nav
          aria-label='More work'
          className='mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2'
        >
          {prev ? (
            <Link
              href={`/work/${prev.slug}`}
              className='group rounded-xl border border-border p-5 transition-colors hover:border-border-strong'
            >
              <span className='flex items-center gap-2 font-mono text-xs text-muted'>
                <FiArrowLeft aria-hidden />
                {copy.prev}
              </span>
              <span className='mt-2 block text-lg font-semibold group-hover:text-accent'>
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/work/${next.slug}`}
              className='group rounded-xl border border-border p-5 text-right transition-colors hover:border-border-strong'
            >
              <span className='flex items-center justify-end gap-2 font-mono text-xs text-muted'>
                {copy.next}
                <FiArrowRight aria-hidden />
              </span>
              <span className='mt-2 block text-lg font-semibold group-hover:text-accent'>
                {next.title}
              </span>
            </Link>
          )}
        </nav>
      </Container>
    </article>
  );
}
