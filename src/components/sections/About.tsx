import Reveal from '@/components/ui/Reveal';
import Counter from '@/components/ui/Counter';
import { personal } from '@/data/personal';
import { projects } from '@/data/projects';
import { education } from '@/data/education';

export default function About() {
  const cgpa = education[0];
  return (
    <section id="about">
      <Reveal as="h2">Beyond the Code.</Reveal>
      <Reveal className="about">
        <div>{personal.about.map((p) => <p key={p}>{p}</p>)}</div>
        <div className="stats">
          <div className="st"><b><Counter to={cgpa.value} decimals={cgpa.decimals} /></b><span>CGPA out of 10</span></div>
          <div className="st"><b><Counter to={projects.length} /></b><span>Featured projects</span></div>
          <div className="st"><b style={{ fontSize: '1.1rem', minWidth: 0 }}>AI + Data + Software</b><span>Core interests</span></div>
        </div>
      </Reveal>
    </section>
  );
}
