export type CaseStudyStatus = 'Published' | 'Outline' | 'Data Pending';

export interface ProjectResultRow {
  metric: string;
  beforeValue: string;
  afterValue: string;
  change: string;
  timeframe: string;
}

export interface Project {
  id: string;
  domain: string;
  url: string;
  title: string;
  slug: string;
  industry: string;
  country: string;
  seoFocus: string[];
  description: string;
  caseStudyStatus: CaseStudyStatus;
  aboutWebsite?: string;
  objectives: string[];
  challenges: string[];
  strategy: string[];
  implementation: string[];
  results: ProjectResultRow[];
  keyLearnings: string[];
  screenshotUrl?: string;
  featured: boolean;
  sortOrder: number;
}

export type SubmissionStatus = 'new' | 'reviewed' | 'replied' | 'archived';

export interface ContactSubmission {
  id: string;
  fullName: string;
  businessName?: string;
  email: string;
  phone: string;
  websiteUrl?: string;
  country: string;
  serviceRequired: string;
  monthlyBudget?: string;
  projectDescription: string;
  consentAccepted: boolean;
  status: SubmissionStatus;
  adminNotes?: string;
  createdAt?: string;
}

export interface SiteGeneralSettings {
  id: 'general';
  heroLabel: string;
  heroHeadline: string;
  heroSubheadline: string;
  introHeading: string;
  introBody: string;
  contactEmail: string;
  phone: string;
  whatsapp: string;
  linkedinUrl: string;
  gbpUrl: string;
}

export interface SitePortraitSetting {
  id: 'portrait';
  imageData: string;
  altText: string;
}

export interface SiteSeoSettings {
  id: 'seo';
  homeTitle: string;
  homeDescription: string;
  aboutTitle: string;
  aboutDescription: string;
  servicesTitle: string;
  servicesDescription: string;
  portfolioTitle: string;
  portfolioDescription: string;
  contactTitle: string;
  contactDescription: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDetail {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  introduction: string;
  problemsAddressed: string[];
  process: string[];
  deliverables: string[];
  benefits: string[];
  faqs: ServiceFAQ[];
}
