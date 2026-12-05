import Reveal from '@/components/ui/Reveal';
import MagneticButton from '@/components/ui/MagneticButton';
import { personal } from '@/data/personal';

export default function Contact() {
  const cards = [
    { label: 'Email', text: personal.email, href: `mailto:${personal.email}`, ext: false },
    { label: 'GitHub', text: personal.github.replace('https://', ''), href: personal.github, ext: true },
    { label: 'LinkedIn', text: personal.linkedin.replace('https://', ''), href: personal.linkedin, ext: true },
  ];
  return (
    <section id="contact">
      <Reveal as="h2">Let’s Build Something Intelligent.</Reveal>
      <Reveal as="p" className="sup">Have an interesting idea, a challenging problem, or an opportunity to collaborate? Let’s connect and build something meaningful.</Reveal>
      <Reveal className="cg">
        {cards.map((c) => (
          <a key={c.label} className="card" href={c.href} {...(c.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <h3>{c.label}</h3><small>{c.text}</small>
          </a>
        ))}
      </Reveal>
      <div className="row"><MagneticButton className="btn p" href={`mailto:${personal.email}?subject=Let%E2%80%99s%20build%20something`}>Send an Email</MagneticButton></div>
    </section>
  );
}
