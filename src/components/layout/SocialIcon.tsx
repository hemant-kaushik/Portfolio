import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import type { SocialKey } from '@/content/types';

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: FiMail,
} satisfies Record<SocialKey, unknown>;

export function SocialIcon({
  name,
  className,
}: {
  name: SocialKey;
  className?: string;
}) {
  const Icon = icons[name];
  return <Icon className={className} aria-hidden />;
}
