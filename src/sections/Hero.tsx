import { FiArrowDown, FiCheck, FiDownload } from 'react-icons/fi';
import { SocialIcon } from '@/components/layout/SocialIcon';
import {
  Badge,
  Button,
  Card,
  Container,
  LocalTime,
  Prompt,
  Reveal,
  TerminalWindow,
} from '@/components/ui';
import { profile } from '@/content/profile';
import { sectionCopy } from '@/content/sections';

const copy = sectionCopy.hero;

export function Hero() {
  const links = profile.socials.filter((s) => s.key !== 'email');

  return (
    <section
      id='hero'
      aria-label='Introduction'
      className='flex min-h-svh flex-col justify-center gap-16 pt-28 pb-16 md:pt-32'
    >
      <Container className='grid items-center gap-12 lg:grid-cols-12 lg:gap-8'>
        <Reveal className='flex flex-col items-start gap-6 lg:col-span-7'>
          <Badge>{profile.status}</Badge>

          <Prompt
            symbol='>'
            command={copy.prompt}
            caret
            className='text-sm text-accent md:text-base'
          />

          <div className='space-y-4'>
            <h1 className='font-display text-6xl leading-[0.95] font-semibold tracking-tighter md:text-7xl xl:text-8xl'>
              {profile.name}
            </h1>
            <p className='font-mono text-sm text-muted md:text-base'>
              {profile.headline} · {profile.stats[0]?.value} ·{' '}
              {profile.location.split(',')[0]}
            </p>
          </div>

          <p className='max-w-xl text-lg text-soft md:text-xl'>
            {profile.pitch}
          </p>

          <div className='flex flex-wrap items-center gap-3'>
            <Button href='/#experience'>
              {copy.primaryCta}
              <FiArrowDown aria-hidden />
            </Button>
            <Button
              href={profile.resume.href}
              variant='secondary'
              download={profile.resume.fileName}
            >
              <FiDownload aria-hidden />
              {copy.resumeCta}
            </Button>
            <Button href='/#contact' variant='ghost'>
              {copy.secondaryCta}
            </Button>
          </div>

          <div className='flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-muted'>
            <div className='-ml-3 flex items-center gap-1'>
              {links.map((s) => (
                <Button
                  key={s.key}
                  href={s.href}
                  variant='ghost'
                  size='sm'
                  aria-label={s.label}
                >
                  <SocialIcon name={s.key} className='text-lg' />
                </Button>
              ))}
            </div>
            <span className='flex items-center gap-2'>
              <span>{copy.localTimeLabel}</span>
              <LocalTime timeZone={profile.timeZone} className='text-fg' />
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.15} className='lg:col-span-5'>
          <TerminalWindow title={copy.terminal.title}>
            <Prompt command={copy.terminal.command} className='text-fg' />
            <ul className='my-4 space-y-3 text-soft'>
              {copy.terminal.lines.map((line) => (
                <li key={line} className='flex gap-3'>
                  <FiCheck
                    aria-hidden
                    className='mt-0.5 shrink-0 text-accent'
                  />
                  {line}
                </li>
              ))}
            </ul>
            <Prompt caret className='text-fg' />
          </TerminalWindow>
        </Reveal>
      </Container>

      <Container>
        <Reveal delay={0.25}>
          <ul className='grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4'>
            {profile.stats.map((stat) => (
              <li key={stat.label}>
                <Card className='h-full p-5'>
                  <p className='font-display text-3xl font-semibold tracking-tight text-accent md:text-4xl'>
                    {stat.value}
                  </p>
                  <p className='mt-1 text-sm text-muted'>{stat.label}</p>
                </Card>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
