import { FiMail } from 'react-icons/fi';
import { SocialIcon } from '@/components/layout/SocialIcon';
import { Button, CopyButton, Reveal, Section } from '@/components/ui';
import { profile } from '@/content/profile';
import { sectionCopy } from '@/content/sections';
import { ContactForm } from './contact/ContactForm';

const copy = sectionCopy.contact;

export function Contact() {
  const mailto = `mailto:${profile.email}`;
  return (
    <Section id='contact' eyebrow={copy.eyebrow} title={copy.title}>
      <div className='grid gap-10 md:grid-cols-2'>
        <Reveal className='flex flex-col items-start gap-6'>
          <p className='max-w-md text-lg text-soft'>{copy.intro}</p>
          <a
            href={mailto}
            className='inline-flex items-center gap-3 font-mono text-lg break-all text-accent underline-offset-4 hover:underline md:text-xl'
          >
            <FiMail aria-hidden className='shrink-0' />
            {profile.email}
          </a>
          <div className='flex flex-wrap gap-3'>
            <CopyButton
              value={profile.email}
              label={copy.copyEmail}
              copiedLabel={copy.copied}
              fallbackHref={mailto}
            />
            {profile.socials
              .filter((s) => s.key !== 'email')
              .map((s) => (
                <Button key={s.key} href={s.href} variant='secondary'>
                  <SocialIcon name={s.key} />
                  {s.label}
                </Button>
              ))}
          </div>
          <p className='font-mono text-xs text-muted'>{profile.location}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
