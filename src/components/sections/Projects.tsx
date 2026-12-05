import Section from '@/components/ui/Section';
import ProjectShowcase from '@/components/projects/ProjectShowcase';
import { projects } from '@/data/projects';

export default function Projects() {
  return (
    <Section id="projects" title="Selected Projects." subtitle="Engineering Intelligence. Turning Ideas Into Reality.">
      <div className="pg">{projects.map((p, i) => <ProjectShowcase key={p.id} project={p} index={i} />)}</div>
    </Section>
  );
}
