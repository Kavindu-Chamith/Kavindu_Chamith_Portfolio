import type { Article, Activity, Competition } from '@/types/portfolio';
import { profile } from '@/lib/profile';

// Temporary portfolio preview. Turn off before publishing real content.
export const showDemoContent = true;

const writingCover = {
  src: '/assets/articles/demo-writing.webp',
  alt: 'AI-generated illustration of a laptop displaying code and analytics',
};
const officeCover = {
  src: '/assets/activities/demo-office.webp',
  alt: 'AI-generated illustration of a technology training session',
};
const hackathonCover = {
  src: '/assets/competitions/demo-hackathon.webp',
  alt: 'AI-generated illustration of people collaborating on laptops',
};

export const demoArticles: Article[] = [
  {
    id: 'demo-writing-1',
    demo: true,
    title: 'Building reliable data pipelines with Python',
    description: 'An example article covering data validation, incremental loading, and designing pipelines that are easy to monitor and maintain.',
    date: '2026-10-15',
    cover: writingCover,
    tags: ['Python', 'Data Engineering', 'ETL'],
    readingMinutes: 7,
    linkedinUrl: profile.linkedin,
    isFeatured: true,
  },
  {
    id: 'demo-writing-2',
    demo: true,
    title: 'From React components to a cohesive design system',
    description: 'A sample guide to reusable components, consistent design tokens, accessible interactions, and responsive layouts.',
    date: '2026-09-20',
    cover: hackathonCover,
    tags: ['React', 'TypeScript', 'UI/UX'],
    readingMinutes: 5,
    linkedinUrl: profile.linkedin,
  },
  {
    id: 'demo-writing-3',
    demo: true,
    title: 'Understanding REST API design',
    description: 'An introductory look at resource modeling, HTTP status codes, request validation, and predictable error handling.',
    date: '2026-08-12',
    cover: writingCover,
    tags: ['Backend', 'API Design', 'Web Development'],
    readingMinutes: 6,
    linkedinUrl: profile.linkedin,
  },
  {
    id: 'demo-writing-4', demo: true, date: '2026-07-01', cover: officeCover,
    title: 'Code reviews that teach', description: 'How to turn a review comment into a practical lesson for the whole team.',
    tags: ['Git', 'Teamwork'], linkedinUrl: profile.linkedin,
  },
  {
    id: 'demo-writing-5', demo: true, date: '2026-06-10', cover: hackathonCover,
    title: 'Testing a checkout flow', description: 'A walkthrough of the edge cases that matter in a shopping cart.',
    tags: ['Testing'], linkedinUrl: profile.linkedin,
  },
];

export const demoActivities: Activity[] = [
  {
    id: 'demo-activity-1',
    demo: true,
    title: 'Inside a software engineering team',
    organization: 'Example technology company',
    category: 'Industrial Visit',
    date: '2026-10-10',
    location: 'Sample office location',
    cover: officeCover,
    gallery: [hackathonCover],
    description: 'A fictional industry visit illustrating how teams collaborate on real-world software delivery, architecture, and quality assurance.',
    outcomes: ['Explore the software delivery lifecycle', 'Understand code review and team collaboration'],
  },
  {
    id: 'demo-activity-2',
    demo: true,
    title: 'Introduction to modern web development',
    organization: 'Example student tech community',
    category: 'Knowledge-Sharing Session',
    date: '2026-09-18',
    location: 'Sample campus venue',
    cover: hackathonCover,
    description: 'A sample peer-learning session focused on component-based development and building responsive interfaces.',
    outcomes: ['Practice explaining technical concepts', 'Explore reusable front-end architecture'],
  },
  {
    id: 'demo-activity-3',
    demo: true,
    title: 'Data visualization fundamentals',
    organization: 'Example developer community',
    category: 'Technical Workshop',
    date: '2026-08-26',
    location: 'Sample workshop venue',
    cover: writingCover,
    description: 'An illustrative hands-on workshop demonstrating how to transform raw datasets into meaningful visual insights.',
    outcomes: ['Select appropriate visualizations', 'Identify patterns and communicate findings'],
  },
  {
    id: 'demo-activity-4', demo: true, date: '2026-07-01', cover: officeCover,
    title: 'A tour of a cloud operations center', organization: 'Example cloud provider',
    category: 'Industrial Visit', location: 'Sample operations center',
    description: 'A demo visit exploring the tools behind service availability.',
    outcomes: ['Understand service monitoring and incident response'],
  },
  {
    id: 'demo-activity-5', demo: true, date: '2026-06-10', cover: hackathonCover,
    title: 'Git for group projects', organization: 'Example student group',
    category: 'Knowledge-Sharing Session', location: 'Online',
    description: 'A demo session about collaborating on a shared repository.',
    outcomes: ['Practice resolving conflicting edits'],
  },
];

export const demoCompetitions: Competition[] = [
  {
    id: 'demo-competition-1',
    demo: true,
    name: 'Campus Innovation Hackathon',
    organizer: 'Example university tech society',
    date: '2026-10-24',
    status: 'Finalist',
    projectTitle: 'CampusConnect',
    projectDescription: 'A fictional student collaboration platform for discovering events, forming study groups, and sharing resources.',
    team: 'Team of four',
    role: 'Full-stack developer',
    contribution: 'Example contribution covering the responsive user interface, API integration, and team coordination.',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL'],
    outcome: 'Example finalist-stage prototype presentation.',
    learning: 'Prioritizing features and communicating technical decisions under time constraints.',
    photos: [hackathonCover, officeCover],
  },
  {
    id: 'demo-competition-2',
    demo: true,
    name: 'Data Insights Challenge',
    organizer: 'Example analytics community',
    date: '2026-09-07',
    status: 'Participant',
    projectTitle: 'UrbanFlow Analytics',
    projectDescription: 'A fictional dashboard for exploring transport demand and visualizing trends from a sample dataset.',
    team: 'Team of three',
    role: 'Data engineer',
    contribution: 'Example contribution involving data cleaning, transformation, and dashboard development.',
    technologies: ['Python', 'SQL', 'Power BI'],
    outcome: 'Example end-to-end analytics prototype.',
    learning: 'Balancing data quality, analysis, and effective presentation.',
    photos: [writingCover],
  },
  {
    id: 'demo-competition-3', demo: true, date: '2026-08-03', photos: [officeCover],
    name: 'Open Design Sprint', organizer: 'Example design club', status: 'Participant',
    projectTitle: 'Wayfinder', projectDescription: 'A sample indoor navigation tool for a busy campus.',
    team: 'Pair', role: 'UI designer', contribution: 'Designed a map and route selector.',
    technologies: ['Figma'], outcome: 'Clickable prototype', learning: 'Testing navigation with users.',
  },
  {
    id: 'demo-competition-4', demo: true, date: '2026-07-03', photos: [hackathonCover],
    name: 'Weekend Web Challenge', organizer: 'Example web club', status: 'Shortlisted',
    projectTitle: 'Seat Finder', projectDescription: 'A demo reservation system for shared study spaces.',
    team: 'Team of three', role: 'Developer', contribution: 'Created the availability view.',
    technologies: ['React'], outcome: 'Working demo', learning: 'Synchronizing reservation data.',
  },
  {
    id: 'demo-competition-5', demo: true, date: '2026-06-03', photos: [writingCover],
    name: 'Data Cleanup Sprint', organizer: 'Example data club', status: 'Participant',
    projectTitle: 'Clean Sheets', projectDescription: 'A sample tool for finding duplicate spreadsheet entries.',
    team: 'Solo', role: 'Developer', contribution: 'Implemented row comparison and validation.',
    technologies: ['Python'], outcome: 'Command-line demo', learning: 'Handling incomplete records.',
  },
];
