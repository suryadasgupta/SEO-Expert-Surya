import React from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  Briefcase,
  Building2,
  ClipboardCheck,
  FileText,
  Globe2,
  HeartPulse,
  Layers,
  Link2,
  MapPin,
  MessageCircle,
  Search,
  Settings2,
  Smile,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PortraitCard } from '../components/PortraitCard';
import { ProjectCard } from '../components/ProjectCard';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { SERVICES_DATA } from '../data/services';
import {
  buildWhatsAppUrl,
  EXPERIENCE_PERIOD,
  INDUSTRIES_LIST,
  SEO_PROCESS_STEPS,
} from '../lib/constants';

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'technical-seo': Settings2,
  'on-page-seo': FileText,
  'off-page-seo': Link2,
  'local-seo': MapPin,
  'gbp-optimization': Building2,
  'healthcare-seo': HeartPulse,
  'dental-seo': Smile,
  'keyword-research': Search,
  'seo-audit': ClipboardCheck,
  'content-seo': Layers,
  aeo: MessageCircle,
  geo: Globe2,
  'ai-search-optimization': Bot,
  'organic-growth-strategy': TrendingUp,
};

const INTRO_HIGHLIGHTS = [
  'Multi-industry SEO experience',
  'UK-focused SEO projects',
  'Healthcare and dental SEO',
  'Local SEO & Google Business Profile optimization',
  'Technical SEO architecture',
  'Organic keyword visibility',
  'Website optimization',
  'Search intent analysis',
  'On-page and off-page SEO',
  'Organic search strategy',
];

export function HomePage() {
  const { projects, generalSettings, seoSettings } = useSiteData();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      <SeoHead
        title={seoSettings.homeTitle}
        description={seoSettings.homeDescription}
        path="/"
      />

      {/* Section 1: Hero */}
      <section className="bg-slate-950 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium tracking-wider text-blue-400 uppercase">
                {generalSettings.heroLabel}
              </p>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[3.15rem] font-bold tracking-tight leading-[1.12] text-white">
                {generalSettings.heroHeadline}
              </h1>

              <div className="space-y-4 text-base text-slate-300 leading-relaxed max-w-2xl">
                {generalSettings.heroSubheadline.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>Explore My SEO Portfolio</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-100 border border-slate-700 hover:border-slate-500 hover:bg-slate-900 rounded-lg transition-colors whitespace-nowrap"
                >
                  Let&apos;s Discuss Your SEO
                </Link>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Portrait + Architectural SEO Analytics Motif */}
            <div className="lg:col-span-5 space-y-4">
              <div className="max-w-sm mx-auto lg:max-w-none">
                <PortraitCard variant="hero" />
              </div>

              {/* Subtle SEO Architecture Framework Panel (Zero fake stats) */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 grid grid-cols-3 gap-3 text-left">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <BarChart3 className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                    <span>Technical</span>
                  </div>
                  <p className="text-xs font-medium text-slate-200">Crawl &amp; Schema</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                    <span>Local</span>
                  </div>
                  <p className="text-xs font-medium text-slate-200">UK &amp; Global Intent</p>
                </div>
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-blue-400" aria-hidden="true" />
                    <span>AI Search</span>
                  </div>
                  <p className="text-xs font-medium text-slate-200">AEO &amp; GEO Ready</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Verified Facts Bar below Hero split */}
          <div className="mt-12 pt-8 border-t border-slate-800/80 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">
                {EXPERIENCE_PERIOD}
              </p>
              <p className="text-xs text-slate-400 mt-1">10 Years Hands-On SEO Experience</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-semibold text-white tabular-nums">
                {projects.length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Verified Portfolio Websites</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">
                Induji Technologies
              </p>
              <p className="text-xs text-slate-400 mt-1">Multi-Industry Agency Background</p>
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-white">
                India · UK · Global
              </p>
              <p className="text-xs text-slate-400 mt-1">Target Growth Markets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Professional Introduction */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Professional Background
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                {generalSettings.introHeading}
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                {generalSettings.introBody}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                >
                  <span>Read Full SEO Journey (2016–2026)</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-xl p-6 sm:p-8">
              <h3 className="font-display text-base font-semibold text-slate-950 mb-5">
                Core Areas of Practical Execution (2016–2026)
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
                {INTRO_HIGHLIGHTS.map((item, idx) => (
                  <div
                    key={item}
                    className="flex items-baseline gap-3 py-2 border-b border-slate-200/70 last:border-b-0"
                  >
                    <span className="font-mono text-xs text-slate-400 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Core SEO Services (All 14 cards) */}
      <section className="bg-slate-50 py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-2">
                Core Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Strategic SEO, AEO &amp; GEO Services
              </h2>
              <p className="text-base text-slate-600 mt-3">
                Structured organic search capabilities tailored for healthcare clinics, dental practices, local trades, and international businesses.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-950 hover:text-blue-700 transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore Detailed Service Scope</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES_DATA.map((service) => {
              const IconComp = SERVICE_ICONS[service.id] || Activity;
              return (
                <div
                  key={service.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 text-blue-700 flex items-center justify-center">
                        <IconComp className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {service.code}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-950 mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed mb-5">
                      {service.shortDescription}
                    </p>
                  </div>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: Portfolio Preview */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-2">
                Selected Portfolio Projects
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                Real Websites Across Healthcare, Dental &amp; Local Services
              </h2>
              <p className="text-base text-slate-600 mt-3">
                Preview selected websites from the complete {projects.length}-project database. Performance metrics are never fabricated and remain editable as verified data is added.
              </p>
            </div>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <span>View All {projects.length} Projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Experience & Expertise Timeline */}
      <section className="bg-slate-950 text-white py-16 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase mb-2">
              Career Timeline
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              2016–2026: A Decade at Induji Technologies
            </h2>
            <p className="text-base text-slate-300 mt-3">
              Consistent hands-on execution across UK and international websites, evolving alongside search engine guidelines and modern AI discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                period: '2016–2018',
                role: 'Foundations & Technical Execution',
                org: 'Induji Technologies',
                summary:
                  'Built core expertise in on-page optimization, keyword research, crawl diagnostics, and local directory foundations.',
              },
              {
                period: '2019–2021',
                role: 'UK Local, Home & Trade SEO',
                org: 'Induji Technologies',
                summary:
                  'Expanded into competitive London home services, plumbing, heating, and waste clearance markets with local search strategies.',
              },
              {
                period: '2022–2024',
                role: 'Healthcare & Dental SEO Focus',
                org: 'Induji Technologies',
                summary:
                  'Handled multi-clinic UK healthcare and dental SEO across private GPs, gynaecology, orthodontics, and implant practices.',
              },
              {
                period: '2025–2026',
                role: 'SEO, AEO & GEO Strategy',
                org: 'Induji Technologies · SEO Expert Surya',
                summary:
                  'Integrating structured data, entity clarity, Answer Engine Optimization, and Generative Engine Optimization for AI search.',
              },
            ].map((item) => (
              <div
                key={item.period}
                className="bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-blue-400 mb-2">
                    {item.period}
                  </p>
                  <h3 className="font-display text-lg font-semibold text-white mb-1">
                    {item.role}
                  </h3>
                  <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.org}</span>
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Industries Served */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-2">
              Sector Experience
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              Industries Served
            </h2>
            <p className="text-base text-slate-600 mt-3">
              Practical search strategy shaped by real project delivery across clinical, local trade, and professional service domains.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {INDUSTRIES_LIST.map((industry) => (
              <div
                key={industry.name}
                className="border border-slate-200 rounded-xl p-5 bg-slate-50/50"
              >
                <h3 className="font-display text-base font-semibold text-slate-950 mb-1.5">
                  {industry.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {industry.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: SEO Process */}
      <section className="bg-slate-50 py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase mb-2">
              Methodology
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
              A 10-Step Structured SEO Process
            </h2>
            <p className="text-base text-slate-600 mt-3">
              Every campaign follows a transparent, research-first sequence from technical diagnostics to continuous organic refinement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {SEO_PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-4"
              >
                <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums shrink-0 pt-0.5">
                  {item.step}.
                </span>
                <div>
                  <h3 className="font-display text-base font-semibold text-slate-950 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: AEO & GEO */}
      <section className="bg-white py-16 lg:py-20 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Next-Generation Search Discovery
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                SEO Is Evolving. Your Search Visibility Should Too.
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Search no longer lives solely inside traditional keyword lists. Prospective patients and business buyers increasingly query answer engines and generative AI assistants alongside Google Search.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                While no ethical strategist can promise guaranteed rankings or guaranteed AI citations, disciplined entity architecture, clean HTML accessibility, and structured answers put your business in the strongest position to be understood and surfaced.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Traditional Google Search Optimization',
                  text: 'Crawlable site architecture, search intent targeting, and authoritative service pages.',
                },
                {
                  title: 'Answer Engine Optimization (AEO)',
                  text: 'Concise, direct answers paired with FAQ and semantic heading structures.',
                },
                {
                  title: 'Generative Engine Optimization (GEO)',
                  text: 'Consistent entity positioning and context-rich facts across your digital footprint.',
                },
                {
                  title: 'Entity & Semantic SEO',
                  text: 'Clear topical relationships and sameAs profile linking across verified platforms.',
                },
                {
                  title: 'Search Intent Alignment',
                  text: 'Matching informational, local, and commercial queries to the right page formats.',
                },
                {
                  title: 'Technical Accessibility & Schema',
                  text: 'Fast rendering, clean HTML semantics, and machine-readable JSON-LD structured data.',
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="border border-slate-200 rounded-xl p-5 bg-slate-50"
                >
                  <h3 className="font-display text-sm font-semibold text-slate-950 mb-1.5">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Final Contact CTA */}
      <section className="bg-slate-950 text-white py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Let&apos;s Build Your Organic Search Visibility
          </h2>
          <p className="text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Whether you run a healthcare practice, dental clinic, local service business, or international company, let&apos;s discuss a practical SEO, AEO, and GEO roadmap.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Discuss Your SEO Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Me</span>
            </a>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap"
            >
              View My Portfolio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
