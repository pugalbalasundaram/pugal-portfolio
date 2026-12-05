'use client';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

export default function Counter({ to, decimals = 0, suffix = '' }: { to: number; decimals?: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const rm = useReducedMotion();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (rm) { setV(to); return; }
    const c = animate(0, to, { duration: 1.3, ease: 'easeOut', onUpdate: setV });
    return () => c.stop();
  }, [inView, to, rm]);
  return <span ref={ref}>{v.toFixed(decimals)}{suffix}</span>;
}
