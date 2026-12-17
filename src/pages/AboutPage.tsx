import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PortraitCard } from '../components/PortraitCard';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import {
  buildWhatsAppUrl,
  EXPERIENCE_PERIOD,
  INDUSTRIES_LIST,
  PERSON_NAME,
} from '../lib/constants';

const SKILLS = [
  'Technical SEO & Crawl Diagnostics',
  'On-Page & Semantic Optimization',
  'Off-Page & White-Hat Authority Building',
  'Local SEO & Service-Area Architecture',
  'Google Business Profile Optimization',
  'Healthcare & YMYL SEO',
  'Dental Treatment & Practice SEO',
  'Keyword Research & Search Intent Mapping',
  'Answer Engine Optimization (AEO)',
  'Generative Engine Optimization (GEO)',
  'Schema.org JSON-LD Structured Data',
  'Organic Growth Strategy & Audits',
];

export function AboutPage() {
  const { generalSettings, seoSettings } = useSiteData();

  return (
    <>
      <SeoHead
        title={seoSettings.aboutTitle}
        description={seoSettings.aboutDescription}
        path="/about"
        ogType="profile"
        breadcrumbs={[{ label: 'About', path: '/about' }]}
      />

      {/* Hero Header */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'About' }]} dark />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
                About {PERSON_NAME}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                A Decade of Practical SEO Execution ({EXPERIENCE_PERIOD})
              </h1>
              <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                I am Surya Kanta Dasgupta (SEO Expert Surya), an organic growth strategist focused on technical foundations, search intent alignment, local visibility, and evolving AI search discovery.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={generalSettings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
                >
                  <span>Connect on LinkedIn</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors"
                >
                  <span>View 39+ Website Portfolio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="max-w-sm mx-auto lg:max-w-none">
                <PortraitCard variant="hero" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Editorial Bio & Philosophy */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-10">
            <article className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                My SEO Journey: {EXPERIENCE_PERIOD}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                My career in search engine optimization began in 2016 and spans a full decade of continuous work through 2026. Over those ten years, search algorithms, mobile usability expectations, local map packs, and generative AI interfaces have reshaped how businesses earn attention online.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Throughout that period at Induji Technologies, I worked directly on live commercial websites across competitive niches—learning first-hand what differentiates fragile short-term tactics from durable organic visibility.
              </p>
            </article>

            <article className="space-y-4 pt-6 border-t border-slate-200">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Experience at Induji Technologies
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                At Induji Technologies (2016–2026), I managed SEO implementation across dozens of client websites—particularly United Kingdom healthcare practices, dental clinics, private doctors, home trades, waste removal operators, and professional service firms.
              </p>
              <p className="text-base text-slate-600 leading-relaxed">
                Daily responsibilities spanned technical audits, keyword and intent research, on-page architecture, Google Business Profile optimization, local landing page strategy, and cross-functional collaboration with web developers and content teams.
              </p>
            </article>

            <article className="space-y-4 pt-6 border-t border-slate-200">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                My SEO Philosophy &amp; Approach to Organic Growth
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Sustainable SEO is built on clarity—clarity for search crawlers, clarity for AI answer systems, and above all, clarity for prospective customers evaluating your business.
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li>
                  <strong className="text-slate-950">No fabricated shortcuts:</strong> Every recommendation is grounded in site architecture, search intent, and verifiable business context.
                </li>
                <li>
                  <strong className="text-slate-950">Commercial alignment:</strong> Traffic only matters when it reaches relevant service and consultation pages.
                </li>
                <li>
                  <strong className="text-slate-950">Honest measurement:</strong> Real Search Console, analytics, and enquiry baselines guide iterations—never inflated vanity figures.
                </li>
              </ul>
            </article>

            <article className="space-y-4 pt-6 border-t border-slate-200">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                Traditional SEO, AEO &amp; GEO
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Modern organic visibility unites classic technical and local SEO with Answer Engine Optimization (AEO) and Generative Engine Optimization (GEO). By structuring concise answers, reinforcing consistent entity signals across your website and verified profiles, and maintaining clean technical accessibility, your brand stays discoverable as search continues to evolve.
              </p>
            </article>
          </div>

          {/* Right Sidebar: Skills, Industries, Profiles */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-slate-950 mb-4">
                Professional Skills
              </h3>
              <ul className="space-y-2.5">
                {SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="text-sm text-slate-700 pb-2 border-b border-slate-200/70 last:border-b-0 last:pb-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-slate-950 mb-4">
                Industries Worked With
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {INDUSTRIES_LIST.map((i) => i.name).join(' · ')}
              </p>
            </div>

            <div className="bg-slate-950 text-white rounded-xl p-6 space-y-4">
              <h3 className="font-display text-lg font-semibold">Verified Profiles</h3>
              <p className="text-sm text-slate-300">
                Connect directly via LinkedIn, Google Business Profile, or WhatsApp to discuss an organic growth engagement.
              </p>
              <div className="flex flex-col gap-2.5 text-sm">
                <a
                  href={generalSettings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg transition-colors"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>
                <a
                  href={generalSettings.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg transition-colors"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-4 h-4 text-slate-400" aria-hidden="true" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
                >
                  <span>Schedule an SEO Discussion</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
