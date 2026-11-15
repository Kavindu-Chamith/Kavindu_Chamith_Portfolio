'use client';

import { motion, useSpring, useTransform, useMotionTemplate, useReducedMotion } from 'motion/react';
import { type ReactNode, type PointerEvent } from 'react';

type TiltCardProps = {
  children: ReactNode;
  className?: string;
  /** Max rotation in degrees. */
  intensity?: number;
  /** Colour of the spotlight that follows the pointer. */
  glow?: string;
};

/**
 * A glass panel that tilts toward the pointer in 3D, with a spotlight and a
 * specular sheen that track the cursor across the surface.
 */
export default function TiltCard({
  children,
  className = '',
  intensity = 10,
  glow = 'rgb(var(--accent) / 0.12)',
}: TiltCardProps) {
  const reducedMotion = useReducedMotion();
  const spring = { stiffness: 160, damping: 22, mass: 0.75 };
  const px = useSpring(0.5, spring);
  const py = useSpring(0.5, spring);
  const rotateX = useTransform(py, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(px, [0, 1], [-intensity, intensity]);
  const mx = useTransform(px, v => `${v * 100}%`);
  const my = useTransform(py, v => `${v * 100}%`);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${mx} ${my}, ${glow}, transparent 60%)`;
  const sheen = useMotionTemplate`linear-gradient(115deg, transparent 20%, rgb(var(--accent-2) / 0.06) ${mx}, transparent 80%)`;

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };

  const reset = () => {
    px.set(0.5);
    py.set(0.5);
  };

  return (
    <div
      style={{ perspective: 1000 }}
      className="group h-full"
      onPointerMove={handleMove}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      <motion.div
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`glass glass-edge h-full overflow-hidden ${className}`}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 motion-safe:group-hover:opacity-100"
          style={{ background: spotlight }}
        />
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 motion-safe:group-hover:opacity-100"
          style={{ background: sheen }}
        />
        <div className="relative z-10 h-full" style={{ transform: 'translateZ(30px)' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
