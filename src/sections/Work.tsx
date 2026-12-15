import { Prompt, Reveal, Section } from '@/components/ui';
import { WorkList } from '@/components/work/WorkList';
import { sectionCopy } from '@/content/sections';
import { getAllWork } from '@/lib/work';

const copy = sectionCopy.work;

export async function Work() {
  const items = await getAllWork();
  return (
    <Section id='work' eyebrow={copy.eyebrow} title={copy.title}>
      <Reveal>
        <Prompt command={copy.command} className='mb-6 text-sm text-muted' />
        <WorkList items={items} readLabel={copy.readCaseStudy} />
      </Reveal>
    </Section>
  );
}
