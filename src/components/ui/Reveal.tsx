'use client';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef, type CSSProperties, type ReactNode } from 'react';

type Tag = 'div' | 'section' | 'article' | 'p' | 'h2';
interface Props { as?: Tag; className?: string; children: ReactNode; hover?: boolean; delay?: number; style?: CSSProperties }

/** Scroll-reveal wrapper. Adds the `in` class once visible so CSS illustrations only animate on screen. */
export default function Reveal({ as = 'div', className = '', children, hover = false, delay = 0, style }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const rm = useReducedMotion();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Tag = motion[as] as any;
  return (
    <Tag
      ref={ref}
      className={`rv ${className} ${inView ? 'in' : ''}`}
      style={style}
      initial={rm ? false : { opacity: 0, y: 28 }}
      animate={inView || rm ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.8, 0.2, 1] }}
      whileHover={hover && !rm ? { y: -5, transition: { duration: 0.25 } } : undefined}
    >
      {children}
    </Tag>
  );
}
