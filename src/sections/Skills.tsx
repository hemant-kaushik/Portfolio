import { Card, Reveal, Section, Tag } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { skills } from '@/content/skills';

export function Skills() {
  return (
    <Section
      id='skills'
      eyebrow={sectionCopy.skills.eyebrow}
      title={sectionCopy.skills.title}
    >
      <div className='grid gap-4 md:grid-cols-2'>
        {skills.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.05}>
            <Card className='h-full space-y-4'>
              <h3 className='font-mono text-xs tracking-widest text-muted uppercase'>
                {group.title}
              </h3>
              <ul className='flex flex-wrap gap-2'>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Tag className='text-fg'>{skill}</Tag>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
