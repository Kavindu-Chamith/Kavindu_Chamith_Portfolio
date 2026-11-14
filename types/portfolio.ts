export interface Photo {
  src: string;
  alt: string;
}

export interface Entry {
  isFeatured?: boolean;
  displayOrder?: number;
  id: string;
  date: string;
  demo?: boolean;
}

export interface Article extends Entry {
  title: string;
  description: string;
  cover?: Photo;
  tags?: string[];
  readingMinutes?: number;
  linkedinUrl: string;
  featured?: boolean;
}

export const categoryLabels = {
  'Industrial Visit': 'Industrial Visits',
  'Knowledge-Sharing Session': 'Knowledge Sharing',
  'Technical Workshop': 'Technical Workshops',
  Seminar: 'Seminars',
  'Guest Lecture': 'Guest Lectures',
  Conference: 'Conferences',
  Other: 'Other',
};

export interface Activity extends Entry {
  title: string;
  organization: string;
  category: keyof typeof categoryLabels;
  location: string;
  description: string;
  outcomes: string[];
  cover?: Photo;
  gallery?: Photo[];
  url?: string;
}

export interface Competition extends Entry {
  name: string;
  organizer: string;
  status: 'Participant' | 'Shortlisted' | 'Finalist' | 'Runner-up' | 'Winner';
  projectTitle: string;
  projectDescription: string;
  team: string;
  role: string;
  contribution: string;
  technologies: string[];
  outcome: string;
  learning: string;
  photos: Photo[];
  projectUrl?: string;
  certificateUrl?: string;
}
