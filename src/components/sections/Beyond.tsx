import Section from '@/components/ui/Section';
import AchievementCard from '@/components/beyond/AchievementCard';
import { achievements } from '@/data/achievements';

export default function Beyond() {
  return (
    <Section id="beyond" title="Beyond Technology." subtitle="Interests, Achievements & Experiences">
      <div className="bg">{achievements.map((a, i) => <AchievementCard key={a.id} item={a} index={i} />)}</div>
    </Section>
  );
}
