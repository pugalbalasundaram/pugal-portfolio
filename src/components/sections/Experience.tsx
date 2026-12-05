import Reveal from '@/components/ui/Reveal';
import Timeline from '@/components/ui/Timeline';
import { experience } from '@/data/experience';

export default function Experience() {
  return (
    <section id="experience">
      <Reveal as="h2">Professional Experience.</Reveal>
      <Timeline>
        {experience.map((e) => (
          <Reveal key={e.company} className="ti">
            <div className="card">
              <h3>{e.company}</h3>
              <div className="m" style={{ color: 'var(--cy)', fontWeight: 600 }}>{e.role}</div>
              <p style={{ color: 'var(--tx2)', margin: '10px 0 0' }}>{e.summary}</p>
              <div className="tags">{e.areas.map((a) => <span key={a}>{a}</span>)}</div>
            </div>
          </Reveal>
        ))}
      </Timeline>
    </section>
  );
}
