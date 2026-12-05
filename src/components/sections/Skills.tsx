import Section from '@/components/ui/Section';
import SkillCategory from '@/components/skills/SkillCategory';
import { skillCategories } from '@/data/skills';

export default function Skills() {
  return (
    <Section id="skills" title="Technical Arsenal." subtitle="Technologies, frameworks, and intelligent systems I work with.">
      <div className="sg3">{skillCategories.map((s, i) => <SkillCategory key={s.id} skill={s} index={i} />)}</div>
      <p className="note">Each illustration represents a skill category on its own. It does not imply that every technology belongs to one unified system.</p>
    </Section>
  );
}
