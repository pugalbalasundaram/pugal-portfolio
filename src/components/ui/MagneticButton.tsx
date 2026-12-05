'use client';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import type { MouseEvent, ReactNode } from 'react';

interface Props { children: ReactNode; className?: string; href?: string; external?: boolean; onClick?: () => void }

/** Button that leans toward the cursor. */
export default function MagneticButton({ children, className = 'btn', href, external, onClick }: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 200, damping: 15 });
  const sy = useSpring(y, { stiffness: 200, damping: 15 });
  const move = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };
  const common = { className, style: { x: sx, y: sy }, onMouseMove: move, onMouseLeave: leave };
  return href ? (
    <motion.a {...common} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}</motion.a>
  ) : (
    <motion.button {...common} type="button" onClick={onClick}>{children}</motion.button>
  );
}
