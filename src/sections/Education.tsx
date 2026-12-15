import { Card, Reveal, Section } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { education } from '@/content/education';

export function Education() {
  return (
    <Section
      id='education'
      eyebrow={sectionCopy.education.eyebrow}
      title={sectionCopy.education.title}
    >
      <div className='space-y-4'>
        {education.map((item) => (
          <Reveal key={item.degree}>
            <Card className='flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between'>
              <div>
                <h3 className='text-xl font-semibold tracking-tight'>
                  {item.degree}
                </h3>
                <p className='text-soft'>{item.institution}</p>
              </div>
              <p className='font-mono text-sm text-muted'>{item.period}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
