import type { CSSProperties } from 'react';
import Reveal from '@/components/ui/Reveal';
import VisualFrame from '@/components/ui/VisualFrame';
import { skillVisuals } from '@/components/visuals';
import type { SkillCategory as Skill } from '@/data/types';

export default function SkillCategory({ skill, index }: { skill: Skill; index: number }) {
  const Visual = skillVisuals[skill.id];
  return (
    <Reveal as="article" className="sp" hover style={{ '--c': skill.accent } as CSSProperties} delay={(index % 3) * 0.08}>
      <VisualFrame className="sv"><Visual /></VisualFrame>
      <span className="k">0{index + 1}</span>
      <h3>{skill.title}</h3>
      <p>{skill.description}</p>
      <span className="hv">{skill.hint}</span>
      <div className="tc">{skill.technologies.map((t) => <b key={t}>{t}</b>)}</div>
    </Reveal>
  );
}
