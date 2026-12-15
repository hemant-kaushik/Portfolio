import type { ComponentType } from 'react';
import type { SectionId } from '@/config/sections';
import { About } from './About';
import { Contact } from './Contact';
import { Education } from './Education';
import { Experience } from './Experience';
import { Hero } from './Hero';
import { Skills } from './Skills';

export const sectionComponents: Record<SectionId, ComponentType> = {
  hero: Hero,
  about: About,
  experience: Experience,
  skills: Skills,
  education: Education,
  contact: Contact,
};
