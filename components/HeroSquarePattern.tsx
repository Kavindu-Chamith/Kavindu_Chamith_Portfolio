'use client';

import { useEffect, useRef } from 'react';

// Adapted from PixelGrid in Kavindu-Chamith/InfoBash/src/components/Hero.tsx.
// Three shuffled fields share the same fine square grid and portrait protection.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const smooth = (start: number, end: number, n: number) => {
  const t = clamp((n - start) / (end - start));
  return t * t * (3 - 2 * t);
};

type Square = { x: number; y: number; nx: number; ny: number; row: number; col: number; threshold: number; mask: number; alpha: number };
type PatternKind = 'ribbons' | 'arcs' | 'clusters';
type Preset = { kind: PatternKind; seed: number; scale: number; speed: number; direction: number; anchorX: number; anchorY: number; hold: number };

const PATTERNS: PatternKind[] = ['ribbons', 'arcs', 'clusters'];
const TRANSITION_SECONDS = 2.5;
const gaussian = (x: number, y: number) => Math.exp(-(x * x + y * y));

function fieldFor(preset: Preset, time: number, aspect: number): (square: Square) => number {
  const { seed, scale } = preset;
  const t = time * preset.speed * preset.direction;

  if (preset.kind === 'arcs') {
    return ({ nx, ny }) => {
      const dx = (nx - preset.anchorX) * aspect;
      const dy = ny - preset.anchorY;
      const radius = Math.hypot(dx, dy);
      const arcs = (0.5 + 0.5 * Math.cos(radius * 26 / scale - t * 0.85 + seed)) ** 4;
      const breakup = 0.85 + 0.15 * Math.sin(Math.atan2(dy, dx) * 3 + t * 0.2 + seed);
      return clamp(arcs * breakup);
    };
  }

  if (preset.kind === 'clusters') {
    const spots = [
      { x: 0.18 + Math.sin(t * 0.12 + seed) * 0.1, y: 0.12 + Math.cos(t * 0.15) * 0.07, rx: 0.2, ry: 0.15 },
      { x: 0.78 + Math.cos(t * 0.14 + seed) * 0.14, y: 0.12 + Math.sin(t * 0.18) * 0.1, rx: 0.24, ry: 0.18 },
      { x: 0.51 + Math.sin(t * 0.1 + seed * 2) * 0.16, y: 0.62 + Math.cos(t * 0.13 + seed) * 0.22, rx: 0.18, ry: 0.24 },
      { x: 0.86 + Math.sin(t * 0.16 + 2) * 0.1, y: 0.87 + Math.cos(t * 0.12 + seed) * 0.06, rx: 0.24, ry: 0.2 },
    ];
    return ({ nx, ny }) => {
      let field = 0;
      for (const spot of spots) field += gaussian((nx - spot.x) / (spot.rx * scale), (ny - spot.y) / (spot.ry * scale));
      return clamp(field * (0.75 + 0.25 * Math.sin(nx * 12 + ny * 8 - t * 0.35 + seed)));
    };
  }

  return ({ nx, ny, row, col }) => {
    const wave1 = Math.sin(col * 0.11 / scale + row * 0.07 - t * 0.38 + seed);
    const wave2 = Math.cos(col * 0.055 - row * 0.12 / scale + t * 0.26 + seed * 0.6);
    const wave = (wave1 * 0.55 + wave2 * 0.45) * 0.5 + 0.5;
    const center = 0.55 + Math.sin(ny * 7 - t * 0.16 + seed) * 0.15;
    const ribbon = gaussian((nx - center) / (0.18 * scale), 0);
    const corners = gaussian((nx - 0.84) / 0.28, ny / 0.24)
      + gaussian((nx - 0.67) / 0.26, (ny - 0.92) / 0.22);
    return clamp(wave * 0.56 + ribbon * 0.35 + corners * 0.35);
  };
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
    let squares: Square[] = [];
    let visible = true;
    let raf = 0;
    let lastFrame = 0;
    let phase = 5;
    let mobile = false;
    let color = '';
    let bag: PatternKind[] = [];
    let lastKind: PatternKind | undefined;

    function nextPreset(): Preset {
      // A shuffled bag shows every family before repeating, with no back-to-back repeats.
      if (!bag.length) {
        bag = [...PATTERNS];
        for (let i = bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [bag[i], bag[j]] = [bag[j], bag[i]];
        }
        if (bag[bag.length - 1] === lastKind) [bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]];
      }
      const kind = bag.pop()!;
      lastKind = kind;
      return {
        kind,
        seed: Math.random() * Math.PI * 2,
        scale: 0.85 + Math.random() * 0.3,
        speed: 0.8 + Math.random() * 0.3,
        direction: Math.random() < 0.5 ? -1 : 1,
        anchorX: 0.58 + Math.random() * 0.2,
        anchorY: 0.28 + Math.random() * 0.2,
        hold: 5.5 + Math.random() * 1.5,
      };
    }

    let current = nextPreset();
    let upcoming = nextPreset();
    let sceneStartedAt = phase;

    function draw(time: number, immediate = false) {
      if (!ctx || !canvas) return;
      while (time - sceneStartedAt >= current.hold + TRANSITION_SECONDS) {
        sceneStartedAt += current.hold + TRANSITION_SECONDS;
        current = upcoming;
        upcoming = nextPreset();
      }
      const blend = smooth(current.hold, current.hold + TRANSITION_SECONDS, time - sceneStartedAt);
      const fromField = fieldFor(current, time, width / height);
      const toField = blend > 0 ? fieldFor(upcoming, time, width / height) : null;
      const revealSeed = current.seed * (1 - blend) + upcoming.seed * blend;
      if (canvas.dataset.pattern !== current.kind) canvas.dataset.pattern = current.kind;
      ctx.clearRect(0, 0, width, height);
      const size = mobile ? 2 : 3;

      for (const square of squares) {
        const { nx, ny } = square;
        const from = fromField(square);
        const field = toField ? from * (1 - blend) + toField(square) * blend : from;
        const density = clamp((field - 0.28) / 0.65);
        const coverage = smooth(square.threshold - 0.12, square.threshold + 0.12, density);
        // A travelling fade also reaches the corner clusters, so the right never stays permanently lit.
        const reveal = smooth(0.08, 0.68, 0.5 + 0.5 * Math.sin(time * 0.55 + nx * 4.6 - ny * 3.2 + revealSeed * 0.3));
        const target = coverage * field * reveal * square.mask * (mobile ? 0.44 : 0.62);
        square.alpha = immediate ? target : square.alpha + (target - square.alpha) * 0.14;
        if (square.alpha < 0.008) continue;
        ctx.fillStyle = `rgba(${color},${square.alpha.toFixed(3)})`;
        ctx.fillRect(square.x, square.y, size, size);
      }
    }

    function frame(now: number) {
      if (!active || !visible || document.hidden || reducedMotion.matches) return;
      if (!lastFrame || now - lastFrame >= 1000 / (mobile ? 16 : 24)) {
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
      squares = [];

      for (let row = 0; row * 8 < height; row++) {
        for (let col = 0; col * 8 < width; col++) {
          const x = col * 8;
          const y = row * 8;
          const nx = x / width;
          const ny = y / height;
          // Protect the whole portrait, including its broad shoulders and suit, with soft overlapping masks.
          const dx = copy ? Math.max(copy.left - rect.left - x, 0, x - (copy.right - rect.left)) : width;
          const dy = copy ? Math.max(copy.top - rect.top - y, 0, y - (copy.bottom - rect.top)) : height;
          const copyMask = 0.08 + 0.92 * smooth(0, 115, Math.hypot(dx, dy));
          const headDistance = Math.hypot((x - portraitX) / (portraitWidth * 0.26), (y - headY) / (portraitHeight * 0.34));
          const torsoDistance = (((x - portraitX) / (portraitWidth * 0.49)) ** 4
            + ((y - torsoY) / (portraitHeight * 0.18)) ** 4) ** 0.25;
          const portraitMask = 0.008 + 0.992 * smooth(1, 1.45, Math.min(headDistance, torsoDistance));
          const edgeMask = smooth(0, 0.07, ny) * (1 - smooth(0.8, 1, ny))
            * smooth(0, 0.045, nx) * (1 - smooth(0.955, 1, nx));
          squares.push({ x, y, nx, ny, row, col, threshold: (BAYER[(row % 4) * 4 + col % 4] + 0.5) / 16, mask: copyMask * portraitMask * edgeMask, alpha: 0 });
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

  return <canvas ref={ref} data-hero-pattern="squares" aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-[1400ms] ${active ? 'opacity-100' : 'opacity-0'}`} />;
}
