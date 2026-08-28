export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  whatIDo: string;
  howIWork: string[];
  deliverables: string[];
  idealFor: string;
  metrics: string;
}

export interface CaseStudyMetrics {
  drRange: string;
  organicTraffic: string;
  placementsCount: string;
  targetCountry: string;
  niche: string;
}

export interface CaseStudyWorkflow {
  challenge: string;
  strategy: string;
  prospecting: string;
  qualityAnalysis: string;
  outreach: string;
  negotiation: string;
  placement: string;
  results: string;
}

export interface CaseStudy {
  id: string;
  number: string;
  title: string;
  category: string;
  services: string[];
  shortDescription: string;
  targetMarket: string;
  overview: string;
  metrics: CaseStudyMetrics;
  workflow: CaseStudyWorkflow;
  visualTheme: 'saas' | 'finance' | 'tech' | 'multi';
  vettingCriteria: string[];
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string;
  iconName: string;
}

export interface Benefit {
  title: string;
  description: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  role: string;
  text: string;
  image?: string;
  rating?: number;
  isPlaceholder?: boolean;
}

export interface MarketItem {
  country: string;
  code: string;
  region: string;
  popularNiches: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  website: string;
  service: string;
  targetMarket: string;
  message: string;
}
