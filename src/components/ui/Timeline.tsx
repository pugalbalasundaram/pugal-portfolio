'use client';
import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Vertical timeline whose line fills as you scroll. */
export default function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className="tl">
      <motion.div className="fill" style={{ scaleY, height: 'calc(100% - 12px)', transformOrigin: 'top' }} />
      {children}
    </div>
  );
}
