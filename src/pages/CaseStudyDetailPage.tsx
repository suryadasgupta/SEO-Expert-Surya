import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProjectCard } from '../components/ProjectCard';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, PERSON_NAME } from '../lib/constants';

export function CaseStudyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { projects, isAdmin } = useSiteData();

  const project = useMemo(
    () => projects.find((p) => p.slug === slug),
    [projects, slug]
  );

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const sameIndustry = projects.filter(
      (p) => p.id !== project.id && p.industry === project.industry
    );
    const others = projects.filter(
      (p) => p.id !== project.id && p.industry !== project.industry
    );
    return [...sameIndustry, ...others].slice(0, 3);
  }, [projects, project]);

  if (!project) {
    return (
      <>
        <SeoHead
          title="Case Study Not Found | SEO Expert Surya"
          description="The requested SEO case study could not be found."
          path={`/case-studies/${slug || ''}`}
          noIndex
        />
        <section className="bg-white py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-5">
            <h1 className="font-display text-3xl font-bold text-slate-950">
              Case Study Not Found
            </h1>
            <p className="text-base text-slate-600">
              We could not find an SEO project matching <span className="font-mono text-sm">{slug}</span>. Explore the full portfolio to view available projects.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <Link
                to="/portfolio"
                className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors"
              >
                Browse Full Portfolio
              </Link>
              <Link
                to="/"
                className="px-5 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <SeoHead
        title={`${project.title} (${project.domain}) – SEO Case Study | SEO Expert Surya`}
        description={project.description}
        path={`/case-studies/${project.slug}`}
        ogType="article"
        breadcrumbs={[
          { label: 'Portfolio', path: '/portfolio' },
          { label: 'Case Studies', path: '/case-studies' },
          { label: project.title, path: `/case-studies/${project.slug}` },
        ]}
        extraSchemas={[
          {
            '@type': 'Article',
            headline: `${project.title} — SEO Case Study`,
            description: project.description,
            author: {
              '@type': 'Person',
              name: PERSON_NAME,
            },
            about: project.domain,
          },
        ]}
      />

      {/* 1. Project Hero */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { label: 'Portfolio', to: '/portfolio' },
              { label: 'Case Studies', to: '/case-studies' },
              { label: project.title },
            ]}
            dark
          />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                <span className="font-semibold text-blue-400">{project.industry}</span>
                <span aria-hidden="true">·</span>
                <span>{project.country}</span>
                <span aria-hidden="true">·</span>
                <span>Status: {project.caseStudyStatus}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                {project.title}
              </h1>

              <p className="font-mono text-sm text-slate-300">{project.domain}</p>

              <p className="text-base text-slate-300 leading-relaxed">{project.description}</p>

              <p className="text-xs text-slate-400">
                <span className="font-medium text-slate-200">SEO Focus:</span>{' '}
                {project.seoFocus.join(' · ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Visit Website</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
              {isAdmin && (
                <Link
                  to={`/admin?edit=${project.id}`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors whitespace-nowrap"
                >
                  Edit in Admin
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Main Case Study Body */}
      <section className="bg-white py-14 lg:py-16 border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Optional Screenshot if uploaded by Admin */}
          {project.screenshotUrl && (
            <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
              <img
                src={project.screenshotUrl}
                alt={`${project.title} website SEO preview`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full max-h-[460px] object-cover object-top"
              />
            </div>
          )}

          {/* 2. About the Website */}
          <div className="space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              01. About the Website
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {project.aboutWebsite ||
                `${project.title} (${project.domain}) operates within the ${project.industry} sector (${project.country}). Additional business background can be edited by the administrator.`}
            </p>
          </div>

          {/* 3. SEO Objectives & 4. SEO Challenges */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-950">
                02. SEO Objectives
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {project.objectives.map((item, idx) => (
                  <li key={idx}>&bull; {item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-950">
                03. SEO Challenges
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {project.challenges.map((item, idx) => (
                  <li key={idx}>&bull; {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 5. SEO Strategy & 6. SEO Implementation */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-slate-200">
            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-950">
                04. SEO Strategy
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {project.strategy.map((item, idx) => (
                  <li key={idx}>&bull; {item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-xl font-bold text-slate-950">
                05. SEO Implementation
              </h2>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {project.implementation.map((item, idx) => (
                  <li key={idx}>&bull; {item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* 7. Performance Results (Strictly Verified Data Only) */}
          <div className="pt-6 border-t border-slate-200 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-2xl font-bold text-slate-950">
                06. Performance Results
              </h2>
              <span className="text-xs font-mono text-slate-500">
                {project.results.length > 0 ? 'Verified Campaign Metrics' : 'Data Not Provided'}
              </span>
            </div>

            {project.results.length === 0 ? (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-2">
                <p className="text-sm font-semibold text-slate-900">
                  Performance Metrics: Data Not Provided
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Verified Search Console impressions, clicks, keyword ranking shifts, organic traffic, and conversion records for {project.domain} have not been published yet. No placeholder or estimated figures are displayed.
                </p>
                <div className="overflow-x-auto pt-3">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 pr-4">Metric Category</th>
                        <th className="py-2 pr-4">Before</th>
                        <th className="py-2 pr-4">After</th>
                        <th className="py-2 pr-4">Change</th>
                        <th className="py-2">Timeframe</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 text-slate-500">
                      {[
                        'Keyword Ranking Positions',
                        'Organic Search Traffic',
                        'Search Console Impressions',
                        'Search Console Clicks',
                        'Organic Conversions / Enquiries',
                      ].map((metricName) => (
                        <tr key={metricName}>
                          <td className="py-2.5 pr-4 font-medium text-slate-700">{metricName}</td>
                          <td className="py-2.5 pr-4 font-mono">Data Not Provided</td>
                          <td className="py-2.5 pr-4 font-mono">Data Not Provided</td>
                          <td className="py-2.5 pr-4 font-mono">—</td>
                          <td className="py-2.5 font-mono">—</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                      <th className="py-3 px-4">Metric / Keyword</th>
                      <th className="py-3 px-4">Before</th>
                      <th className="py-3 px-4">After</th>
                      <th className="py-3 px-4">Change</th>
                      <th className="py-3 px-4">Timeframe</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {project.results.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-4 font-medium text-slate-950">{row.metric}</td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                          {row.beforeValue || 'Data Not Provided'}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs text-slate-900 tabular-nums">
                          {row.afterValue || 'Data Not Provided'}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-blue-700 tabular-nums">
                          {row.change || '—'}
                        </td>
                        <td className="py-3 px-4 text-xs text-slate-600">
                          {row.timeframe || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* 8. Key Learnings */}
          <div className="pt-6 border-t border-slate-200 space-y-3">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              07. Key Learnings
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
              {project.keyLearnings.map((item, idx) => (
                <li key={idx}>&bull; {item}</li>
              ))}
            </ul>
          </div>

          {/* 9. Website Link & Navigation */}
          <div className="pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-950 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors"
            >
              <span>Visit {project.domain}</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 10. Related Projects */}
      <section className="bg-slate-50 py-14 lg:py-16 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-slate-950">
              Related SEO Projects
            </h2>
            <Link
              to="/portfolio"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProjects.map((rel) => (
              <ProjectCard key={rel.id} project={rel} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. Contact CTA */}
      <section className="bg-slate-950 text-white py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            Discuss a Similar SEO Project
          </h2>
          <p className="text-base text-slate-300 max-w-xl mx-auto">
            Looking to strengthen organic visibility in the {project.industry} sector or target {project.country} search demand? Let&apos;s talk through your website.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5 pt-2">
            <Link
              to={`/contact?service=${encodeURIComponent(project.industry + ' SEO')}`}
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              <span>Discuss a Similar SEO Project</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl(
                `Hello Surya, I saw your ${project.title} (${project.domain}) case study and would like to discuss SEO for my business.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>WhatsApp Surya</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
