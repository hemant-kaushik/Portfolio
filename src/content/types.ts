export type SocialKey = 'github' | 'linkedin' | 'email';

export type SocialLink = {
  key: SocialKey;
  label: string;
  href: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type Resume = {
  href: string;
  fileName: string;
};

export type Profile = {
  name: string;
  headline: string;
  pitch: string;
  status: string;
  location: string;
  /** IANA time zone, used for the local-time widget. */
  timeZone: string;
  email: string;
  resume: Resume;
  bio: string[];
  stats: Stat[];
  aiStack: string[];
  learning: string[];
  socials: SocialLink[];
};

export type ExperienceProject = {
  name: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  location?: string;
  summary?: string;
  highlights?: string[];
  projects?: ExperienceProject[];
  stack?: string[];
};

export type SkillGroup = {
  title: string;
  skills: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
};

export type WorkKind = 'Product' | 'Client' | 'Side project';

/** Exported as `meta` from each src/content/work/<slug>.mdx file. */
export type WorkMeta = {
  title: string;
  /** One line for cards and metadata. */
  summary: string;
  kind: WorkKind;
  role: string;
  /** Omit when there's no verified date. */
  period?: string;
  /** Lower comes first. */
  order: number;
  /** Short facts for the card and the case-study header. Only real numbers. */
  highlights: string[];
  stack: string[];
  /** Headline results, e.g. { value: '10 orgs', label: 'in production' }. */
  metrics?: Stat[];
  links?: { live?: string; repo?: string };
  /** Image in public/work/<slug>/ (pixel size included so layout doesn't shift). */
  cover?: { src: string; alt: string; width: number; height: number };
};

export type WorkItem = WorkMeta & { slug: string };
