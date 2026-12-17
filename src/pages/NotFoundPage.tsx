import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <>
      <SeoHead
        title="404 – Page Not Found | SEO Expert Surya"
        description="The requested page could not be found."
        path="/404"
        noIndex
      />
      <section className="bg-slate-950 text-white py-24 lg:py-32">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="font-mono text-sm font-semibold text-blue-400">404 Error</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Page Not Found
          </h1>
          <p className="text-base text-slate-300 leading-relaxed">
            The URL you requested does not exist or may have moved. Explore the homepage, SEO services, or full 39-project portfolio below.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg transition-colors"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
