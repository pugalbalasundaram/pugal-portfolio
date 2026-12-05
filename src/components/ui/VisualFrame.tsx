'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Container for SVG illustrations; freezes SMIL animation when the user prefers reduced motion. */
export default function VisualFrame({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const rm = useReducedMotion();
  useEffect(() => {
    if (rm) ref.current?.querySelectorAll('svg').forEach((s) => (s as SVGSVGElement).pauseAnimations());
  }, [rm]);
  return <div ref={ref} className={className}>{children}</div>;
}
