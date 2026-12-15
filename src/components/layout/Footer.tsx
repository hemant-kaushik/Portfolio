import Link from 'next/link';
import { Container } from '@/components/ui';
import { profile } from '@/content/profile';
import { sectionCopy } from '@/content/sections';
import type { SectionConfig } from '@/config/sections';
import { SocialIcon } from './SocialIcon';

export function Footer({
  items,
}: {
  items: Pick<SectionConfig, 'id' | 'label'>[];
}) {
  return (
    <footer className='border-t border-border'>
      <Container className='flex flex-col items-center justify-between gap-6 py-10 md:flex-row'>
        <nav aria-label='Footer'>
          <ul className='flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted'>
            {items.map((item) => (
              <li key={item.id}>
                <Link
                  href={`/#${item.id}`}
                  className='transition-colors hover:text-fg'
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <ul className='flex gap-4 text-lg text-muted'>
          {profile.socials.map((s) => (
            <li key={s.key}>
              <a
                href={s.href}
                aria-label={s.label}
                className='transition-colors hover:text-fg'
                {...(s.href.startsWith('http')
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                <SocialIcon name={s.key} />
              </a>
            </li>
          ))}
        </ul>
      </Container>
      <Container className='flex flex-col items-center justify-between gap-2 border-t border-border py-5 font-mono text-xs text-muted md:flex-row'>
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>{sectionCopy.footer.builtWith}</p>
        <Link href='/#hero' className='transition-colors hover:text-fg'>
          {sectionCopy.footer.top} ↑
        </Link>
      </Container>
    </footer>
  );
}
