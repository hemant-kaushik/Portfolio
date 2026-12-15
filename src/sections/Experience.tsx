import { Card, Reveal, Section, Tag } from '@/components/ui';
import { sectionCopy } from '@/content/sections';
import { experience } from '@/content/experience';

function TagList({ items }: { items: string[] }) {
  return (
    <ul className='flex flex-wrap gap-2'>
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

export function Experience() {
  return (
    <Section
      id='experience'
      eyebrow={sectionCopy.experience.eyebrow}
      title={sectionCopy.experience.title}
    >
      <ol className='space-y-8'>
        {experience.map((job) => (
          <li key={job.company}>
            <Reveal className='grid gap-4 md:grid-cols-[12rem_1fr] md:gap-8'>
              <p className='font-mono text-sm text-muted'>{job.period}</p>
              <div className='space-y-4'>
                <div>
                  <h3 className='text-xl font-semibold'>{job.role}</h3>
                  <p className='text-muted'>{job.company}</p>
                </div>

                {job.highlights && (
                  <ul className='list-disc space-y-2 pl-5 text-muted marker:text-accent'>
                    {job.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                {job.stack && <TagList items={job.stack} />}

                {job.projects?.map((project) => (
                  <Card key={project.name} className='space-y-3'>
                    <div>
                      <h4 className='text-lg font-semibold'>{project.name}</h4>
                      <p className='text-sm text-muted'>{project.summary}</p>
                    </div>
                    <ul className='list-disc space-y-2 pl-5 text-muted marker:text-accent'>
                      {project.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                    <TagList items={project.stack} />
                  </Card>
                ))}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
