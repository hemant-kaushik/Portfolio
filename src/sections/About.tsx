import { BentoGrid, BentoTile, Reveal, Section, Tag } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { profile } from '@/content/profile';

export function About() {
  return (
    <Section
      id='about'
      eyebrow={sectionCopy.about.eyebrow}
      title={sectionCopy.about.title}
    >
      <Reveal>
        <BentoGrid>
          <BentoTile size='lg' className='space-y-4'>
            {profile.bio.map((paragraph) => (
              <p key={paragraph} className='text-muted'>
                {paragraph}
              </p>
            ))}
          </BentoTile>

          <BentoTile size='md' className='flex flex-col gap-4'>
            <p className='font-mono text-xs tracking-widest text-muted uppercase'>
              {sectionCopy.about.learningLabel}
            </p>
            <div className='flex flex-wrap gap-2'>
              {profile.learning.map((topic) => (
                <Tag key={topic}>{topic}</Tag>
              ))}
            </div>
          </BentoTile>

          {profile.stats.map((stat) => (
            <BentoTile key={stat.label} size='sm'>
              <p className='font-display text-4xl text-accent'>{stat.value}</p>
              <p className='mt-1 text-sm text-muted'>{stat.label}</p>
            </BentoTile>
          ))}
        </BentoGrid>
      </Reveal>
    </Section>
  );
}
