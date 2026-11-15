'use client';

import { useState, useEffect } from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Skills from '@/components/Skills';
import EducationExperience from '@/components/EducationExperience';
import Projects from '@/components/Projects';
import Articles from '@/components/Articles';
import Activities from '@/components/Activities';
import Competitions from '@/components/Competitions';
import { getPortfolioContent } from '@/lib/content';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Preloader from '@/components/Preloader';
import CustomCursor from '@/components/CustomCursor';
import Background from '@/components/Background';

const content = getPortfolioContent();
const sections = [
  { id: 'writing', label: 'Writing', render: (index: string) => <Articles index={index} articles={content.writing} /> },
  { id: 'activities', label: 'Activities', render: (index: string) => <Activities index={index} activities={content.activities} /> },
  { id: 'competitions', label: 'Competitions', render: (index: string) => <Competitions index={index} competitions={content.competitions} /> },
] as const;
const published = sections.filter(section => content[section.id].length > 0);
const sectionLinks = published.map(({ id, label }) => ({ id, label }));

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
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <AnimatePresence>{isLoading && <Preloader key="preloader" />}</AnimatePresence>
      <Background />
      <main className="relative min-h-screen text-fg">
        <Navigation sections={sectionLinks} />
        <Hero ready={!isLoading} />
        <Skills />
        <EducationExperience />
        <Projects />
        {published.map(({ id, render }, index) => (
          <section key={id} id={id} className="portfolio-section">
            {render(String(index + 4).padStart(2, '0'))}
          </section>
        ))}
        <Contact index={String(published.length + 4).padStart(2, '0')} />
        <Footer />
      </main>
    </MotionConfig>
  );
}
