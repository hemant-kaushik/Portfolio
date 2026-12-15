import type { IconType } from 'react-icons';
import {
  SiAnthropic,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiLangchain,
  SiModelcontextprotocol,
  SiMongodb,
  SiMongoose,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRedis,
  SiRedux,
  SiSequelize,
  SiSocketdotio,
  SiStripe,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import { cn } from '@/lib/cn';
import { Tag } from './Tag';

/** Skill name (as written in src/content) → icon. Skills without an entry render as text only. */
const skillIcons: Record<string, IconType> = {
  'Anthropic Claude': SiAnthropic,
  'Model Context Protocol (MCP)': SiModelcontextprotocol,
  MCP: SiModelcontextprotocol,
  LangChain: SiLangchain,
  'Node.js': SiNodedotjs,
  Express: SiExpress,
  FastAPI: SiFastapi,
  JWT: SiJsonwebtokens,
  Stripe: SiStripe,
  Redis: SiRedis,
  'WebSockets (Socket.IO)': SiSocketdotio,
  React: SiReact,
  'Next.js': SiNextdotjs,
  'Redux Toolkit': SiRedux,
  'Tailwind CSS': SiTailwindcss,
  HTML5: SiHtml5,
  CSS3: SiCss,
  PostgreSQL: SiPostgresql,
  MongoDB: SiMongodb,
  Sequelize: SiSequelize,
  Mongoose: SiMongoose,
  TypeScript: SiTypescript,
  'JavaScript (ES6+)': SiJavascript,
  Python: SiPython,
  Git: SiGit,
  GitHub: SiGithub,
  Postman: SiPostman,
  'VS Code': VscVscode,
};

export function SkillTag({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = skillIcons[name];
  return (
    <Tag className={cn('gap-1.5 text-fg', className)}>
      {Icon && <Icon aria-hidden className='text-muted' />}
      {name}
    </Tag>
  );
}
