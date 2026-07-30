export type StudioSection = 'works' | 'experiments' | 'artist' | 'about-contact';

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  role?: string;
  category: string;
  year: string;
  location: string;
  client: string;
  thumbnail: string;
  gallery: string[];
  brief: string;
  concept: string;
  specs: {
    dimensions: string;
    technology: string;
    duration: string;
    softwareStack: string;
  };
  quote?: string;
  awards?: string[];
  gridSpan?: string;
}

export interface Experiment {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  date: string;
  image: string;
  tags: string[];
  aspectRatio?: string;
}

export interface InquiryForm {
  name: string;
  organization: string;
  email: string;
  projectType: string;
  budgetTier: string;
  timeline: string;
  location: string;
  message: string;
}

