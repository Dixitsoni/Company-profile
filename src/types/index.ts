export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  category: string;
  features: string[];
  deliverables: string[];
  estimatedTimeline: string;
  idealFor: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  linkedin?: string;
  email?: string;
  specialty: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  subtext: string;
}

export interface OfficeLocation {
  id: string;
  city: string;
  country: string;
  label: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  isHQ: boolean;
  coordinates: { lat: number; lng: number };
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
  rating: number;
  projectScope: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  challenge: string;
  solution: string;
  result: string;
  metrics: { label: string; value: string }[];
}

export interface CoreValue {
  title: string;
  description: string;
  iconName: string;
}

export interface CompanyProfile {
  id: string;
  name: string;
  legalName: string;
  industry: string;
  tagline: string;
  heroHeadline: string;
  heroSubheadline: string;
  foundedYear: string;
  registrationNumber: string;
  taxId: string;
  domain: string;
  primaryEmail: string;
  supportEmail: string;
  inquiryEmail: string;
  phone: string;
  tollFreePhone: string;
  themeColor: 'blue' | 'indigo' | 'emerald' | 'slate' | 'amber' | 'cyan';
  overview: string;
  mission: string;
  vision: string;
  values: CoreValue[];
  stats: StatItem[];
  milestones: Milestone[];
  services: ServiceItem[];
  team: TeamMember[];
  offices: OfficeLocation[];
  testimonials: Testimonial[];
  caseStudies: CaseStudy[];
  certifications: string[];
}

export interface ContactSubmission {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  serviceInterest: string;
  projectBudget: string;
  timeline: string;
  message: string;
  submittedAt: string;
  status: 'Received' | 'In Review' | 'Responded';
}
