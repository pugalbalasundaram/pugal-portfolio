'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { personal } from '@/data/personal';

/** The real photograph (transparent cut-out) with soft rim light and subtle parallax. */
export default function Portrait() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 80, damping: 20 });
  const sy = useSpring(y, { stiffness: 80, damping: 20 });
  useEffect(() => {
    const m = (e: PointerEvent) => { x.set((e.clientX / innerWidth * 2 - 1) * 14); y.set((e.clientY / innerHeight * 2 - 1) * 9); };
    window.addEventListener('pointermove', m);
    return () => window.removeEventListener('pointermove', m);
  }, [x, y]);
  return (
    <div className="pf">
      <div className="cut">
        <div className="ring" />
        <motion.div className="pimg" style={{ x: sx, y: sy }} initial={{ opacity: 0, filter: 'blur(10px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }} transition={{ duration: 1.2, delay: 0.9 }}>
          <Image src={personal.photo} alt={`Portrait of ${personal.name}`} width={1000} height={1335} priority sizes="(max-width: 860px) 340px, 520px" />
        </motion.div>
      </div>
    </div>
  );
}
