import type { CSSProperties } from 'react';
import Reveal from '@/components/ui/Reveal';
import VisualFrame from '@/components/ui/VisualFrame';
import { achievementVisuals } from '@/components/visuals';
import type { Achievement } from '@/data/types';

export default function AchievementCard({ item, index }: { item: Achievement; index: number }) {
  const Visual = achievementVisuals[item.id];
  return (
    <Reveal as="article" className="bc" hover style={{ '--c': item.accent } as CSSProperties} delay={(index % 2) * 0.08}>
      <VisualFrame className="bv"><Visual /></VisualFrame>
      <div>
        <span className="k">0{index + 1}</span>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </Reveal>
  );
}
