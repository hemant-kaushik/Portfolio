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
