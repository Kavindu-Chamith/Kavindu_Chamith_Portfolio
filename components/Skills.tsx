'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { Code2, Database, Layout, Cloud, Server, type LucideIcon } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';

type Skill = { name: string; icon?: string; lightBackground?: boolean };

const devicon = (path: string) => `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${path}`;

const skillCategories: { title: string; Icon: LucideIcon; span: string; glow: string; skills: Skill[] }[] = [
  {
    title: 'Programming languages', Icon: Code2, span: 'lg:col-span-3', glow: 'rgb(var(--accent) / 0.12)',
    skills: [
      { name: 'Python', icon: devicon('python/python-original.svg') },
      { name: 'SQL' },
      { name: 'JavaScript', icon: devicon('javascript/javascript-original.svg') },
      { name: 'TypeScript', icon: devicon('typescript/typescript-original.svg') },
      { name: 'Java', icon: devicon('java/java-original.svg') },
      { name: 'PHP', icon: devicon('php/php-original.svg') },
    ],
  },
  {
    title: 'Web & mobile', Icon: Layout, span: 'lg:col-span-3', glow: 'rgb(var(--accent-2) / 0.1)',
    skills: [
      { name: 'React', icon: devicon('react/react-original.svg') },
      { name: 'Next.js', icon: devicon('nextjs/nextjs-original.svg'), lightBackground: true },
      { name: 'React Native (Expo)', icon: devicon('react/react-original.svg') },
      { name: 'HTML', icon: devicon('html5/html5-original.svg') },
      { name: 'CSS', icon: devicon('css3/css3-original.svg') },
      { name: 'Bootstrap', icon: devicon('bootstrap/bootstrap-original.svg') },
      { name: 'Tailwind CSS', icon: devicon('tailwindcss/tailwindcss-original.svg') },
    ],
  },
  {
    title: 'Backend & databases', Icon: Database, span: 'lg:col-span-3', glow: 'rgb(var(--accent-3) / 0.1)',
    skills: [
      { name: 'Node.js', icon: devicon('nodejs/nodejs-original.svg') },
      { name: 'PostgreSQL', icon: devicon('postgresql/postgresql-original.svg') },
      { name: 'MySQL', icon: devicon('mysql/mysql-original.svg') },
      { name: 'MongoDB', icon: devicon('mongodb/mongodb-original.svg') },
      { name: 'Supabase', icon: devicon('supabase/supabase-original.svg') },
      { name: 'Firebase', icon: devicon('firebase/firebase-plain.svg') },
    ],
  },
  {
    title: 'Development & QA', Icon: Cloud, span: 'lg:col-span-3', glow: 'rgb(var(--accent) / 0.12)',
    skills: [
      { name: 'Git', icon: devicon('git/git-original.svg') },
      { name: 'GitHub', icon: devicon('github/github-original.svg'), lightBackground: true },
      { name: 'Postman', icon: devicon('postman/postman-original.svg') },
      { name: 'Playwright', icon: devicon('playwright/playwright-original.svg') },
      { name: 'Jira', icon: devicon('jira/jira-original.svg') },
      { name: 'Docker', icon: devicon('docker/docker-original.svg') },
      { name: 'Figma', icon: devicon('figma/figma-original.svg') },
      { name: 'AWS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.15.1/icons/amazonwebservices/amazonwebservices-original-wordmark.svg', lightBackground: true },
    ],
  },
  {
    title: 'Data engineering tools', Icon: Server, span: 'lg:col-span-2', glow: 'rgb(var(--accent-2) / 0.1)',
    skills: [
      { name: 'Apache NiFi' },
      { name: 'Apache Airflow', icon: devicon('apacheairflow/apacheairflow-original.svg') },
      { name: 'Apache Spark', icon: devicon('apachespark/apachespark-original.svg') },
      { name: 'Apache Kafka', icon: devicon('apachekafka/apachekafka-original.svg'), lightBackground: true },
    ],
  },
  {
    title: 'Pipelines & warehousing', Icon: Database, span: 'lg:col-span-2', glow: 'rgb(var(--accent-3) / 0.1)',
    skills: [
      { name: 'ETL / ELT' },
      { name: 'Data ingestion' },
      { name: 'Data cleaning' },
      { name: 'Transformation' },
      { name: 'Batch processing' },
      { name: 'Data integration' },
      { name: 'Dimensional modelling' },
      { name: 'Star & snowflake schemas' },
      { name: 'Fact & dimension tables' },
      { name: 'Warehouse design' },
    ],
  },
  {
    title: 'Analytics & visualization', Icon: Layout, span: 'lg:col-span-2', glow: 'rgb(var(--accent-2) / 0.1)',
    skills: [
      { name: 'Power BI' },
      { name: 'Tableau' },
    ],
  },
];

const allSkills = skillCategories.flatMap((c) => c.skills).filter((s, i, arr) => arr.findIndex((x) => x.name === s.name) === i);

function SkillIcon({ skill, size = 36 }: { skill: Skill; size?: number }) {
  if (!skill.icon) {
    return <Database aria-hidden size={size} className="text-fg/80" />;
  }
  return (
    <Image
      src={skill.icon}
      alt=""
      width={size}
      height={size}
      className={`skill-logo object-contain ${skill.lightBackground ? 'rounded-lg bg-fg p-1' : ''}`}
      style={{ width: size, height: size }}
    />
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          index="01"
          eyebrow="Skills"
          title="Tools I"
          highlight="build with"
          description="A toolkit for web and mobile applications, backend development, software testing and data engineering."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {skillCategories.map(({ title, Icon, span, glow, skills }, ci) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: ci * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className={`${span} ${ci === skillCategories.length - 1 ? 'sm:col-span-2 lg:col-span-2' : ''}`}
            >
              <TiltCard intensity={5} glow={glow} className="rounded-3xl p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="flex items-center gap-3 font-display text-lg font-semibold">
                    <span className="glass-pill grid h-9 w-9 place-items-center rounded-xl text-accent2">
                      <Icon className="h-4 w-4" />
                    </span>
                    {title}
                  </h3>
                  <span className="font-mono text-xs text-subtle">{String(skills.length).padStart(2, '0')}</span>
                </div>
                <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {skills.map((skill) => (
                    <li
                      key={skill.name}
                      className="glass-pill group/skill flex aspect-square flex-col items-center justify-center gap-2 rounded-2xl p-2 transition-all duration-300 hover:-translate-y-1 hover:border-accent/45 hover:bg-accent/10"
                    >
                      <span className="transition-transform duration-300 group-hover/skill:scale-110">
                        <SkillIcon skill={skill} />
                      </span>
                      <span className="text-center text-[10px] leading-tight text-muted transition-colors group-hover/skill:text-fg md:text-[11px]">
                        {skill.name}
                      </span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Infinite marquee of the whole stack */}
        <div className="marquee-mask relative mt-12 overflow-hidden">
          <div className="flex w-max animate-marquee gap-4 hover:[animation-play-state:paused]">
            {[...allSkills, ...allSkills].map((skill, i) => (
              <div key={i} aria-hidden={i >= allSkills.length} className="glass-pill flex items-center gap-2 rounded-full px-4 py-2">
                <SkillIcon skill={skill} size={18} />
                <span className="whitespace-nowrap text-sm text-muted">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
