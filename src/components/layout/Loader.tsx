'use client';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function Loader() {
  const [show, setShow] = useState(true);
  const rm = useReducedMotion();
  useEffect(() => { const t = setTimeout(() => setShow(false), rm ? 100 : 1500); return () => clearTimeout(t); }, [rm]);
  return (
    <AnimatePresence>
      {show && (
        <motion.div id="loader" exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
          <div><b>PB.</b><i /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
