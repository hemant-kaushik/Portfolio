import Image from 'next/image';
import type { ReactNode } from 'react';
import profilePhoto from '@/assets/profile.webp';
import {
  LocalTime,
  Prompt,
  Reveal,
  Section,
  TerminalWindow,
} from '@/components/ui';
import { profile } from '@/content/profile';
import { sectionCopy } from '@/content/sections';

const copy = sectionCopy.about;

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className='flex justify-between gap-4 border-t border-border py-3 first:border-t-0'>
      <dt className='text-muted'>{label}</dt>
      <dd className='text-right text-fg'>{children}</dd>
    </div>
  );
}

export function About() {
  return (
    <Section id='about' eyebrow={copy.eyebrow} title={copy.title}>
      <div className='grid gap-10 lg:grid-cols-12 lg:gap-8'>
        <Reveal className='space-y-5 lg:col-span-7'>
          {profile.bio.map((paragraph) => (
            <p
              key={paragraph}
              className='text-lg leading-relaxed text-soft first:text-xl first:text-fg'
            >
              {paragraph}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1} className='lg:col-span-5'>
          <TerminalWindow title={copy.terminal.title}>
            <div className='mb-4 flex items-center gap-4'>
              <Image
                src={profilePhoto}
                alt={`Portrait of ${profile.name}`}
                placeholder='blur'
                sizes='56px'
                className='size-14 rounded-full bg-white object-cover object-top'
              />
              <Prompt command={copy.terminal.command} className='text-fg' />
            </div>
            <dl>
              <Row label={copy.locationLabel}>{profile.location}</Row>
              <Row label={copy.timeLabel}>
                <LocalTime timeZone={profile.timeZone} />
              </Row>
              <Row label={copy.aiStackLabel}>{profile.aiStack.join(', ')}</Row>
              <Row label={copy.learningLabel}>
                <span className='text-accent'>
                  {profile.learning.join(', ')}
                </span>
              </Row>
            </dl>
          </TerminalWindow>
        </Reveal>
      </div>
    </Section>
  );
}
