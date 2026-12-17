import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import type { Project } from '../types/seo';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between transition-colors duration-150 hover:border-slate-300">
      <div>
        {/* Zero-pill unboxed metadata with typographic separators */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
          <span className="font-medium text-blue-700">{project.industry}</span>
          <span aria-hidden="true">·</span>
          <span>{project.country}</span>
          <span aria-hidden="true">·</span>
          <span>{project.caseStudyStatus}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-slate-950 tracking-tight mb-1">
          {project.title}
        </h3>

        <p className="font-mono text-xs text-slate-500 truncate mb-3">{project.domain}</p>

        <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
          {project.description}
        </p>

        <p className="text-xs text-slate-500 mb-5">
          <span className="font-medium text-slate-700">SEO Focus:</span>{' '}
          {project.seoFocus.join(' · ')}
        </p>
      </div>

      <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
        <Link
          to={`/case-studies/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-950 hover:text-blue-700 transition-colors whitespace-nowrap"
        >
          <span>View Case Study</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </Link>

        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors whitespace-nowrap"
        >
          <span>View Website</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
