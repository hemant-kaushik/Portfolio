import { enabledSections } from '@/config/sections';
import { sectionComponents } from '@/sections';

export default function HomePage() {
  return (
    <>
      {enabledSections.map(({ id }) => {
        const SectionComponent = sectionComponents[id];
        return <SectionComponent key={id} />;
      })}
    </>
  );
}
