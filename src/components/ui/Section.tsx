import type { ReactNode } from 'react';
import Reveal from './Reveal';

export default function Section({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section id={id}>
      <Reveal as="h2">{title}</Reveal>
      {subtitle && <Reveal as="p" className="sup">{subtitle}</Reveal>}
      {children}
    </section>
  );
}
