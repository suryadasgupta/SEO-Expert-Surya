import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpDown,
  ExternalLink,
  LayoutGrid,
  MessageCircle,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ProjectCard } from '../components/ProjectCard';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { buildWhatsAppUrl, EXPERIENCE_PERIOD } from '../lib/constants';

const INDUSTRY_FILTERS = [
  'All Projects',
  'Healthcare & Medical',
  'Dental',
  'Local Services',
  'Home Services',
  'Professional Services',
  'Other Industries',
] as const;

type SortMode = 'default' | 'az' | 'za';

export function PortfolioPage() {
  const { projects, seoSettings } = useSiteData();
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [ukOnly, setUkOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortMode, setSortMode] = useState<SortMode>('default');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [visibleCount, setVisibleCount] = useState(12);

  const toggleIndustry = (filterLabel: string) => {
    setVisibleCount(12);
    if (filterLabel === 'All Projects') {
      setSelectedIndustries([]);
      return;
    }
    setSelectedIndustries((prev) =>
      prev.includes(filterLabel)
        ? prev.filter((item) => item !== filterLabel)
        : [...prev, filterLabel]
    );
  };

  const clearAllFilters = () => {
    setSelectedIndustries([]);
    setUkOnly(false);
    setSearchQuery('');
    setSortMode('default');
    setVisibleCount(12);
  };

  const filteredProjects = useMemo(() => {
    let list = [...projects];

    if (selectedIndustries.length > 0) {
      list = list.filter((p) => {
        return selectedIndustries.some((f) => {
          if (f === 'Other Industries') {
            return (
              p.industry === 'Other Industry' ||
              p.industry === 'Other Industries' ||
              ![
                'Healthcare & Medical',
                'Dental',
                'Local Services',
                'Home Services',
                'Professional Services',
              ].includes(p.industry)
            );
          }
          return p.industry === f;
        });
      });
    }

    if (ukOnly) {
      list = list.filter((p) => p.country.toLowerCase().includes('united kingdom'));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.domain.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.industry.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q)
      );
    }

    if (sortMode === 'az') {
      list.sort((a, b) => a.domain.localeCompare(b.domain));
    } else if (sortMode === 'za') {
      list.sort((a, b) => b.domain.localeCompare(a.domain));
    } else {
      list.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
    }

    return list;
  }, [projects, selectedIndustries, ukOnly, searchQuery, sortMode]);

  const displayedProjects =
    viewMode === 'table' ? filteredProjects : filteredProjects.slice(0, visibleCount);

  const hasActiveFilters =
    selectedIndustries.length > 0 || ukOnly || searchQuery.trim().length > 0 || sortMode !== 'default';

  return (
    <>
      <SeoHead
        title={seoSettings.portfolioTitle}
        description={seoSettings.portfolioDescription}
        path="/portfolio"
        breadcrumbs={[{ label: 'Portfolio', path: '/portfolio' }]}
      />

      {/* Portfolio Hero */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Portfolio' }]} dark />
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl space-y-4">
              <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
                Verified SEO Portfolio · {EXPERIENCE_PERIOD}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                SEO Portfolio — A Decade of Organic Search Experience
              </h1>
              <p className="text-base text-slate-300 leading-relaxed">
                Explore SEO projects across healthcare, dental, medical, local services, and international business websites.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Discuss Your Website</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl('Hello Surya, I reviewed your SEO portfolio and would like to connect.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Verified Portfolio Stats Only */}
          <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                10 Years
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Professional SEO Experience ({EXPERIENCE_PERIOD}) at Induji Technologies
              </p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {projects.length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Verified Website Projects</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {projects.filter((p) => p.industry === 'Healthcare & Medical' || p.industry === 'Dental').length}
              </p>
              <p className="text-xs text-slate-400 mt-1">Healthcare, Medical &amp; Dental Sites</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold text-white tabular-nums">
                {projects.filter((p) => p.country === 'United Kingdom').length}
              </p>
              <p className="text-xs text-slate-400 mt-1">UK Market Projects</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filters & Controls */}
      <section className="bg-slate-50 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {/* Industry Multi-Filter Buttons + UK Filter */}
          <div className="flex flex-wrap items-center gap-2">
            {INDUSTRY_FILTERS.map((label) => {
              const isSelected =
                label === 'All Projects'
                  ? selectedIndustries.length === 0
                  : selectedIndustries.includes(label);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggleIndustry(label)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-slate-950 text-white'
                      : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                  }`}
                >
                  {label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setUkOnly((prev) => !prev);
                setVisibleCount(12);
              }}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                ukOnly
                  ? 'bg-blue-700 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
              }`}
            >
              UK Projects Only
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-950 transition-colors"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>

          {/* Search, Sort, View Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setVisibleCount(12);
                }}
                placeholder="Search by domain, clinic, or industry..."
                aria-label="Search portfolio projects by domain or industry"
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-3 py-2">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                <label htmlFor="portfolio-sort" className="sr-only">
                  Sort projects
                </label>
                <select
                  id="portfolio-sort"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                  className="text-xs font-medium text-slate-700 bg-transparent focus:outline-none"
                >
                  <option value="default">Portfolio Order</option>
                  <option value="az">Domain (A–Z)</option>
                  <option value="za">Domain (Z–A)</option>
                </select>
              </div>

              <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Cards</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                    viewMode === 'table'
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  <Table2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Table</span>
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Showing {displayedProjects.length} of {filteredProjects.length} matching projects
            {filteredProjects.length !== projects.length ? ` (${projects.length} total)` : ''}
          </p>
        </div>
      </section>

      {/* Main Project Listing */}
      <section className="bg-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProjects.length === 0 ? (
            <div className="border border-slate-200 rounded-xl p-10 text-center space-y-4">
              <p className="font-display text-lg font-semibold text-slate-950">
                No matching projects found
              </p>
              <p className="text-sm text-slate-600">
                Try clearing your filters or adjusting your domain search query.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>

              {visibleCount < filteredProjects.length && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 12)}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors"
                  >
                    Load More Projects ({filteredProjects.length - visibleCount} remaining)
                  </button>
                  <button
                    type="button"
                    onClick={() => setVisibleCount(filteredProjects.length)}
                    className="px-5 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors"
                  >
                    Show All {filteredProjects.length}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    <th className="py-3.5 px-4">#</th>
                    <th className="py-3.5 px-4">Website</th>
                    <th className="py-3.5 px-4">Industry</th>
                    <th className="py-3.5 px-4">Market</th>
                    <th className="py-3.5 px-4">SEO Focus</th>
                    <th className="py-3.5 px-4 text-right">Case Study</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredProjects.map((project, idx) => (
                    <tr key={project.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-xs text-slate-400 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-medium text-slate-950">{project.title}</div>
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs text-blue-700 hover:underline mt-0.5"
                        >
                          <span>{project.domain}</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-700">{project.industry}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">{project.country}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600">
                        {project.seoFocus.join(' · ')}
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <Link
                          to={`/case-studies/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800"
                        >
                          <span>Case Study</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
