'use client';
import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import SplitText from '@/components/ui/SplitText';
import MagneticButton from '@/components/ui/MagneticButton';
import Portrait from './Portrait';
import { personal } from '@/data/personal';

const HeroScene = dynamic(() => import('./HeroScene'), { ssr: false });

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const rm = useReducedMotion();
  const [msg, setMsg] = useState('');
  const flash = (m: string) => { setMsg(m); setTimeout(() => setMsg(''), 2600); };
  const download = async () => {
    try {
      const r = await fetch(personal.resume, { method: 'HEAD' });
      if (r.ok) { window.open(personal.resume, '_blank'); return; }
    } catch { /* fall through */ }
    flash('Add your resume as public/resume.pdf to enable this download.');
  };
  const fade = (d: number) => ({ initial: rm ? false : { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d } }) as const;
  return (
    <section id="home" ref={ref}>
      <div className="hl">
        <motion.p className="lab" {...fade(0.9)}>HELLO, I’M</motion.p>
        <h1><SplitText text={personal.name} step={0.06} delay={1} /></h1>
        <p className="hd"><SplitText text={personal.tagline} delay={1.4} step={0.022} /></p>
        <motion.p className="role" {...fade(2.3)}>{personal.roles}</motion.p>
        <motion.p className="desc" {...fade(2.4)}>{personal.heroDescription}</motion.p>
        <motion.div className="row" {...fade(2.55)}>
          <MagneticButton className="btn p" href="#projects">Explore My Projects</MagneticButton>
          <MagneticButton onClick={download}>Download Resume</MagneticButton>
          <div className="soc">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github /></a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin /></a>
            <a href={`mailto:${personal.email}`} aria-label="Email"><Mail /></a>
          </div>
        </motion.div>
      </div>
      <div className="hr">
        <div id="hero3d" aria-hidden><HeroScene active={inView} reduced={!!rm} eventSource={ref} /></div>
        <Portrait />
      </div>
      <div id="toast" role="status" className={msg ? 'on' : ''}>{msg}</div>
    </section>
  );
}
