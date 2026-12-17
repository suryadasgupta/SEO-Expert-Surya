import type { SiteGeneralSettings, SiteSeoSettings } from '../types/seo';

export const BRAND_NAME = 'SEO Expert Surya';
export const PERSON_NAME = 'Surya Kanta Dasgupta';
export const PHONE_DISPLAY = '+91 9804249049';
export const PHONE_TEL = '+919804249049';
export const WHATSAPP_DIGITS = '919804249049';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/surya-kanta-dasgupta/';
export const GBP_URL = 'https://share.google/xcC4AKawyEradqLs5';
export const EXPERIENCE_PERIOD = '2016–2026';
export const DEFAULT_CONTACT_EMAIL = 'suryadasgupta2021@gmail.com';

export function buildWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    'Hello Surya, I visited your website and would like to discuss SEO services for my business.';
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const DEFAULT_GENERAL_SETTINGS: SiteGeneralSettings = {
  id: 'general',
  heroLabel: 'SEO STRATEGIST | ORGANIC GROWTH SPECIALIST',
  heroHeadline: 'Helping Businesses Grow Through SEO, AEO & AI Search Visibility',
  heroSubheadline:
    "I'm Surya Kanta Dasgupta, an SEO professional with a decade of experience working on organic search growth across competitive industries and international markets.\n\nI help businesses improve search visibility, attract relevant organic traffic, strengthen local search presence, and build sustainable digital growth through strategic SEO and emerging AI search optimization.",
  introHeading: 'SEO Expertise Built Through a Decade of Real-World Projects',
  introBody:
    'From 2016 to 2026 at Induji Technologies, I worked hands-on across dozens of business websites spanning healthcare, private medical clinics, dental practices, home services, and international professional services. Every engagement has focused on practical technical foundations, search intent clarity, local visibility, and sustainable organic growth.',
  contactEmail: DEFAULT_CONTACT_EMAIL,
  phone: PHONE_DISPLAY,
  whatsapp: PHONE_DISPLAY,
  linkedinUrl: LINKEDIN_URL,
  gbpUrl: GBP_URL,
};

export const DEFAULT_SEO_SETTINGS: SiteSeoSettings = {
  id: 'seo',
  homeTitle: 'SEO Expert Surya – Surya Kanta Dasgupta | SEO, AEO & GEO Strategist',
  homeDescription:
    'Surya Kanta Dasgupta (SEO Expert Surya) helps businesses grow organic visibility through Technical SEO, Local SEO, Healthcare & Dental SEO, AEO, and GEO.',
  aboutTitle: 'About Surya Kanta Dasgupta – SEO Journey 2016–2026 | SEO Expert Surya',
  aboutDescription:
    'Learn about Surya Kanta Dasgupta, an SEO specialist with 10 years of experience (2016–2026) at Induji Technologies across UK and international markets.',
  servicesTitle: 'SEO, AEO & GEO Services – Technical, Local, Healthcare & Dental SEO',
  servicesDescription:
    'Explore Technical SEO, On-Page SEO, Local SEO, Google Business Profile, Healthcare SEO, Dental SEO, AEO, GEO, and AI Search Optimization services.',
  portfolioTitle: 'SEO Portfolio – 39+ Website Projects (2016–2026) | SEO Expert Surya',
  portfolioDescription:
    'Browse 39 real-world SEO projects across healthcare, dental, medical clinics, local services, home services, and international business websites.',
  contactTitle: 'Contact SEO Expert Surya – Discuss Your Organic Search Growth',
  contactDescription:
    'Get in touch with Surya Kanta Dasgupta via enquiry form, WhatsApp, or phone (+91 9804249049) to discuss SEO, Local SEO, AEO, and GEO strategy.',
};

export const INDUSTRIES_LIST = [
  {
    name: 'Healthcare',
    description: 'Patient-focused organic search visibility and medical trust architecture.',
  },
  {
    name: 'Dental',
    description: 'Treatment-level SEO and local acquisition for dental clinics and specialists.',
  },
  {
    name: 'Medical Clinics',
    description: 'Diagnostic, screening, and specialist clinic discoverability.',
  },
  {
    name: 'Private Doctors',
    description: 'Primary care and private GP search presence in competitive urban hubs.',
  },
  {
    name: 'Home Services',
    description: 'Local lead visibility for essential residential trade and property services.',
  },
  {
    name: 'Plumbing',
    description: 'Urgent and regional plumbing search capture across city service areas.',
  },
  {
    name: 'Heating',
    description: 'Boiler, heating engineering, and seasonal maintenance organic demand.',
  },
  {
    name: 'Waste Removal',
    description: 'Local borough targeting for licensed rubbish, junk, and waste clearance.',
  },
  {
    name: 'Cleaning Services',
    description: 'Commercial, office, and specialist residential cleaning search growth.',
  },
  {
    name: 'Professional Services',
    description: 'Advisory, legal, and migration websites structured for commercial intent.',
  },
  {
    name: 'Business Websites',
    description: 'Technical foundations and sustainable growth roadmaps for SMEs.',
  },
  {
    name: 'Local Service Businesses',
    description: 'Google Business Profile and local pack alignment for regional operators.',
  },
];

export const SEO_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Website & Business Analysis',
    detail: 'Align search strategy with core commercial services, target geographies, and customer acquisition goals.',
  },
  {
    step: '02',
    title: 'SEO Audit',
    detail: 'Evaluate crawlability, indexation, site architecture, mobile rendering, and existing technical bottlenecks.',
  },
  {
    step: '03',
    title: 'Keyword & Search Intent Research',
    detail: 'Map commercial, local, and informational queries across regional search terminology.',
  },
  {
    step: '04',
    title: 'Competitor Analysis',
    detail: 'Benchmark organic leaders to identify structural content, local, and authority gaps.',
  },
  {
    step: '05',
    title: 'SEO Strategy Development',
    detail: 'Prioritize technical fixes, page templates, and topical clusters by commercial impact.',
  },
  {
    step: '06',
    title: 'Technical SEO Implementation',
    detail: 'Resolve canonicals, redirects, Core Web Vitals, sitemaps, and Schema.org structured data.',
  },
  {
    step: '07',
    title: 'On-Page Optimization',
    detail: 'Refine titles, meta descriptions, heading hierarchies, semantic signals, and internal links.',
  },
  {
    step: '08',
    title: 'Content Optimization',
    detail: 'Strengthen service depth, direct-answer formatting (AEO), and entity clarity (GEO).',
  },
  {
    step: '09',
    title: 'Authority & Off-Page Strategy',
    detail: 'Build consistent citations, verified profiles, and ethical brand authority signals.',
  },
  {
    step: '10',
    title: 'Monitoring & Continuous Improvement',
    detail: 'Track Search Console visibility, query shifts, and technical health over time.',
  },
];
