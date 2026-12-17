import React, { useMemo, useState } from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProjectCard } from '../components/ProjectCard';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';

export function CaseStudiesPage() {
  const { projects } = useSiteData();
  const [industryFilter, setIndustryFilter] = useState('All');

  const industries = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.industry)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(
    () =>
      industryFilter === 'All'
        ? projects
        : projects.filter((p) => p.industry === industryFilter),
    [projects, industryFilter]
  );

  return (
    <>
      <SeoHead
        title="SEO Case Studies – Healthcare, Dental & Local SEO | SEO Expert Surya"
        description="Structured SEO case studies covering technical SEO, local visibility, keyword strategy, and on-page execution across 39 real websites."
        path="/case-studies"
        breadcrumbs={[{ label: 'Case Studies', path: '/case-studies' }]}
      />

      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Case Studies' }]} dark />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              Project Case Studies
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Individual SEO Case Studies
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Select any website project below to review its SEO objectives, strategic scope, implementation framework, and verified reporting status.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap gap-2">
          {industries.map((ind) => (
            <button
              key={ind}
              type="button"
              onClick={() => setIndustryFilter(ind)}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                industryFilter === ind
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
