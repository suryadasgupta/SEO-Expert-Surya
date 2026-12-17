import type { Project } from '../types/seo';

function buildProject(
  sortOrder: number,
  opts: {
    id: string;
    domain: string;
    url: string;
    title: string;
    slug: string;
    industry: string;
    country: string;
    seoFocus: string[];
    description: string;
    aboutWebsite: string;
    featured?: boolean;
  }
): Project {
  const isLocal =
    opts.industry === 'Dental' ||
    opts.industry === 'Healthcare & Medical' ||
    opts.industry === 'Home Services' ||
    opts.industry === 'Local Services';

  return {
    id: opts.id,
    domain: opts.domain,
    url: opts.url,
    title: opts.title,
    slug: opts.slug,
    industry: opts.industry,
    country: opts.country,
    seoFocus: opts.seoFocus,
    description: opts.description,
    caseStudyStatus: 'Data Pending',
    aboutWebsite: opts.aboutWebsite,
    objectives: [
      'Strengthen organic search visibility across core commercial and service keywords.',
      'Align page structure, headings, and metadata with user search intent.',
      ...(isLocal
        ? ['Improve local search presence and location-specific service discoverability.']
        : ['Build authoritative topical coverage across target service areas.']),
      'Address technical crawlability, indexation, and on-page structural hygiene.',
    ],
    challenges: [
      'Historical project-specific ranking baselines and audit logs are editable by the site administrator.',
      'Competitive organic landscape requiring structured service-page targeting and clear topical hierarchy.',
    ],
    strategy: [
      'Technical SEO audit covering crawlability, indexation, canonicalization, and Core Web Vitals readiness.',
      'Search-intent keyword mapping across primary service and location pages.',
      'On-page optimization of titles, meta descriptions, heading hierarchy, and internal linking.',
      ...(isLocal
        ? ['Local SEO structure and service-area entity signals for regional search discovery.']
        : ['Structured content architecture and semantic entity alignment for search and answer engines.']),
    ],
    implementation: [
      'Editable implementation log — add verified project milestones and deliverables in the Admin Dashboard.',
    ],
    results: [],
    keyLearnings: [
      'Editable key learnings — record verified strategic insights and campaign takeaways once finalized.',
    ],
    screenshotUrl: '',
    featured: Boolean(opts.featured),
    sortOrder,
  };
}

export const INITIAL_PROJECTS: Project[] = [
  // Healthcare, Medical & Dental (1–27)
  buildProject(1, {
    id: 'camden-high-street-practice',
    domain: 'camdenhighstreetpractice.co.uk',
    url: 'https://www.camdenhighstreetpractice.co.uk/',
    title: 'Camden High Street Practice',
    slug: 'camden-high-street-practice',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'On-Page SEO', 'Technical SEO'],
    description:
      'SEO project for a London dental practice website focusing on treatment visibility, local search intent, and technical hygiene.',
    aboutWebsite:
      'Camden High Street Practice is a dental clinic website serving patients in Camden and North London. Detailed clinical service context can be customized in the Admin Dashboard.',
    featured: true,
  }),
  buildProject(2, {
    id: 'sw19-confidental',
    domain: 'sw19confidental.co.uk',
    url: 'https://www.sw19confidental.co.uk/',
    title: 'SW19 Confidental Dental Clinic',
    slug: 'sw19-confidental',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'Content SEO', 'Google Business Profile'],
    description:
      'Organic search and local visibility engagement for a Wimbledon (SW19) dental practice covering cosmetic and general dentistry.',
    aboutWebsite:
      'SW19 Confidental serves dental patients in Wimbledon and South West London. Additional practice background can be edited by the administrator.',
    featured: true,
  }),
  buildProject(3, {
    id: 'emergency-dentist-london',
    domain: 'emergencydentistinlondon.co.uk',
    url: 'https://www.emergencydentistinlondon.co.uk/',
    title: 'Emergency Dentist in London',
    slug: 'emergency-dentist-london',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Urgent Local Search', 'Technical SEO', 'On-Page SEO'],
    description:
      'High-intent local SEO and technical optimization for an urgent dental care website targeting London searchers.',
    aboutWebsite:
      'Emergency Dentist in London connects patients seeking urgent dental appointments in London with timely care information.',
    featured: true,
  }),
  buildProject(4, {
    id: 'gynaecology-clinic',
    domain: 'gynaecologyclinic.com',
    url: 'https://www.gynaecologyclinic.com/',
    title: 'Gynaecology Clinic London',
    slug: 'gynaecology-clinic',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Medical Content SEO', 'Technical SEO', 'AEO'],
    description:
      'Healthcare SEO project focused on specialist gynaecology service discoverability, patient information structure, and search trust.',
    aboutWebsite:
      'Gynaecology Clinic is a private medical clinic website providing specialist women’s health consultations and diagnostics.',
    featured: true,
  }),
  buildProject(5, {
    id: 'sexual-health-clinic-london',
    domain: 'sexualhealthclinic.london',
    url: 'https://www.sexualhealthclinic.london/',
    title: 'Sexual Health Clinic London',
    slug: 'sexual-health-clinic-london',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Local SEO', 'On-Page SEO', 'Search Intent'],
    description:
      'Organic search optimization for a private London sexual health clinic addressing confidential testing and consultation queries.',
    aboutWebsite:
      'Sexual Health Clinic London provides private screening, testing, and clinical consultations across London.',
  }),
  buildProject(6, {
    id: 'private-doctor-london',
    domain: 'privatedoctor.london',
    url: 'https://www.privatedoctor.london/',
    title: 'Private Doctor London',
    slug: 'private-doctor-london',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Local SEO', 'Technical SEO', 'Structured Data'],
    description:
      'SEO strategy and on-page structuring for a private GP and medical consultation website in London.',
    aboutWebsite:
      'Private Doctor London offers private general practice consultations and medical services in central London.',
    featured: true,
  }),
  buildProject(7, {
    id: 'clearskin-london',
    domain: 'clearskin.london',
    url: 'https://www.clearskin.london/',
    title: 'ClearSkin London',
    slug: 'clearskin-london',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Treatment SEO', 'On-Page SEO', 'Content Strategy'],
    description:
      'Medical dermatology and aesthetic clinic SEO focused on treatment-specific keyword visibility and patient journey clarity.',
    aboutWebsite:
      'ClearSkin London is a specialist skin and dermatology clinic website serving London patients.',
  }),
  buildProject(8, {
    id: 'smileworks-dental',
    domain: 'smileworksdental.co.uk',
    url: 'https://www.smileworksdental.co.uk/',
    title: 'SmileWorks Dental',
    slug: 'smileworks-dental',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'On-Page SEO', 'Keyword Research'],
    description:
      'Dental SEO engagement targeting general, preventive, and cosmetic treatment search terms across UK regional markets.',
    aboutWebsite:
      'SmileWorks Dental is a UK dental practice website focused on patient-centred dental care.',
  }),
  buildProject(9, {
    id: 'london-gp-clinic',
    domain: 'londongpclinic.co.uk',
    url: 'https://www.londongpclinic.co.uk/',
    title: 'London GP Clinic',
    slug: 'london-gp-clinic',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Local SEO', 'Technical SEO', 'Entity Optimization'],
    description:
      'Organic search optimization for a private London GP practice covering primary care consultations and health screenings.',
    aboutWebsite:
      'London GP Clinic provides private general practitioner services and diagnostic health appointments in London.',
  }),
  buildProject(10, {
    id: 'inspire-dental',
    domain: 'inspiredental.co.uk',
    url: 'https://www.inspiredental.co.uk/',
    title: 'Inspire Dental',
    slug: 'inspire-dental',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'Technical SEO', 'On-Page SEO'],
    description:
      'Search visibility and local service optimization for a UK dental clinic website.',
    aboutWebsite:
      'Inspire Dental is a dental practice website providing restorative and cosmetic dentistry in the United Kingdom.',
  }),
  buildProject(11, {
    id: 'ds-dental',
    domain: 'dsdental.co.uk',
    url: 'https://www.dsdental.co.uk/',
    title: 'DS Dental',
    slug: 'ds-dental',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'On-Page SEO', 'Local SEO', 'SEO Audit'],
    description:
      'Technical and on-page SEO support for a UK dental practice website.',
    aboutWebsite:
      'DS Dental is a United Kingdom dental clinic website offering routine and specialist dental treatments.',
  }),
  buildProject(12, {
    id: 'chatfield-dental',
    domain: 'chatfielddental.co.uk',
    url: 'https://www.chatfielddental.co.uk/',
    title: 'Chatfield Dental',
    slug: 'chatfield-dental',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'Google Business Profile', 'Content SEO'],
    description:
      'Local search presence and treatment-page optimization for a London dental clinic.',
    aboutWebsite:
      'Chatfield Dental is a dental practice serving patients in Battersea, London, and surrounding neighbourhoods.',
  }),
  buildProject(13, {
    id: 'sti-clinic-london',
    domain: 'sticlinic.london',
    url: 'https://www.sticlinic.london/',
    title: 'STI Clinic London',
    slug: 'sti-clinic-london',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Local SEO', 'Search Intent', 'On-Page SEO'],
    description:
      'Search intent alignment and organic visibility work for a private testing and sexual health clinic in London.',
    aboutWebsite:
      'STI Clinic London offers confidential testing and medical screening services in London.',
  }),
  buildProject(14, {
    id: 'gynae-uk',
    domain: 'gynaeuk.com',
    url: 'https://www.gynaeuk.com/',
    title: 'Gynae UK',
    slug: 'gynae-uk',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Content Strategy', 'Technical SEO', 'AEO'],
    description:
      'Specialist women’s healthcare SEO focusing on structured medical service pages and organic discoverability.',
    aboutWebsite:
      'Gynae UK is a UK-focused private gynaecology service website.',
  }),
  buildProject(15, {
    id: 'dental-hygienist-london',
    domain: 'dentalhygienist.london',
    url: 'https://www.dentalhygienist.london/',
    title: 'Dental Hygienist London',
    slug: 'dental-hygienist-london',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'Service Page SEO', 'On-Page SEO'],
    description:
      'Targeted dental hygiene service SEO designed to capture treatment-specific London search queries.',
    aboutWebsite:
      'Dental Hygienist London focuses on professional dental hygiene, periodontal care, and preventive cleanings in London.',
  }),
  buildProject(16, {
    id: 'teeth-whitening-london',
    domain: 'teethwhitening.london',
    url: 'https://www.teethwhitening.london/',
    title: 'Teeth Whitening London',
    slug: 'teeth-whitening-london',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Cosmetic Dentistry SEO', 'Local SEO', 'FAQ Optimization'],
    description:
      'Cosmetic dental service SEO focusing on London teeth whitening search intent and conversion clarity.',
    aboutWebsite:
      'Teeth Whitening London is a focused cosmetic dental service website serving London patients.',
  }),
  buildProject(17, {
    id: 'one-heart-clinic',
    domain: 'oneheartclinic.com',
    url: 'https://www.oneheartclinic.com/',
    title: 'One Heart Clinic',
    slug: 'one-heart-clinic',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Cardiology SEO', 'Technical SEO', 'GEO'],
    description:
      'Specialist private cardiology clinic SEO centered on diagnostic procedure visibility and authoritative medical structure.',
    aboutWebsite:
      'One Heart Clinic is a private cardiology practice providing heart health assessments and specialist consultations.',
  }),
  buildProject(18, {
    id: 'optimal-vision',
    domain: 'optimalvision.co.uk',
    url: 'https://www.optimalvision.co.uk/',
    title: 'Optimal Vision',
    slug: 'optimal-vision',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Ophthalmology SEO', 'Technical SEO', 'Content SEO'],
    description:
      'Healthcare SEO for an ophthalmology and laser eye surgery clinic website in the United Kingdom.',
    aboutWebsite:
      'Optimal Vision is a specialist eye surgery and vision correction clinic serving UK patients.',
  }),
  buildProject(19, {
    id: 'dental-implants-london',
    domain: 'dental-implants-london.co.uk',
    url: 'https://www.dental-implants-london.co.uk/',
    title: 'Dental Implants London',
    slug: 'dental-implants-london',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Implantology SEO', 'Local SEO', 'On-Page SEO'],
    description:
      'High-value restorative dentistry SEO focused on dental implant queries across Greater London.',
    aboutWebsite:
      'Dental Implants London provides information and clinical pathways for implant dentistry in London.',
  }),
  buildProject(20, {
    id: 'kingston-ortho',
    domain: 'kingstonortho.co.uk',
    url: 'https://www.kingstonortho.co.uk/',
    title: 'Kingston Orthodontics',
    slug: 'kingston-ortho',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Orthodontic SEO', 'Local SEO', 'Google Business Profile'],
    description:
      'Local orthodontic practice SEO targeting braces and aligner searches in Kingston upon Thames.',
    aboutWebsite:
      'Kingston Orthodontics is a specialist orthodontic clinic serving patients in Kingston upon Thames, UK.',
  }),
  buildProject(21, {
    id: 'mckennell-dental-practice',
    domain: 'mckennelldentalpractice.com',
    url: 'https://www.mckennelldentalpractice.com/',
    title: 'McKennell Dental Practice',
    slug: 'mckennell-dental-practice',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'On-Page SEO', 'Technical SEO'],
    description:
      'Organic search optimization and local clinic visibility for an established dental practice.',
    aboutWebsite:
      'McKennell Dental Practice is a dental clinic website focused on family, preventive, and restorative care.',
  }),
  buildProject(22, {
    id: 'smile4u',
    domain: 'smile4u.co.uk',
    url: 'https://www.smile4u.co.uk/',
    title: 'Smile4U Dental',
    slug: 'smile4u',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'Multi-Location SEO', 'Content SEO'],
    description:
      'UK dental practice SEO covering preventive, restorative, and cosmetic dental service pages.',
    aboutWebsite:
      'Smile4U is a UK dental practice website providing dental treatments across local communities.',
  }),
  buildProject(23, {
    id: 'museum-dental-suites',
    domain: 'museumdentalsuites.co.uk',
    url: 'https://www.museumdentalsuites.co.uk/',
    title: 'Museum Dental Suites',
    slug: 'museum-dental-suites',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'On-Page SEO', 'Structured Data'],
    description:
      'Central London dental practice SEO supporting treatment discoverability and local search presence.',
    aboutWebsite:
      'Museum Dental Suites is a dental practice located in Bloomsbury, central London.',
  }),
  buildProject(24, {
    id: 'dental-clinic-london',
    domain: 'dentalclinic.london',
    url: 'https://www.dentalclinic.london/',
    title: 'Dental Clinic London',
    slug: 'dental-clinic-london',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Technical SEO', 'Local SEO', 'AEO'],
    description:
      'Comprehensive London dental SEO project targeting competitive general and emergency dental terms.',
    aboutWebsite:
      'Dental Clinic London is a dental healthcare portal serving patients across London.',
  }),
  buildProject(25, {
    id: 'md-co-uk',
    domain: 'md.co.uk',
    url: 'https://md.co.uk/',
    title: 'MD Private Medical',
    slug: 'md-co-uk',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Technical SEO', 'Authority Building', 'Content SEO'],
    description:
      'UK medical and healthcare SEO engagement focusing on clinical trust signals, crawl architecture, and keyword visibility.',
    aboutWebsite:
      'MD.co.uk is a UK private medical and healthcare services website.',
  }),
  buildProject(26, {
    id: 'smile-dentist',
    domain: 'smiledentist.co.uk',
    url: 'https://www.smiledentist.co.uk/',
    title: 'Smile Dentist',
    slug: 'smile-dentist',
    industry: 'Dental',
    country: 'United Kingdom',
    seoFocus: ['Dental SEO', 'Local SEO', 'On-Page SEO', 'Keyword Strategy'],
    description:
      'Dental practice SEO aimed at organic patient acquisition for routine and cosmetic treatments.',
    aboutWebsite:
      'Smile Dentist is a UK dental website serving patients looking for private and general dentistry.',
  }),
  buildProject(27, {
    id: 'gp-london',
    domain: 'gp.london',
    url: 'https://www.gp.london/',
    title: 'GP London',
    slug: 'gp-london',
    industry: 'Healthcare & Medical',
    country: 'United Kingdom',
    seoFocus: ['Healthcare SEO', 'Local SEO', 'Technical SEO', 'Entity Optimization'],
    description:
      'Private GP SEO strategy targeting London appointment, health check, and clinical consultation searches.',
    aboutWebsite:
      'GP London provides private general practitioner appointments and primary care services in London.',
  }),

  // Home Services & Local Services (28–37)
  buildProject(28, {
    id: 'totality-services',
    domain: 'totalityservices.co.uk',
    url: 'https://www.totalityservices.co.uk/',
    title: 'Totality Services',
    slug: 'totality-services',
    industry: 'Home Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'Home Services SEO', 'Commercial Cleaning SEO', 'On-Page SEO'],
    description:
      'London commercial and property cleaning services SEO focused on high-intent B2B and local service searches.',
    aboutWebsite:
      'Totality Services is a London commercial cleaning and facilities service provider.',
    featured: true,
  }),
  buildProject(29, {
    id: '4d-heating-and-plumbing',
    domain: '4dheatingandplumbing.co.uk',
    url: 'https://www.4dheatingandplumbing.co.uk/',
    title: '4D Heating and Plumbing',
    slug: '4d-heating-and-plumbing',
    industry: 'Home Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'Plumbing & Heating SEO', 'Google Business Profile', 'Technical SEO'],
    description:
      'Local trade SEO for a heating and plumbing company targeting boiler, heating, and emergency plumbing queries.',
    aboutWebsite:
      '4D Heating and Plumbing provides heating, boiler, and plumbing services across its UK service regions.',
  }),
  buildProject(30, {
    id: 'emigrate-to-australia',
    domain: 'emigrate-to-australia.co.uk',
    url: 'https://www.emigrate-to-australia.co.uk/',
    title: 'Emigrate to Australia',
    slug: 'emigrate-to-australia',
    industry: 'Professional Services',
    country: 'United Kingdom',
    seoFocus: ['Organic Growth Strategy', 'Content SEO', 'Technical SEO', 'Search Intent'],
    description:
      'International migration and advisory SEO focused on visa pathways, relocation intent, and structured informational content.',
    aboutWebsite:
      'Emigrate to Australia assists UK residents and international applicants exploring Australian migration pathways.',
  }),
  buildProject(31, {
    id: 'emergency-plumber-london',
    domain: 'emergencyplumber.london',
    url: 'https://www.emergencyplumber.london/',
    title: 'Emergency Plumber London',
    slug: 'emergency-plumber-london',
    industry: 'Home Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'Urgent Service SEO', 'On-Page SEO', 'Technical SEO'],
    description:
      'London emergency plumbing SEO built around urgent local search intent and regional borough coverage.',
    aboutWebsite:
      'Emergency Plumber London connects London homes and businesses with urgent plumbing repair services.',
  }),
  buildProject(32, {
    id: 'london-rubbish-clearance',
    domain: 'londonrubbishclearance.uk',
    url: 'https://www.londonrubbishclearance.uk/',
    title: 'London Rubbish Clearance',
    slug: 'london-rubbish-clearance',
    industry: 'Local Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'Waste Removal SEO', 'Service Area Pages', 'On-Page SEO'],
    description:
      'Local service SEO targeting domestic and commercial rubbish clearance searches across Greater London.',
    aboutWebsite:
      'London Rubbish Clearance provides rubbish and waste clearance services across London boroughs.',
  }),
  buildProject(33, {
    id: 'junk-removal-london',
    domain: 'junkremoval.london',
    url: 'https://www.junkremoval.london/',
    title: 'Junk Removal London',
    slug: 'junk-removal-london',
    industry: 'Local Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'On-Page SEO', 'Keyword Research', 'Technical SEO'],
    description:
      'Organic local visibility project for a London junk removal and property clearance website.',
    aboutWebsite:
      'Junk Removal London offers residential and commercial junk collection services in London.',
  }),
  buildProject(34, {
    id: 'waste-removal-london',
    domain: 'wasteremoval.london',
    url: 'https://www.wasteremoval.london/',
    title: 'Waste Removal London',
    slug: 'waste-removal-london',
    industry: 'Local Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'Waste Management SEO', 'Content SEO', 'Internal Linking'],
    description:
      'Search optimization for a London waste removal service targeting commercial and household clearance queries.',
    aboutWebsite:
      'Waste Removal London provides licensed waste collection and disposal services throughout London.',
  }),
  buildProject(35, {
    id: 'london-rubbish-removal',
    domain: 'londonrubbishremoval.uk',
    url: 'https://www.londonrubbishremoval.uk/',
    title: 'London Rubbish Removal',
    slug: 'london-rubbish-removal',
    industry: 'Local Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'On-Page SEO', 'Google Business Profile', 'Technical SEO'],
    description:
      'Local service SEO focused on London waste collection, house clearance, and commercial disposal searches.',
    aboutWebsite:
      'London Rubbish Removal serves residential and business customers needing waste removal in London.',
  }),
  buildProject(36, {
    id: 'london-rubbish-collection',
    domain: 'londonrubbishcollection.uk',
    url: 'https://www.londonrubbishcollection.uk/',
    title: 'London Rubbish Collection',
    slug: 'london-rubbish-collection',
    industry: 'Local Services',
    country: 'United Kingdom',
    seoFocus: ['Local SEO', 'Service Page SEO', 'Keyword Mapping', 'Technical SEO'],
    description:
      'Local search optimization for a London rubbish collection and recycling service website.',
    aboutWebsite:
      'London Rubbish Collection offers scheduled and on-demand rubbish collection across London.',
  }),
  buildProject(37, {
    id: 'carpet-cleaner-london',
    domain: 'carpetcleaner.london',
    url: 'https://www.carpetcleaner.london/',
    title: 'Carpet Cleaner London',
    slug: 'carpet-cleaner-london',
    industry: 'Home Services',
    country: 'United Kingdom',
    seoFocus: ['Home Services SEO', 'Local SEO', 'On-Page SEO', 'Conversion UX'],
    description:
      'Home services SEO project for a London carpet and upholstery cleaning specialist.',
    aboutWebsite:
      'Carpet Cleaner London provides residential and end-of-tenancy carpet cleaning services in London.',
  }),

  // Professional Services & Other Industries (38–39)
  buildProject(38, {
    id: 'taylor-hampton',
    domain: 'taylorhampton.co.uk',
    url: 'https://www.taylorhampton.co.uk/',
    title: 'Taylor Hampton',
    slug: 'taylor-hampton',
    industry: 'Professional Services',
    country: 'United Kingdom',
    seoFocus: ['Professional Services SEO', 'Technical SEO', 'Content Strategy', 'Authority Building'],
    description:
      'SEO project for a UK professional services and legal advisory website emphasizing structured practice-area visibility.',
    aboutWebsite:
      'Taylor Hampton is a London-based professional legal practice website. Detailed practice notes are editable in the Admin Dashboard.',
    featured: true,
  }),
  buildProject(39, {
    id: 'technical-trading-signals',
    domain: 'technicaltradingsignals.com',
    url: 'https://www.technicaltradingsignals.com',
    title: 'Technical Trading Signals',
    slug: 'technical-trading-signals',
    industry: 'Other Industry',
    country: 'International Project',
    seoFocus: ['Technical SEO', 'Keyword Research', 'Content SEO', 'Organic Growth'],
    description:
      'International website SEO project focusing on search intent, technical structure, and organic discoverability.',
    aboutWebsite:
      'Technical Trading Signals is an international online platform. Industry taxonomy and target market details remain fully editable in the Admin Dashboard.',
  }),
];
