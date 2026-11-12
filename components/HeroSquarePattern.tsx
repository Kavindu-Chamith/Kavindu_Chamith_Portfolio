'use client';

import { useEffect, useRef } from 'react';

type Dot = { x: number; y: number; phase: number; strength: number; alpha: number };

// Broad, overlapping halftone patches keep the grid visible across the whole hero.
const CLOUDS = [
  { x: 0.04, y: 0.14, rx: 0.09, ry: 0.24 },
  { x: 0.2, y: 0.48, rx: 0.14, ry: 0.31 },
  { x: 0.4, y: 0.12, rx: 0.09, ry: 0.2 },
  { x: 0.58, y: 0.72, rx: 0.14, ry: 0.27 },
  { x: 0.72, y: 0.27, rx: 0.14, ry: 0.3 },
  { x: 0.91, y: 0.12, rx: 0.1, ry: 0.23 },
  { x: 0.96, y: 0.74, rx: 0.12, ry: 0.28 },
  { x: 0.12, y: 0.88, rx: 0.12, ry: 0.19 },
  { x: 0.39, y: 0.88, rx: 0.15, ry: 0.2 },
];

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (start: number, end: number, n: number) => {
  const t = clamp((n - start) / (end - start));
  return t * t * (3 - 2 * t);
};

function cloudStrength(nx: number, ny: number) {
  let strength = 0;
  for (const cloud of CLOUDS) {
    const dx = (nx - cloud.x) / cloud.rx;
    const dy = (ny - cloud.y) / cloud.ry;
    strength = Math.max(strength, Math.exp(-2.2 * (dx * dx + dy * dy)));
  }
  return strength;
}

export default function HeroSquarePattern({ active }: { active: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest('section');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !hero || !ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let visible = true;
    let raf = 0;
    let lastFrame = 0;
    let phase = 0;
    let mobile = false;
    let color = '';

    function draw(time: number, immediate = false) {
      if (!ctx || !canvas) return;
      const cycle = (time % 9) / 9;
      const patternOpacity = reducedMotion.matches
        ? 1
        : smooth(0.02, 0.2, cycle) * (1 - smooth(0.62, 0.78, cycle));
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = `rgb(${color})`;
      const size = mobile ? 2.4 : 3;

      for (const dot of dots) {
        // The field fades as one cohesive layer, with only a slight per-dot shimmer.
        const shimmer = 0.94 + Math.sin(time * 0.38 + dot.phase) * 0.06;
        const target = dot.strength * shimmer * patternOpacity;
        dot.alpha = immediate ? target : dot.alpha + (target - dot.alpha) * 0.18;
        if (dot.alpha < 0.008) continue;
        ctx.globalAlpha = dot.alpha;
        ctx.fillRect(dot.x, dot.y, size, size);
      }
      ctx.globalAlpha = 1;
    }

    function frame(now: number) {
      if (!active || !visible || document.hidden || reducedMotion.matches) return;
      if (!lastFrame || now - lastFrame >= 1000 / (mobile ? 18 : 24)) {
        phase += lastFrame ? Math.min(now - lastFrame, 100) / 1000 : 0;
        lastFrame = now;
        draw(phase);
      }
      raf = requestAnimationFrame(frame);
    }

    function restart() {
      cancelAnimationFrame(raf);
      lastFrame = 0;
      if (!document.hidden && visible) {
        draw(phase, reducedMotion.matches);
        if (active && !reducedMotion.matches) raf = requestAnimationFrame(frame);
      }
    }

    function resize() {
      if (!canvas || !hero || !ctx) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      mobile = width < 768;
      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      color = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim().split(/\s+/).join(',');

      const rect = hero.getBoundingClientRect();
      const copy = hero.querySelector('h1')?.parentElement?.getBoundingClientRect();
      const portrait = hero.querySelector('[aria-label^="Animated particle portrait"]')?.getBoundingClientRect();
      const portraitX = portrait ? portrait.left - rect.left + portrait.width * 0.5 : width * 0.78;
      const portraitTop = portrait ? portrait.top - rect.top : height * 0.1;
      const portraitWidth = portrait?.width ?? width * 0.7;
      const portraitHeight = portrait?.height ?? height * 0.8;
      const headY = portraitTop + portraitHeight * 0.4;
      const torsoY = portraitTop + portraitHeight * 0.77;
      const spacing = mobile ? 10 : 11;
      dots = [];

      for (let row = 0; row * spacing < height; row++) {
        for (let col = 0; col * spacing < width; col++) {
          const x = col * spacing;
          const y = row * spacing;
          const nx = x / width;
          const ny = y / height;

          // Keep the type and portrait clear, with a shorter and softer transition into the pattern.
          const dx = copy ? Math.max(copy.left - rect.left - x, 0, x - (copy.right - rect.left)) : width;
          const dy = copy ? Math.max(copy.top - rect.top - y, 0, y - (copy.bottom - rect.top)) : height;
          const copyMask = 0.045 + 0.955 * smooth(0, 58, Math.hypot(dx, dy));
          const headDistance = Math.hypot((x - portraitX) / (portraitWidth * 0.26), (y - headY) / (portraitHeight * 0.34));
          const torsoDistance = (((x - portraitX) / (portraitWidth * 0.49)) ** 4
            + ((y - torsoY) / (portraitHeight * 0.18)) ** 4) ** 0.25;
          const portraitMask = 0.006 + 0.994 * smooth(1, 1.42, Math.min(headDistance, torsoDistance));
          const edgeMask = smooth(0, 0.018, ny) * (1 - smooth(0.97, 1, ny))
            * smooth(0, 0.018, nx) * (1 - smooth(0.98, 1, nx));

          // A visible base grid fills the hero; broad clusters create the stronger red halftone patches.
          const field = 0.2 + cloudStrength(nx, ny) * 0.64;
          const mask = copyMask * portraitMask * edgeMask;
          const hash = Math.sin(row * 127.1 + col * 311.7) * 43758.5453;
          const dotPhase = (hash - Math.floor(hash)) * Math.PI * 2;
          dots.push({ x, y, phase: dotPhase, strength: field * mask * (mobile ? 0.62 : 0.72), alpha: 0 });
        }
      }
      draw(phase, true);
      restart();
    }

    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      restart();
    });
    resizeObserver.observe(hero);
    intersectionObserver.observe(hero);
    document.addEventListener('visibilitychange', restart);
    reducedMotion.addEventListener('change', restart);
    resize();

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', restart);
      reducedMotion.removeEventListener('change', restart);
    };
  }, [active]);

  return <canvas ref={ref} data-hero-pattern="square-dots" aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ${active ? 'opacity-100' : 'opacity-0'}`} />;
}
