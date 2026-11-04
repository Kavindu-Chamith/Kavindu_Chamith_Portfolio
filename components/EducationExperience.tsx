'use client';

import { motion } from 'motion/react';
import { GraduationCap, Briefcase, Calendar, MapPin, Users, type LucideIcon } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

type Entry = { title: string; org: string; period: string; location?: string; description?: string; current?: boolean };

const education: Entry[] = [
  {
    title: 'B.Sc. Honours in Software Engineering',
    org: 'Sabaragamuwa University of Sri Lanka',
    period: 'July 2024 - Present',
    description: 'Faculty of Computing, Department of Software Engineering. Coursework includes web and mobile applications, databases, data structures and algorithms, software engineering, software testing, security and data analytics.',
    current: true,
  },
  {
    title: 'Data Engineering Training Programme',
    org: 'ZuuCrew.ai',
    period: 'June 2026 - Present',
    description: 'Specialized training in advanced SQL, data warehouse architecture, dimensional modelling, ETL/ELT pipelines, distributed processing, orchestration and cloud data engineering.',
    current: true,
  },
  {
    title: 'G.C.E. Advanced Level — Physical Science',
    org: 'Sivali Central College',
    period: '2023',
    location: 'Ratnapura, Sri Lanka',
    description: 'ICT: A · Combined Mathematics: B · Physics: C. Z-score: 1.7.',
  },
];

const experience: Entry[] = [
  {
    title: 'Junior Executive Graphic Designer',
    org: 'Future Life Investment Limited',
    period: '10 February - 28 November 2024',
    location: 'Kadawatha, Sri Lanka',
    description: 'Created digital design materials and promotional graphics, collaborating with the team to deliver creative work on deadline.',
  },
  {
    title: 'Freelance Graphic Designer',
    org: 'Fiverr',
    period: 'April 2021 - November 2023',
    description: 'Designed digital graphics, promotional materials and visual content. Worked directly with clients to understand requirements, incorporate feedback and meet deadlines.',
  },
];

const leadership: Entry[] = [
  {
    title: 'Vice President — Society of Computer Science',
    org: 'Faculty of Computing, Sabaragamuwa University of Sri Lanka',
    period: '2026 / 2027',
    description: 'Contributing to student engagement, event coordination and society activities. Also participated in hackathons, technology competitions and industry visits to IFS, Bhasha Lanka, Creative Software and Microsoft Sri Lanka.',
    current: true,
  },
];

function Timeline({ heading, Icon, items, from }: { heading: string; Icon: LucideIcon; items: Entry[]; from: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: from }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="mb-8 flex items-center gap-3 font-display text-2xl font-semibold">
        <span className="glass grid h-11 w-11 place-items-center rounded-2xl text-fg">
          <Icon className="h-5 w-5" />
        </span>
        {heading}
      </h3>

      <ol className="relative space-y-5 pl-8">
        {/* Glowing rail */}
        <span aria-hidden className="absolute bottom-2 left-[7px] top-2 w-[2px] rounded-full bg-gradient-to-b from-accent2 via-accent to-transparent opacity-60" />

        {items.map((item, i) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.12, duration: 0.6 }}
            className="relative"
          >
            <span aria-hidden className="absolute -left-8 top-6 grid h-4 w-4 place-items-center">
              {item.current && <span className="absolute h-4 w-4 animate-ping rounded-full bg-accent/35" />}
              <span className="h-3 w-3 rounded-full bg-accent2 shadow-[0_0_14px_rgb(var(--accent)/0.55)]" />
            </span>

            <div className="glass glass-edge rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 hover:translate-x-1">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="chip gap-1.5">
                  <Calendar className="h-3 w-3" /> {item.period}
                </span>
                {item.current && <span className="chip border-accent/30 bg-accent/10 text-accent2">Current</span>}
              </div>
              <h4 className="font-display text-lg font-semibold leading-snug">{item.title}</h4>
              <p className="mt-1 text-sm font-medium text-muted">{item.org}</p>
              {item.location && (
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                  <MapPin className="h-3.5 w-3.5" /> {item.location}
                </p>
              )}
              {item.description && <p className="mt-3 text-sm leading-relaxed text-muted">{item.description}</p>}
            </div>
          </motion.li>
        ))}
      </ol>
    </motion.div>
  );
}

export default function EducationExperience() {
  return (
    <section id="education-experience" className="relative px-4 py-24 md:px-6 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="02" eyebrow="Journey" title="Education &" highlight="experience" />
        <div className="grid gap-14 md:grid-cols-2 md:gap-12">
          <Timeline heading="Education" Icon={GraduationCap} items={education} from={-30} />
          <Timeline heading="Experience" Icon={Briefcase} items={experience} from={30} />
        </div>
        <div className="mt-14">
          <Timeline heading="Leadership & community" Icon={Users} items={leadership} from={0} />
          <div className="mt-8 flex flex-wrap gap-2 pl-8" aria-label="Interpersonal skills and languages">
            {['Communication', 'Leadership', 'Teamwork', 'Adaptability', 'Time management', 'Sinhala — native', 'English — professional working proficiency'].map((skill) => (
              <span key={skill} className="chip">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
