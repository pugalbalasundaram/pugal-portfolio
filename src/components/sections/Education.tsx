import Reveal from '@/components/ui/Reveal';
import Timeline from '@/components/ui/Timeline';
import Counter from '@/components/ui/Counter';
import { education } from '@/data/education';

export default function Education() {
  return (
    <section id="education">
      <Reveal as="h2">Academic Journey.</Reveal>
      <Timeline>
        {education.map((e, i) => (
          <Reveal key={e.degree} className="ti" delay={i * 0.1}>
            <div className="card">
              <span className="sc2"><Counter to={e.value} decimals={e.decimals} suffix={e.suffix} /></span>
              <h3>{e.degree}</h3>
              <div className="m">{e.institution ? `${e.institution} · ` : ''}{e.years}</div>
              <div className="m">{e.label}</div>
            </div>
          </Reveal>
        ))}
      </Timeline>
    </section>
  );
}
