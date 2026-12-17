import { useEffect } from 'react';
import { GBP_URL, LINKEDIN_URL, PERSON_NAME, PHONE_DISPLAY } from '../lib/constants';

interface BreadcrumbItem {
  label?: string;
  name?: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  extraSchemas?: Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  noIndex = false,
  breadcrumbs,
  extraSchemas = [],
}: SeoHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path === '/' ? '/' : path}`;
    const portraitUrl = `${origin}/assets/aistudio/WhatsApp_Image_2026-12-17_at_12.31.16_PM_6c4303aa.jpeg`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', portraitUrl);
    upsertMeta('property', 'og:site_name', 'SEO Expert Surya');
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', portraitUrl);

    let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    // Structured Data Graph
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Person',
        '@id': `${origin}/#person`,
        name: PERSON_NAME,
        alternateName: 'SEO Expert Surya',
        jobTitle: 'SEO Strategist & Organic Growth Specialist',
        url: origin,
        image: portraitUrl,
        telephone: PHONE_DISPLAY,
        worksFor: {
          '@type': 'Organization',
          name: 'Induji Technologies',
        },
        sameAs: [LINKEDIN_URL, GBP_URL],
        knowsAbout: [
          'Technical SEO',
          'On-Page SEO',
          'Off-Page SEO',
          'Local SEO',
          'Google Business Profile Optimization',
          'Healthcare SEO',
          'Dental SEO',
          'Answer Engine Optimization (AEO)',
          'Generative Engine Optimization (GEO)',
          'AI Search Visibility',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: 'SEO Expert Surya',
        url: origin,
        publisher: { '@id': `${origin}/#person` },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${origin}/#service`,
        name: 'SEO Expert Surya — Surya Kanta Dasgupta',
        url: origin,
        telephone: PHONE_DISPLAY,
        areaServed: ['India', 'United Kingdom', 'United States', 'Australia', 'Canada'],
        founder: { '@id': `${origin}/#person` },
        sameAs: [LINKEDIN_URL, GBP_URL],
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name || crumb.label || '',
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    for (const schema of extraSchemas) {
      graph.push(schema);
    }

    const scriptId = 'seo-expert-surya-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, ogType, noIndex, breadcrumbs, extraSchemas]);

  return null;
}
