import Image from 'next/image';
import profilePhoto from '@/assets/profile.webp';
import { SocialIcon } from '@/components/layout/SocialIcon';
import { Badge, Button, Container, Reveal } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { profile } from '@/content/profile';

export function Hero() {
  const links = profile.socials.filter((s) => s.key !== 'email');

  return (
    <section
      id='hero'
      aria-label='Introduction'
      className='pt-32 pb-16 md:pt-40 md:pb-24'
    >
      <Container className='grid items-center gap-12 md:grid-cols-[1fr_auto]'>
        <Reveal className='flex flex-col items-start gap-6'>
          <Badge>{profile.status}</Badge>
          <h1 className='font-display text-5xl leading-none md:text-7xl'>
            {profile.name}
          </h1>
          <p className='font-mono text-sm tracking-widest text-accent uppercase'>
            {profile.headline}
          </p>
          <p className='max-w-xl text-lg text-muted'>{profile.pitch}</p>

          <div className='flex flex-wrap items-center gap-3'>
            <Button href='/#experience'>{sectionCopy.hero.primaryCta}</Button>
            <Button href='/#contact' variant='secondary'>
              {sectionCopy.hero.secondaryCta}
            </Button>
            <div className='flex items-center gap-1'>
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
          </div>

          <p className='font-mono text-xs text-muted'>{profile.location}</p>
        </Reveal>

        <Reveal delay={0.1} className='mx-auto md:mx-0'>
          <Image
            src={profilePhoto}
            alt={`Portrait of ${profile.name}`}
            priority
            placeholder='blur'
            sizes='(min-width: 768px) 320px, 224px'
            className='w-56 rounded-2xl border border-border bg-white md:w-80'
          />
        </Reveal>
      </Container>
    </section>
  );
}
