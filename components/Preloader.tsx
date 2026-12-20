'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { profile } from '@/lib/profile';

/** Glass loading screen; the parent unmounts it inside <AnimatePresence> so it can fade/blur out. */
export default function Preloader() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - start) / 1500, 1);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[9999] grid place-items-center bg-bg"
    >
      <div aria-hidden className="absolute h-72 w-72 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent)/0.1),transparent)]" />
      <div aria-hidden className="absolute ml-40 mt-32 h-56 w-56 rounded-full bg-[radial-gradient(closest-side,rgb(var(--accent-2)/0.06),transparent)]" />

      <div className="glass glass-edge relative flex flex-col items-center gap-6 rounded-[2rem] px-12 py-10">
        <motion.div
          animate={{ opacity: [0.82, 1, 0.82] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Image
            src={profile.logoLockup}
            alt={profile.name}
            width={936}
            height={534}
            priority
            className="h-auto w-48 object-contain"
          />
        </motion.div>
        <div className="h-[3px] w-48 overflow-hidden rounded-full bg-accent/15">
          <div className="h-full rounded-full bg-gradient-to-r from-accent2 via-accent to-accent3" style={{ width: `${count}%` }} />
        </div>
        <p className="font-mono text-xs text-subtle">{count}%</p>
      </div>
    </motion.div>
  );
}
