'use client';

import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect, useMemo } from 'react';
import { profile } from '@/lib/profile';

const primaryLinks = [
  { id: 'main', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education-experience', label: 'Journey' },
  { id: 'projects', label: 'Projects' },
];

export default function Navigation({ sections }: { sections: typeof primaryLinks }) {
  const links = useMemo(() => [...primaryLinks, ...sections, { id: 'contact', label: 'Contact' }], [sections]);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('main');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  useEffect(() => {
    const sections = links.map(link => document.getElementById(link.id));
    const update = () => {
      setScrolled(window.scrollY > 40);
      const marker = Math.min(180, window.innerHeight * 0.4);
      const section = sections.filter(el => el && el.getBoundingClientRect().top <= marker).pop();
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      setActive(bottom ? 'contact' : section?.id ?? 'main');
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && document.getElementById('mobile-links')) {
        setMobileMenuOpen(false);
        document.getElementById('menu-toggle')?.focus();
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [links]);

  return (
    <>
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-accent" />

      <motion.nav
        initial={{ y: -80, x: "-50%", opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        style={{ x: "-50%" }}
        className={`fixed left-1/2 z-50 w-[94%] max-w-6xl rounded-full transition-[top,background-color,border-color] duration-300 ${
          scrolled ? 'glass-blur glass-edge top-3 border border-[var(--line)]' : 'top-5 border border-transparent'
        }`}
      >
        <div className="flex items-center justify-between py-2 pl-5 pr-2">
          <a
            href="#main"
            aria-label={`${profile.name} — Home`}
            className="inline-flex shrink-0 items-center py-0.5 transition-opacity duration-300 hover:opacity-85"
          >
            <Image
              src={profile.logoMark}
              alt=""
              width={338}
              height={428}
              priority
              className="h-8 w-auto object-contain"
            />
          </a>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <a
                key={link.id}
                aria-current={active === link.id ? 'location' : undefined}
                href={`#${link.id}`}
                className={`relative rounded-full px-3 py-2 xl:px-4 text-sm font-medium transition-colors ${
                  active === link.id ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-accent/20 bg-accent/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <a href="#contact" className="btn-primary hidden !px-5 !py-2 text-sm lg:inline-flex">
              Let&apos;s talk
            </a>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="glass-pill grid h-10 w-10 place-items-center rounded-full lg:hidden"
              id="menu-toggle"
              aria-controls={mobileMenuOpen ? "mobile-links" : undefined}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-50%", y: -16, scale: 0.97 }}
            animate={{ opacity: 1, x: "-50%", y: 0, scale: 1 }}
            exit={{ opacity: 0, x: "-50%", y: -16, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            id="mobile-links"
            className="max-h-[calc(100dvh-6rem)] overflow-y-auto glass-blur glass-edge fixed left-1/2 top-20 border border-[var(--line)] z-40 w-[90%] max-w-md rounded-3xl lg:hidden"
          >
            <div className="flex flex-col p-3">
              {links.map((link, i) => (
                <motion.a
                  key={link.id}
                  aria-current={active === link.id ? 'location' : undefined}
                  href={`#${link.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`rounded-2xl px-4 py-3 font-display text-lg transition-colors ${
                    active === link.id ? 'bg-accent/10 text-accent2' : 'text-muted'
                  }`}
                >
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
