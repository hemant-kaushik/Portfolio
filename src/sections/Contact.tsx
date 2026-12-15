import { SocialIcon } from '@/components/layout/SocialIcon';
import { Button, Reveal, Section } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { profile } from '@/content/profile';

export function Contact() {
  return (
    <Section
      id='contact'
      eyebrow={sectionCopy.contact.eyebrow}
      title={sectionCopy.contact.title}
    >
      <Reveal className='flex flex-col items-start gap-6'>
        <p className='max-w-xl text-lg text-muted'>
          {sectionCopy.contact.intro}
        </p>
        <Button href={`mailto:${profile.email}`}>
          <SocialIcon name='email' />
          {profile.email}
        </Button>
        <ul className='flex flex-wrap gap-3'>
          {profile.socials
            .filter((s) => s.key !== 'email')
            .map((s) => (
              <li key={s.key}>
                <Button href={s.href} variant='secondary' size='sm'>
                  <SocialIcon name={s.key} />
                  {s.label}
                </Button>
              </li>
            ))}
        </ul>
        <p className='font-mono text-xs text-muted'>{profile.location}</p>
      </Reveal>
    </Section>
  );
}
