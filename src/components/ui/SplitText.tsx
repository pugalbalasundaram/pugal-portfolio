'use client';
import { Fragment } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/** Character-by-character reveal. Words never break mid-word. */
export default function SplitText({ text, delay = 0, step = 0.04 }: { text: string; delay?: number; step?: number }) {
  const rm = useReducedMotion();
  let k = 0;
  return (
    <span aria-label={text}>
      {text.split(' ').map((word, wi) => (
        <Fragment key={wi}>
          <span aria-hidden style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {[...word].map((ch, i) => (
              <motion.span
                key={i}
                style={{ display: 'inline-block' }}
                initial={rm ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: delay + k++ * step, ease: [0.2, 0.8, 0.2, 1] }}
              >
                {ch}
              </motion.span>
            ))}
          </span>{' '}
        </Fragment>
      ))}
    </span>
  );
}
