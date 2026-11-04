'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import EducationExperience from '@/components/EducationExperience';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import Background from '@/components/Background';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Render the page beneath the preloader while its first assets initialize.
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1700);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <CustomCursor />
      <AnimatePresence>{isLoading && <Preloader key="preloader" />}</AnimatePresence>
      <Background />
      <main className="relative min-h-screen text-fg">
        <Navigation />
        <Hero ready={!isLoading} />
        <Skills />
        <EducationExperience />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
