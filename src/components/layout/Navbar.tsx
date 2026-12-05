'use client';
import { useEffect, useState } from 'react';
import { useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const items: [string, string][] = [['home', 'Home'], ['about', 'About'], ['education', 'Education'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Experience'], ['contact', 'Contact']];
const watched = [...items.map(([id]) => id), 'beyond'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (v) => setScrolled(v > 40));
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id === 'beyond' ? 'experience' : e.target.id); }),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    watched.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return (
    <>
      <button id="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav id="nav" aria-label="Primary" className={`${scrolled ? 'sc' : ''} ${open ? 'open' : ''}`}>
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? 'on' : ''} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
    </>
  );
}
