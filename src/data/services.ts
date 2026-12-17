import type { ServiceDetail } from '../types/seo';

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: 'technical-seo',
    code: '01',
    title: 'Technical SEO',
    shortTitle: 'Technical SEO',
    shortDescription:
      'Crawl architecture, indexation control, Core Web Vitals, schema markup, and site hygiene so search engines and AI crawlers understand your site cleanly.',
    introduction:
      'Technical SEO forms the foundation of sustainable organic growth. Without clean crawling, indexation, and structured rendering, even the strongest content struggles to perform in competitive markets.',
    problemsAddressed: [
      'Pages not getting indexed or losing visibility due to crawl waste and duplicate URLs',
      'Slow page load speeds, layout shifts, and poor mobile usability',
      'Broken redirect chains, canonical conflicts, and messy URL structures',
      'Missing or invalid Schema.org structured data limiting rich result eligibility',
    ],
    process: [
      'Full crawl diagnostics, log/indexation review, and XML sitemap verification',
      'Canonicalization, redirect mapping, and HTTP status cleanup',
      'Core Web Vitals and mobile-first rendering optimization',
      'JSON-LD structured data implementation and validation',
    ],
    deliverables: [
      'Prioritized Technical SEO Audit & Remediation Roadmap',
      'Indexation, Canonical & Redirect Architecture Blueprint',
      'Core Web Vitals & Page Speed Optimization Checklist',
      'Custom Schema.org JSON-LD Specifications',
    ],
    benefits: [
      'More efficient crawl budget allocation across revenue-driving pages',
      'Cleaner indexation and stronger resilience during search algorithm updates',
      'Improved user experience and machine readability for Google and AI crawlers',
    ],
    faqs: [
      {
        question: 'How long does a Technical SEO overhaul take to implement?',
        answer:
          'Initial technical diagnostics are typically completed within the first two weeks, followed by phased implementation alongside your development team.',
      },
      {
        question: 'Does Technical SEO help with AI search visibility as well?',
        answer:
          'Yes. Clean HTML semantics, fast response times, accessible rendering, and accurate structured data make it easier for both traditional crawlers and AI retrieval systems to parse your pages.',
      },
    ],
  },
  {
    id: 'on-page-seo',
    code: '02',
    title: 'On-Page SEO',
    shortTitle: 'On-Page SEO',
    shortDescription:
      'Strategic page titles, meta descriptions, heading hierarchy, semantic alignment, and internal linking tuned to real search intent.',
    introduction:
      'On-Page SEO ensures every service, location, and informational page communicates unmistakable topical relevance to both human visitors and search engines.',
    problemsAddressed: [
      'Service pages targeting broad or mismatched keywords with weak click-through rates',
      'Disorganized H1–H3 hierarchies and thin, non-descriptive headings',
      'Keyword cannibalization across competing pages on the same domain',
      'Weak internal linking failing to guide authority to key commercial pages',
    ],
    process: [
      'Page-by-page search intent mapping and cannibalization audit',
      'Title tag, meta description, and heading structure optimization',
      'Semantic content enrichment and contextual internal link sculpting',
      'Image alt-text and UX scannability improvements',
    ],
    deliverables: [
      'Page-Level On-Page Optimization Matrix',
      'Rewritten Title Tags, Meta Descriptions & Heading Blueprints',
      'Internal Linking & Anchor Text Architecture Plan',
    ],
    benefits: [
      'Clearer topical signals for core commercial and service queries',
      'Higher search snippet relevance and improved user engagement on landing pages',
      'Elimination of internal competition between overlapping pages',
    ],
    faqs: [
      {
        question: 'Do you rewrite entire pages or optimize existing copy?',
        answer:
          'Depending on what the page needs, we either refine existing copy, headings, and internal links or provide a structured content brief for deeper expansion.',
      },
    ],
  },
  {
    id: 'off-page-seo',
    code: '03',
    title: 'Off-Page SEO',
    shortTitle: 'Off-Page SEO',
    shortDescription:
      'Ethical authority building, digital PR signals, industry citations, and brand mention strategies designed for long-term domain trust.',
    introduction:
      'Off-Page SEO builds external authority and brand credibility across the web—helping competitive businesses earn trust signals that cannot be achieved through on-site work alone.',
    problemsAddressed: [
      'Low domain authority compared to long-established regional or national competitors',
      'Inconsistent business citations and weak brand entity footprint',
      'Previous exposure to low-quality or spammy backlink profiles',
    ],
    process: [
      'Backlink profile & toxic link risk assessment',
      'Competitor authority gap analysis across target markets',
      'Ethical outreach, digital PR assets, and authoritative directory citations',
      'Brand entity alignment across verified third-party platforms',
    ],
    deliverables: [
      'Backlink & Authority Gap Audit',
      'Citation Cleanup & Verified Directory Plan',
      'White-Hat Authority Acquisition Roadmap',
    ],
    benefits: [
      'Stronger organic competitiveness on high-value commercial keywords',
      'Safer, guideline-compliant authority growth without risky link schemes',
      'Reinforced brand entity recognition across search and generative engines',
    ],
    faqs: [
      {
        question: 'Do you use automated link building or PBNs?',
        answer:
          'No. Every off-page recommendation relies strictly on white-hat citations, legitimate industry publications, digital PR, and quality editorial placements.',
      },
    ],
  },
  {
    id: 'local-seo',
    code: '04',
    title: 'Local SEO',
    shortTitle: 'Local SEO',
    shortDescription:
      'Location-targeted organic visibility for single and multi-location service businesses across India, the UK, USA, Australia, and Canada.',
    introduction:
      'Local SEO connects your business with customers actively searching in your service areas—whether across London boroughs, regional UK towns, or major Indian and international cities.',
    problemsAddressed: [
      'Poor visibility in local pack results and city-specific service searches',
      'Inconsistent NAP (Name, Address, Phone) details across online directories',
      'Missing or poorly structured local service-area landing pages',
    ],
    process: [
      'Local search landscape & competitor map-pack analysis',
      'City/borough landing page architecture and LocalBusiness schema',
      'NAP consistency audit and regional citation building',
      'Review velocity & customer trust workflow guidance',
    ],
    deliverables: [
      'Local SEO & Service-Area Page Blueprint',
      'NAP Consistency & Local Citation Report',
      'LocalBusiness JSON-LD Implementation Guide',
    ],
    benefits: [
      'Higher visibility for location-modified commercial searches',
      'Stronger local call, direction, and website enquiry intent',
      'Clearer geographic relevance across every area you serve',
    ],
    faqs: [
      {
        question: 'Can Local SEO work for service-area businesses without a walk-in storefront?',
        answer:
          'Yes. Service-area businesses such as plumbers, heating engineers, and home services can build strong regional visibility through properly structured area pages and verified profiles.',
      },
    ],
  },
  {
    id: 'gbp-optimization',
    code: '05',
    title: 'Google Business Profile Optimization',
    shortTitle: 'Google Business Profile',
    shortDescription:
      'Complete profile structuring, category selection, service listings, and local trust optimization for Google Maps and local search.',
    introduction:
      'Your Google Business Profile is often the first interaction a local prospect has with your brand. Proper optimization turns profile views into calls, website visits, and clinic bookings.',
    problemsAddressed: [
      'Incomplete profiles with suboptimal primary or secondary business categories',
      'Missing service catalogues, clinic hours, or conversion-focused descriptions',
      'Profile suspension risks or duplicate listing conflicts',
    ],
    process: [
      'Category, attribute, and service-area audit against local competitors',
      'Profile copy, Q&A, service menu, and UTM tracking setup',
      'Posting cadence and compliant review response framework',
    ],
    deliverables: [
      'GBP Optimization Checklist & Category Matrix',
      'Optimized Business Description & Service Catalog Copy',
      'Review Management & Local Post Framework',
    ],
    benefits: [
      'More accurate matching to high-intent local Map queries',
      'Better engagement metrics on your Google Business Profile',
      'Consistent local entity signals connecting GBP to your website',
    ],
    faqs: [
      {
        question: 'Do you help recover or clean up duplicate Google Business Profiles?',
        answer:
          'Yes, profile audits include identifying duplicate listings, inconsistent NAP signals, and alignment issues with your main website.',
      },
    ],
  },
  {
    id: 'healthcare-seo',
    code: '06',
    title: 'Healthcare SEO',
    shortTitle: 'Healthcare SEO',
    shortDescription:
      'Specialized medical, private GP, and clinic SEO designed around patient trust, clinical clarity, and YMYL content standards.',
    introduction:
      'Healthcare websites operate under heightened search scrutiny. Drawing on extensive work with London private GPs, gynaecology clinics, cardiology centres, and specialist medical practices, I structure medical SEO for accuracy and patient trust.',
    problemsAddressed: [
      'Medical service pages struggling to rank in competitive YMYL search environments',
      'Lack of clear clinician authorship, medical review signals, and structured clinic data',
      'Patients failing to find specific diagnostic tests or consultant specialties',
    ],
    process: [
      'Clinical service taxonomy and patient search journey mapping',
      'E-E-A-T trust signal enhancement (clinician profiles, credentials, clinic policies)',
      'MedicalClinic / Physician schema and compliant patient FAQ structuring',
      'Local London/UK/international clinic discoverability optimization',
    ],
    deliverables: [
      'Healthcare E-E-A-T & Clinical Content Audit',
      'Specialty & Condition Page Architecture',
      'Medical Schema & Patient FAQ Blueprint',
    ],
    benefits: [
      'Higher organic visibility for high-intent private healthcare consultations',
      'Clearer patient pathways from symptom or treatment search to booking',
      'Stronger editorial credibility aligned with search quality expectations',
    ],
    faqs: [
      {
        question: 'What industries within healthcare have you worked on?',
        answer:
          'Experience spans private GP clinics, gynaecology, sexual health screening, dermatology, cardiology, ophthalmology, and dental practices.',
      },
    ],
  },
  {
    id: 'dental-seo',
    code: '07',
    title: 'Dental SEO',
    shortTitle: 'Dental SEO',
    shortDescription:
      'Patient acquisition SEO for general, emergency, orthodontic, hygiene, whitening, and implant dental practices.',
    introduction:
      'Dental search is intensely local and treatment-driven. Having worked across numerous UK dental practices—from Wimbledon and Camden to emergency and implant specialists—I build dental SEO strategies that align each treatment with local patient intent.',
    problemsAddressed: [
      'High-value treatments like dental implants, Invisalign, or orthodontics buried on generic pages',
      'Weak local rankings for "near me" and borough-specific dental searches',
      'Seasonal or urgent dental demand not converting into enquiries',
    ],
    process: [
      'Treatment-level keyword research (implants, orthodontics, emergency, hygiene, whitening)',
      'Dedicated treatment & location landing page optimization',
      'Dentist / MedicalBusiness structured data and local map alignment',
      'Patient FAQ sections targeting common procedure and pricing questions',
    ],
    deliverables: [
      'Dental Treatment Keyword & Page Map',
      'Practice Local SEO & GBP Optimization Plan',
      'Treatment Page Content & FAQ Briefs',
    ],
    benefits: [
      'Increased visibility for high-value cosmetic and restorative dental procedures',
      'Stronger local presence in surrounding neighbourhoods and commuter hubs',
      'Reduced dependency on paid ads for evergreen patient enquiries',
    ],
    faqs: [
      {
        question: 'Should each dental treatment have its own dedicated SEO page?',
        answer:
          'Yes. Dedicated pages for treatments such as dental implants, emergency care, hygiene, and orthodontics allow clear intent targeting and better patient conversion.',
      },
    ],
  },
  {
    id: 'seo-audit',
    code: '08',
    title: 'SEO Audit',
    shortTitle: 'SEO Audit',
    shortDescription:
      'Comprehensive diagnostic review uncovering technical bottlenecks, indexation gaps, content weaknesses, and immediate growth opportunities.',
    introduction:
      'An SEO Audit replaces guesswork with a clear diagnostic picture of why a website is underperforming and exactly which fixes will create the highest strategic leverage.',
    problemsAddressed: [
      'Unexplained organic traffic plateaus or drops after site redesigns or migrations',
      'Confusion over which technical, content, or authority issues matter most',
      'Wasted engineering effort on low-impact SEO tasks',
    ],
    process: [
      'Deep technical crawl, Search Console diagnostics, and index coverage check',
      'On-page, content depth, and internal linking assessment',
      'Competitor benchmarking and keyword visibility gap review',
      'Impact-vs-effort prioritization roadmap',
    ],
    deliverables: [
      'Executive Summary & Diagnostic Findings Report',
      'Prioritized Action Matrix (Technical, On-Page, Content, Local)',
      'Walkthrough Consultation & Implementation Q&A',
    ],
    benefits: [
      'Clear visibility into root causes holding back search performance',
      'Actionable roadmap your internal team or developer can execute immediately',
      'Protection against migration or technical regressions',
    ],
    faqs: [
      {
        question: 'Do I receive raw checklists or tailored recommendations?',
        answer:
          'Every audit is manually reviewed and tailored to your exact domain, business model, and target market—never an automated PDF export.',
      },
    ],
  },
  {
    id: 'keyword-research',
    code: '09',
    title: 'Keyword Research & SEO Strategy',
    shortTitle: 'Keyword Research',
    shortDescription:
      'Search-intent clustering, commercial opportunity mapping, and multi-market keyword strategy built around real buyer behaviour.',
    introduction:
      'Effective SEO starts with understanding how your ideal customers actually search—across informational research, local comparisons, and high-intent commercial queries.',
    problemsAddressed: [
      'Targeting high-volume keywords that bring irrelevant traffic instead of leads',
      'Missing regional phrasing differences across India, UK, US, and Australia',
      'Unstructured blog calendars with no commercial path to conversion',
    ],
    process: [
      'Seed discovery, competitor keyword extraction, and SERP intent classification',
      'Regional localization (UK vs US vs Indian search terminology)',
      'Topic cluster & page-mapping blueprint',
    ],
    deliverables: [
      'Categorized Keyword & Search Intent Workbook',
      'Commercial vs Informational Page Mapping Plan',
      '90-Day Content & Optimization Priority Schedule',
    ],
    benefits: [
      'Focuses effort on keywords with genuine business conversion potential',
      'Aligns site navigation and content hubs with how real buyers evaluate services',
      'Prevents overlap and wasted content spend',
    ],
    faqs: [
      {
        question: 'Do you account for UK vs US vs Indian spelling and search terms?',
        answer:
          'Yes. Multi-market campaigns carefully account for regional vocabulary, spelling conventions, and local search intent.',
      },
    ],
  },
  {
    id: 'content-seo',
    code: '10',
    title: 'Content SEO',
    shortTitle: 'Content SEO',
    shortDescription:
      'Topical authority planning, structured service-page briefs, semantic depth, and editorial optimization for organic growth.',
    introduction:
      'Content SEO bridges the gap between search data and persuasive communication—ensuring your pages answer customer questions thoroughly while reinforcing topical expertise.',
    problemsAddressed: [
      'Thin service pages that fail to outrank detailed competitor resources',
      'Blog articles that generate impressions but zero commercial enquiries',
      'Lack of semantic subtopics and clear answer structures',
    ],
    process: [
      'Content gap and SERP depth analysis',
      'Structured SEO content briefs with headings, entities, and internal links',
      'Optimization of existing underperforming pages and FAQ hubs',
    ],
    deliverables: [
      'Topical Authority & Content Hub Blueprint',
      'Detailed Page-by-Page SEO Content Briefs',
      'Content Refresh & Consolidation Plan',
    ],
    benefits: [
      'Stronger relevance across broad and long-tail search queries',
      'Better user clarity, longer engagement, and natural conversion pathways',
      'Content structured for both Google Search and answer engines',
    ],
    faqs: [
      {
        question: 'How does Content SEO support conversion?',
        answer:
          'By answering real buyer objections, clarifying service scope, and placing clear contextual calls to action at the moment of decision.',
      },
    ],
  },
  {
    id: 'aeo',
    code: '11',
    title: 'AEO — Answer Engine Optimization',
    shortTitle: 'AEO Optimization',
    shortDescription:
      'Structuring direct answers, FAQ architecture, and clear entity relationships for featured snippets, voice search, and answer engines.',
    introduction:
      'Answer Engine Optimization (AEO) adapts how information is organized on your site so search engines and answer platforms can extract accurate, concise responses directly from your brand.',
    problemsAddressed: [
      'Long, buried explanations that answer engines skip over',
      'Missing question-and-answer framing for high-intent customer queries',
      'Unstructured FAQ pages without clean semantic hierarchy or schema',
    ],
    process: [
      'Question-intent mining across customer support, sales, and SERP data',
      'Direct-answer content structuring (concise lead answers + supporting depth)',
      'FAQPage, HowTo, and entity-aligned markup implementation',
    ],
    deliverables: [
      'Question & Answer Intent Matrix',
      'AEO Content Formatting Guidelines',
      'Structured Answer & FAQ Schema Blueprint',
    ],
    benefits: [
      'Clearer extraction by answer engines, featured snippets, and voice assistants',
      'Faster comprehension for time-pressed human visitors',
      'Stronger visibility at top-of-funnel and pre-purchase decision stages',
    ],
    faqs: [
      {
        question: 'How does AEO differ from traditional SEO?',
        answer:
          'Traditional SEO focuses on ranking pages for keywords, while AEO structures clear, verifiable answers to specific user questions so answer systems can surface your expertise directly.',
      },
    ],
  },
  {
    id: 'geo',
    code: '12',
    title: 'GEO — Generative Engine Optimization',
    shortTitle: 'GEO Optimization',
    shortDescription:
      'Entity consistency, semantic depth, authoritative positioning, and machine-readable structure for generative AI search discovery.',
    introduction:
      'Generative Engine Optimization (GEO) prepares your brand, services, and expertise to be accurately understood, contextualized, and referenced across AI-assisted search experiences.',
    problemsAddressed: [
      'Inconsistent brand and service descriptions across your website and external profiles',
      'Vague marketing copy that lacks concrete facts, entities, and topical clarity',
      'Technical barriers preventing AI retrieval bots from accessing key pages',
    ],
    process: [
      'Brand entity & knowledge graph consistency audit',
      'Fact-rich, contextually structured service and case study authoring',
      'SameAs entity linking and comprehensive JSON-LD graphs',
      'Crawler accessibility verification across robots directives and rendering',
    ],
    deliverables: [
      'Brand Entity & Semantic Consistency Audit',
      'GEO Content & Evidence Structuring Playbook',
      'Cross-Platform Entity & Schema Alignment Plan',
    ],
    benefits: [
      'Clearer, unambiguous representation of who you are and what you deliver',
      'Greater alignment with how LLM-powered search evaluates expertise and trust',
      'Durable organic resilience as search interfaces evolve',
    ],
    faqs: [
      {
        question: 'Can any consultant guarantee citations in AI answers?',
        answer:
          'No honest specialist can guarantee specific AI citations, as generative systems are probabilistic. GEO maximizes clarity, entity consistency, and factual authority so your brand is well-positioned for discovery.',
      },
    ],
  },
  {
    id: 'ai-search-optimization',
    code: '13',
    title: 'AI Search Visibility Optimization',
    shortTitle: 'AI Search Visibility',
    shortDescription:
      'Integrated strategy uniting technical crawlability, semantic SEO, AEO, and GEO for modern search and AI discovery ecosystems.',
    introduction:
      'Search behaviour is expanding beyond ten blue links into AI overviews, conversational search, and hybrid discovery tools. AI Search Visibility Optimization ensures your digital footprint performs across both classic search and emerging AI interfaces.',
    problemsAddressed: [
      'Organic strategies built exclusively around outdated keyword-stuffing tactics',
      'Declining informational click-throughs without an entity and conversion strategy',
      'Disconnected technical, content, and authority initiatives',
    ],
    process: [
      'Cross-channel search & AI visibility readiness assessment',
      'Entity-first site architecture and semantic internal linking',
      'High-conviction commercial page and proof-led case study structuring',
      'Ongoing monitoring of organic search and emerging discovery trends',
    ],
    deliverables: [
      'AI Search Readiness & Entity Visibility Audit',
      'Integrated SEO + AEO + GEO Strategy Roadmap',
      'Structured Data & Technical Accessibility Verification',
    ],
    benefits: [
      'Future-ready organic presence across traditional and AI-assisted search',
      'Cohesive narrative connecting your website, LinkedIn, and Google Business Profile',
      'Sustainable traffic and qualified enquiries rather than short-lived hacks',
    ],
    faqs: [
      {
        question: 'Do I need to abandon traditional SEO for AI Search Optimization?',
        answer:
          'Not at all. Strong technical SEO, clean content structure, and credible authority remain the bedrock of AI search visibility—AEO and GEO build directly on top of them.',
      },
    ],
  },
  {
    id: 'organic-growth-strategy',
    code: '14',
    title: 'Organic Traffic Growth Strategy',
    shortTitle: 'Organic Growth Strategy',
    shortDescription:
      'End-to-end organic growth roadmaps aligning technical execution, content, local presence, and conversion clarity with business goals.',
    introduction:
      'Organic Traffic Growth Strategy brings together every pillar of SEO—technical health, keyword economics, local relevance, authority, and conversion UX—into a disciplined growth plan tailored to your business.',
    problemsAddressed: [
      'Fragmented SEO efforts lacking clear commercial priorities or timelines',
      'Traffic growth that fails to translate into qualified leads or consultations',
      'Expanding into new cities, services, or international markets without a search roadmap',
    ],
    process: [
      'Business model, margin, and target market discovery',
      'Full-funnel organic opportunity & competitor benchmarking',
      'Phased quarterly execution roadmap and KPI tracking setup',
      'Continuous iteration based on real Search Console and analytics insights',
    ],
    deliverables: [
      'Custom Multi-Quarter Organic Growth Roadmap',
      'Market & Competitor Opportunity Brief',
      'Measurement & Conversion Attribution Framework',
    ],
    benefits: [
      'Predictable, sustainable compounding of qualified organic visibility',
      'Direct alignment between SEO work and business revenue priorities',
      'Clear accountability and transparent progress reporting',
    ],
    faqs: [
      {
        question: 'Which markets do you support for Organic Growth Strategy?',
        answer:
          'I work with businesses targeting India, the United Kingdom, the USA, Australia, Canada, and other international markets.',
      },
    ],
  },
];
