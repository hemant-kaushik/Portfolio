import { Card, Reveal, Section, SkillTag } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { skills } from '@/content/skills';

/** "Languages & Tools" → "languages_tools", for the stack.json look. */
function toKey(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

export function Skills() {
  return (
    <Section
      id='skills'
      eyebrow={sectionCopy.skills.eyebrow}
      title={sectionCopy.skills.title}
    >
      <div className='grid gap-4 md:grid-cols-2'>
        {skills.map((group, i) => (
          <Reveal
            key={group.title}
            delay={i * 0.05}
            className={i === 0 ? 'md:col-span-2' : undefined}
          >
            <Card className='h-full space-y-4'>
              <h3 className='font-mono text-sm text-accent'>
                &quot;{toKey(group.title)}&quot;:
              </h3>
              <ul className='flex flex-wrap gap-2'>
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <SkillTag name={skill} />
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
