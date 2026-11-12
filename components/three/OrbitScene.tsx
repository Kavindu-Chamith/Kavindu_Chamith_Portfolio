'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { profile } from '@/lib/profile';

const PORTRAIT_SRC = profile.particlePortrait;
const PORTRAIT_HEIGHT = 2.45;
// Balance the transparent padding above the head without changing the cutout or dot scale.
const PORTRAIT_Y_OFFSET = 0.3;
const CAMERA_Z = 3.2;
const FOV = 45;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uCell;
  uniform float uMorph;
  uniform vec2 uPointer;
  attribute vec3 aTarget;
  attribute float aBright;
  attribute float aRand;
  varying float vAlpha;
  varying float vY;
  varying float vM;
  varying float vDust;

  void main() {
    // Sphere state: two slow interfering waves ripple the shell outward.
    float wave = sin(position.y * 3.0 + uTime * 0.8) * 0.5 + sin(position.x * 4.0 - uTime * 0.6) * 0.5;
    vec3 sphere = position * (1.0 + wave * 0.06 + (aRand - 0.5) * 0.05);

    // Portrait state: a barely-there shimmer so the dots feel alive without blurring the likeness.
    vec3 target = aTarget;
    target.z += sin(uTime * 1.1 + aRand * 6.2831) * 0.006;

    // Start scattering only in the final ~10% of the photo, then continue below its edge.
    float bottomT = clamp((-target.y - 0.68) / 0.5, 0.0, 1.0);

    // Particles closer to the bottom have a progressively higher chance of breaking into free-floating dust
    float dustChance = smoothstep(0.08, 0.92, bottomT);
    float isDust = smoothstep(0.2, 0.8, dustChance * (0.55 + 0.85 * aRand));

    // Stardust floating dynamics: gentle sway, continuous downward drift, and depth float
    float driftSpeed = 0.35 + aRand * 0.45;
    float driftTime = uTime * driftSpeed + aRand * 6.2831;

    vec3 drift = vec3(
      sin(driftTime * 0.75 + aRand * 3.14) * (0.05 + 0.15 * bottomT),
      -abs(sin(driftTime * 0.45)) * (0.1 + 0.22 * bottomT) - bottomT * 0.14,
      cos(driftTime * 0.65 + aRand * 4.71) * (0.04 + 0.12 * bottomT)
    );

    // Apply drift to the target position based on isDust
    target += drift * isDust;

    // Staggered morph, with particles arcing outward mid-flight.
    float m = smoothstep(aRand * 0.45, aRand * 0.45 + 0.55, uMorph);
    vec3 p = mix(sphere, target, m);
    p += normalize(position) * sin(m * 3.14159) * 0.4 * aRand;

    // Repel nearby dots: floating stardust is lighter and scatters more playfully when cursor approaches
    vec2 d = p.xy - uPointer;
    float dist = length(d);
    float pushRadius = mix(0.35, 0.55, isDust);
    float pushStrength = mix(0.14, 0.3, isDust);
    float push = (1.0 - smoothstep(0.0, pushRadius, dist)) * m;
    p.xy += normalize(d + vec2(0.0001)) * push * pushStrength;
    p.z += push * (0.3 + isDust * 0.35);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    // Halftone dot sizing: stardust particles taper down into fine embers
    float sphereSize = uSize * (0.5 + aRand);
    float dotSize = uCell * 1.15 * sqrt(max(0.0, aBright));
    dotSize *= mix(1.0, 0.4 + 0.6 * aRand, isDust);
    gl_PointSize = mix(sphereSize, dotSize, m) / -mv.z;

    // Sphere: points facing the camera are bright, the far side fades.
    float facing = normalize((modelViewMatrix * vec4(position, 0.0)).xyz).z;
    float sphereAlpha = 0.12 + 0.88 * smoothstep(-0.6, 1.0, facing);

    // Portrait alpha: smooth brightness response + graceful fade at the bottom
    float bottomFade = 1.0 - smoothstep(0.25, 1.0, bottomT) * 0.95;
    float portraitAlpha = smoothstep(0.002, 0.06, aBright) * bottomFade;
    vAlpha = mix(sphereAlpha, portraitAlpha, m);

    vY = mix(position.y, target.y / (${PORTRAIT_HEIGHT.toFixed(2)} * 0.5), m);
    vM = m;
    vDust = isDust * m;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uC1;
  uniform vec3 uC2;
  uniform vec3 uC3;
  varying float vAlpha;
  varying float vY;
  varying float vM;
  varying float vDust;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    // Soft glow while a sphere or dust ember, crisp dots in the portrait.
    float softness = mix(0.05, mix(0.38, 0.14, vDust), vM);
    float a = smoothstep(0.5, softness, d);

    // Base color gradient (white with subtle red rim)
    float t = clamp(vY * 0.5 + 0.5, 0.0, 1.0);
    vec3 grad = mix(mix(uC3, uC1, smoothstep(0.0, 0.5, t)), uC2, smoothstep(0.5, 1.0, t));
    vec3 baseColor = mix(vec3(0.957, 0.957, 0.961), grad, mix(0.35, 0.12, vM));

    // Drifting stardust sparkles with warm coral/crimson ember highlights
    vec3 emberColor = mix(uC2, uC3, clamp(sin(vDust * 3.1415 + vY * 2.0) * 0.5 + 0.5, 0.0, 1.0));
    vec3 finalColor = mix(baseColor, emberColor, vDust * 0.65);

    gl_FragColor = vec4(finalColor, a * vAlpha * 0.9);
  }
`;

/**
 * Turns the cut-out portrait into a halftone: the image is downscaled so each pixel becomes one grid cell
 * (the browser averages the pixels in each cell), and every opaque cell becomes a dot whose size follows
 * its brightness. Cells are hex-packed and given a gentle cylindrical bulge so the head has volume.
 */
async function samplePortrait(maxDots: number) {
  const img = new Image();
  img.src = PORTRAIT_SRC;
  await img.decode();

  // Keep the full portrait height so the fade begins at the actual lower edge of the photo.
  const srcW = img.width;
  const srcH = img.height;
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!;

  // Pass 1: measure how much of the frame is the subject, to pick a cell size that fits the dot budget.
  canvas.width = srcW;
  canvas.height = srcH;
  ctx.drawImage(img, 0, 0);
  const full = ctx.getImageData(0, 0, srcW, srcH).data;
  let opaque = 0;
  for (let i = 3; i < full.length; i += 4) if (full[i] > 140) opaque++;
  const step = Math.max(1, Math.sqrt(opaque / maxDots) * 1.03);

  // Pass 2: downscale so one pixel = one cell.
  const cols = Math.floor(srcW / step);
  const rows = Math.floor(srcH / step);
  canvas.width = cols;
  canvas.height = rows;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, 0, 0, srcW, srcH, 0, 0, cols, rows);
  const data = ctx.getImageData(0, 0, cols, rows).data;

  const cell = PORTRAIT_HEIGHT / rows;
  const halfW = (cols * cell) / 2;
  const targets = new Float32Array(maxDots * 3);
  const bright = new Float32Array(maxDots);

  let n = 0;
  for (let r = 0; r < rows && n < maxDots; r++) {
    // Keep all portrait dots through the photo, then disperse them in a short trail below it.
    const rowRatio = r / (rows - 1);
    const fadeZone = Math.max(0, Math.min(1, (rowRatio - 0.9) / 0.1));

    for (let c = 0; c < cols && n < maxDots; c++) {
      const o = (r * cols + c) * 4;
      if (data[o + 3] < 140) continue;

      // In the fade zone, stochastic dropout thins out the particles so the rigid row breaks into scattered stardust
      if (fadeZone > 0) {
        // High-frequency pseudo-random hash based on cell coordinates
        const hash = Math.abs(Math.sin(r * 12.9898 + c * 78.233) * 43758.5453) % 1;
        if (hash < fadeZone * 0.58) continue;
      }

      const lum = (0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2]) / 255;
      // Stretched to the face's measured brightness range (~0.08–0.7) so brows, eyes, nose and jaw separate.
      const b = Math.min(Math.max((lum - 0.07) / 0.6, 0), 1);

      const x = (c + 0.5 + (r % 2) * 0.5) * cell - halfW;
      const y = PORTRAIT_HEIGHT / 2 - (r + 0.5) * cell + PORTRAIT_Y_OFFSET;
      const bulge = Math.sqrt(Math.max(0, 1 - (x / (halfW * 1.1)) ** 2)) * 0.25;
      targets.set([x, y, bulge + b * 0.08 - 0.15], n * 3);

      // A small floor keeps dark clothing visible as fine dots; the bottom edge fades smoothly.
      const fade = Math.pow(1.0 - fadeZone, 0.75);
      bright[n] = (0.06 + 0.94 * Math.pow(b, 1.1)) * Math.max(0.015, fade);
      n++;
    }
  }

  // Leftover particles (if the grid came in under budget) join a real dot invisibly.
  for (let i = n; i < maxDots; i++) targets.set(targets.subarray(((i % n) * 3), (i % n) * 3 + 3), i * 3);

  return { targets, bright, cell };
}

function ParticlePortrait({ count, active }: { count: number; active: boolean }) {
  const points = useRef<THREE.Points>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const cell = useRef(0);
  const pointer = useRef({ x: -9999, y: -9999 });

  useEffect(() => {
    // The portrait canvas ignores pointer events, so track the cursor on the window.
    const onMove = (event: PointerEvent) => {
      pointer.current.x = event.clientX;
      pointer.current.y = event.clientY;
    };
    const clearPointer = () => {
      pointer.current.x = -9999;
      pointer.current.y = -9999;
    };
    const onOut = (event: PointerEvent) => {
      if (!event.relatedTarget) clearPointer();
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerout', onOut, { passive: true });
    window.addEventListener('blur', clearPointer);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerout', onOut);
      window.removeEventListener('blur', clearPointer);
    };
  }, []);

  const geometry = useMemo(() => {
    // Fibonacci sphere: evenly spaced points with no clumping at the poles.
    const positions = new Float32Array(count * 3);
    const rand = new Float32Array(count);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      positions.set([Math.cos(theta) * r, y, Math.sin(theta) * r], i * 3);
      // Deterministic hash instead of Math.random, so the geometry is identical on every render.
      const h = Math.sin(i * 12.9898) * 43758.5453;
      rand[i] = h - Math.floor(h);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    // Until the portrait is sampled the targets sit on the sphere.
    g.setAttribute('aTarget', new THREE.BufferAttribute(positions.slice(), 3));
    g.setAttribute('aBright', new THREE.BufferAttribute(new Float32Array(count).fill(1), 1));
    g.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
    return g;
  }, [count]);

  useEffect(() => {
    let cancelled = false;
    samplePortrait(count).then(({ targets, bright, cell: c }) => {
      const g = points.current?.geometry;
      if (cancelled || !g) return;
      (g.attributes.aTarget as THREE.BufferAttribute).copyArray(targets).needsUpdate = true;
      (g.attributes.aBright as THREE.BufferAttribute).copyArray(bright).needsUpdate = true;
      cell.current = c;
    });
    return () => {
      cancelled = true;
    };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 6 },
      uCell: { value: 0 },
      uMorph: { value: 0 },
      uPointer: { value: new THREE.Vector2(99, 99) },
      uC1: { value: new THREE.Color('#f4f4f5') },
      uC2: { value: new THREE.Color('#f2686c') },
      uC3: { value: new THREE.Color('#e5484d') },
    }),
    []
  );

  useFrame((state, delta) => {
    const m = material.current;
    if (!m) return;
    const { dpr } = state.viewport;
    m.uniforms.uTime.value += delta;
    m.uniforms.uSize.value = 4.2 * dpr;
    // One grid cell in device pixels at distance 1 (the shader divides by depth).
    m.uniforms.uCell.value = (cell.current * state.size.height * dpr) / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)));
    if (active && cell.current) m.uniforms.uMorph.value = Math.min(m.uniforms.uMorph.value + delta / 2.6, 1);

    // Project the window cursor onto the fixed portrait plane.
    const rect = state.gl.domElement.getBoundingClientRect();
    const halfH = Math.tan(THREE.MathUtils.degToRad(FOV / 2)) * CAMERA_Z;
    const ndcX = ((pointer.current.x - rect.left) / rect.width) * 2 - 1;
    const ndcY = 1 - ((pointer.current.y - rect.top) / rect.height) * 2;
    m.uniforms.uPointer.value.set(ndcX * halfH * state.viewport.aspect, ndcY * halfH);
  });

  return (
    <points ref={points} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function OrbitScene({ active = true }: { active?: boolean }) {
  const [visible, setVisible] = useState(true);
  const wrapper = useRef<HTMLDivElement>(null);
  // Client-only component (loaded with ssr: false), so the browser can be probed during the first render.
  const [lowPower] = useState(() => window.matchMedia('(max-width: 768px)').matches || navigator.hardwareConcurrency <= 4);

  useEffect(() => {
    // Stop rendering once the hero scrolls out of view to save GPU/battery.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (wrapper.current) io.observe(wrapper.current);
    return () => {
      io.disconnect();
    };
  }, []);

  return (
    <div ref={wrapper} className="h-full w-full">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, lowPower ? 1.25 : 1.5]}
        camera={{ position: [0, 0, CAMERA_Z], fov: FOV }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <ParticlePortrait count={lowPower ? 22000 : 40000} active={active} />
      </Canvas>
    </div>
  );
}
