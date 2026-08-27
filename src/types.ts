export type ProjectCategory = 'All' | 'Residential' | 'Commercial' | 'Interior' | 'Renovation';

export interface Project {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial' | 'Interior' | 'Renovation';
  location: string;
  year: string;
  area: string;
  heroImage: string;
  gallery: string[];
  tagline: string;
  description: string;
  keyFeatures: string[];
  materials: string[];
  spatialConcept: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  role: string;
  project: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export interface StudioStat {
  value: string;
  label: string;
  detail: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  phase: string;
  description: string;
  deliverables: string[];
}
