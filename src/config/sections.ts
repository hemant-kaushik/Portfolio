export type SectionId =
  'hero' | 'about' | 'work' | 'experience' | 'skills' | 'education' | 'contact';

export type SectionConfig = {
  id: SectionId;
  label: string;
  enabled: boolean;
  inNav: boolean;
};

/** Order here = order on the page. Toggle `enabled` to hide a section. */
export const sections: SectionConfig[] = [
  { id: 'hero', label: 'Home', enabled: true, inNav: false },
  { id: 'about', label: 'About', enabled: true, inNav: true },
  { id: 'work', label: 'Work', enabled: true, inNav: true },
  { id: 'experience', label: 'Experience', enabled: true, inNav: true },
  { id: 'skills', label: 'Skills', enabled: true, inNav: true },
  { id: 'education', label: 'Education', enabled: true, inNav: true },
  { id: 'contact', label: 'Contact', enabled: true, inNav: true },
];

export const enabledSections = sections.filter((s) => s.enabled);
export const navItems = enabledSections.filter((s) => s.inNav);
