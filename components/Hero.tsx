'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Download, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import { profile } from '@/lib/profile';
// import HeroSquarePattern from '@/components/HeroSquarePattern';

const OrbitScene = dynamic(() => import('@/components/three/OrbitScene'), { ssr: false });

const roles = ['Full-Stack Developer', 'Mobile Developer', 'Aspiring Data Engineer'];

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail },
];

const ease = [0.22, 1, 0.36, 1] as const;

function RotatingRole() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % roles.length), 2600);
    return () => clearInterval(t);
  }, []);

  return (
    <span className="relative inline-flex h-[1.4em] overflow-hidden align-bottom">
      <span key={roles[i]} className="animate-role-in">
        <span className="whitespace-nowrap font-medium text-accent2">{roles[i]}</span>
      </span>
    </span>
  );
}

/** Each line slides up from behind a mask — a clean, editorial reveal. */
function MaskLine({ children, delay, ready }: { children: React.ReactNode; delay: number; ready: boolean }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={ready ? { y: '0%' } : undefined}
        transition={{ duration: 1.1, delay, ease }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);

  const reveal = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="main" ref={ref} className="relative flex min-h-screen items-center overflow-hidden px-4 pb-16 pt-28 md:px-6">
      {/* <HeroSquarePattern active={ready} /> */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Copy */}
        <motion.div style={{ y: contentY }} className="order-2 text-center lg:order-1 lg:text-left">
          <h1 className="font-display text-6xl font-semibold leading-[0.92] tracking-[-0.04em] sm:text-7xl xl:text-[7.5rem]">
            <MaskLine delay={0.2} ready={ready}>
              <span className="text-fg">Kavindu</span>
            </MaskLine>
            <MaskLine delay={0.32} ready={ready}>
              <span className="text-fg">Chamith</span>
              <span className="text-accent">.</span>
            </MaskLine>
          </h1>

          <motion.p {...reveal(0.55)} className="mt-6 font-display text-base text-muted sm:text-xl md:text-2xl">
            <RotatingRole />
          </motion.p>

          <motion.p {...reveal(0.65)} className="mx-auto mt-6 max-w-lg text-sm leading-relaxed text-muted md:text-base lg:mx-0">
            I&apos;m a Software Engineering undergraduate at Sabaragamuwa University of Sri Lanka,
            building web and mobile applications with React, Next.js and TypeScript.
            I also work with Python, SQL, ETL workflows and Power BI to build reliable data solutions,
            bringing a creative eye from my background in graphic design.
          </motion.p>

          <motion.div {...reveal(0.75)} className="mx-auto mt-9 flex max-w-lg flex-col items-start gap-3 lg:mx-0">
            <div className="flex flex-wrap gap-3">
              <a href={profile.cv} download="KavinduChamith_DataEngineering_CV.pdf" className="btn-glass">
                <Download className="h-4 w-4" /> Data Engineering CV <span className="sr-only">(PDF)</span>
              </a>
              <a href={profile.softwareCV} download="Kavindu_Chamith_Software_Engineering_CV.docx" className="btn-primary">
                <Download className="h-4 w-4" /> Software Engineering CV <span className="sr-only">(Word document)</span>
              </a>
            </div>
            <div className="flex gap-1">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-accent/10 hover:text-accent2"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </motion.div>

        </motion.div>

        {/* The original sphere-to-portrait animation, using the transparent personal cutout. */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : undefined}
          transition={{ duration: 1.6, delay: 0.3 }}
          className="relative order-1 mx-auto aspect-square w-full max-w-[300px] sm:max-w-[400px] lg:order-2 lg:max-w-[540px]"
        >
          <div
            role="img"
            aria-label={`Animated particle portrait of ${profile.fullName}`}
            className="pointer-events-none absolute inset-[-12%]"
          >
            <OrbitScene active={ready} />
          </div>
        </motion.div>
      </div>

    </section>
  );
}
