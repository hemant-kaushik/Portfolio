import { Card, Reveal, Section, Tag } from '@/components/ui';
import { experience } from '@/content/experience';
import { sectionCopy } from '@/content/sections';
import { cn } from '@/lib/cn';
import { Emphasis } from '@/lib/emphasis';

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

function Highlights({ items }: { items: string[] }) {
  return (
    <ul className='space-y-2 text-soft'>
      {items.map((h) => (
        <li key={h} className='flex gap-3'>
          <span aria-hidden className='font-mono text-accent'>
            +
          </span>
          <span>
            <Emphasis text={h} />
          </span>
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
      <ol>
        {experience.map((job, index) => {
          const isCurrent = index === 0;
          const isLast = index === experience.length - 1;
          return (
            <li
              key={job.company}
              className='grid grid-cols-[auto_1fr] gap-x-5 md:gap-x-8'
            >
              {/* Timeline rail */}
              <div aria-hidden className='flex flex-col items-center'>
                <span
                  className={cn(
                    'mt-1.5 size-3 shrink-0 rounded-full border-2 border-accent',
                    isCurrent ? 'bg-accent' : 'bg-bg'
                  )}
                />
                {!isLast && <span className='w-px flex-1 bg-border' />}
              </div>

              <Reveal className={cn('space-y-5', !isLast && 'pb-14')}>
                <div className='space-y-1'>
                  <p className='font-mono text-sm text-muted'>
                    {job.period}
                    {isCurrent && (
                      <span className='text-accent'> · HEAD → main</span>
                    )}
                  </p>
                  <h3 className='text-2xl font-semibold tracking-tight'>
                    {job.role}
                  </h3>
                  <p className='text-muted'>{job.company}</p>
                </div>

                {job.highlights && <Highlights items={job.highlights} />}
                {job.stack && <TagList items={job.stack} />}

                {job.projects && (
                  <div className='space-y-4'>
                    {job.projects.map((project) => (
                      <Card
                        key={project.name}
                        interactive
                        className='space-y-4'
                      >
                        <div>
                          <h4 className='text-xl font-semibold tracking-tight'>
                            {project.name}
                          </h4>
                          <p className='font-mono text-sm text-muted'>
                            {project.summary}
                          </p>
                        </div>
                        <Highlights items={project.highlights} />
                        <TagList items={project.stack} />
                      </Card>
                    ))}
                  </div>
                )}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
