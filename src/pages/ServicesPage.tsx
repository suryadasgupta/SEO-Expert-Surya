import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { SERVICES_DATA } from '../data/services';
import { buildWhatsAppUrl } from '../lib/constants';

export function ServicesPage() {
  const { seoSettings } = useSiteData();
  const { hash } = useLocation();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openFaqKey, setOpenFaqKey] = useState<string | null>(null);

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    }
  }, [hash]);

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES_DATA
      : SERVICES_DATA.filter((s) => s.id === activeCategory);

  const faqEntities = SERVICES_DATA.flatMap((s) =>
    s.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    }))
  );

  return (
    <>
      <SeoHead
        title={seoSettings.servicesTitle}
        description={seoSettings.servicesDescription}
        path="/services"
        breadcrumbs={[{ label: 'SEO Services', path: '/services' }]}
        extraSchemas={[
          {
            '@type': 'FAQPage',
            mainEntity: faqEntities,
          },
        ]}
      />

      {/* Hero */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'SEO Services' }]} dark />
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              SEO, AEO &amp; GEO Capabilities
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Structured SEO Services for Sustainable Organic Growth
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Practical search optimization tailored for Indian, UK, US, Australian, and international businesses—covering technical architecture, local visibility, healthcare and dental clinics, answer engines, and generative AI discovery.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
              >
                <span>Request an SEO Consultation</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello Surya, I would like to discuss which SEO services fit my business.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Surya</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Filter / Jump Navigation */}
      <section className="bg-slate-50 border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-slate-950 text-white'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
              }`}
            >
              All Services ({SERVICES_DATA.length})
            </button>
            {SERVICES_DATA.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => setActiveCategory(service.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                  activeCategory === service.id
                    ? 'bg-blue-700 text-white'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                }`}
              >
                {service.shortTitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Service Specifications */}
      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 border border-slate-200 rounded-xl p-6 sm:p-8 lg:p-10 bg-white"
            >
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-8 border-b border-slate-200">
                <div className="max-w-3xl space-y-3">
                  <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                    Service {service.code}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 tracking-tight">
                    {service.title}
                  </h2>
                  <p className="text-base text-slate-600 leading-relaxed">
                    {service.introduction}
                  </p>
                </div>
                <div className="shrink-0 flex flex-wrap gap-3">
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    <span>Enquire About {service.shortTitle}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-b border-slate-200">
                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950 mb-3">
                    Business Problems Addressed
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {service.problemsAddressed.map((item) => (
                      <li key={item} className="leading-relaxed">
                        &bull; {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950 mb-3">
                    Optimization Process
                  </h3>
                  <ol className="space-y-2 text-sm text-slate-600">
                    {service.process.map((step, index) => (
                      <li key={step} className="leading-relaxed">
                        <span className="font-mono text-xs text-blue-700 mr-2 tabular-nums">
                          {index + 1}.
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950 mb-3">
                    Key Deliverables
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {service.deliverables.map((item) => (
                      <li key={item} className="leading-relaxed">
                        &bull; {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-semibold text-slate-950 mb-3">
                    Expected Strategic Benefits
                  </h3>
                  <ul className="space-y-2 text-sm text-slate-600">
                    {service.benefits.map((item) => (
                      <li key={item} className="leading-relaxed">
                        &bull; {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Service FAQs */}
              {service.faqs.length > 0 && (
                <div className="pt-6">
                  <h3 className="font-display text-sm font-semibold text-slate-950 mb-3">
                    Frequently Asked Questions
                  </h3>
                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg">
                    {service.faqs.map((faq, idx) => {
                      const key = `${service.id}-${idx}`;
                      const isOpen = openFaqKey === key;
                      return (
                        <div key={key} className="bg-slate-50/50">
                          <button
                            type="button"
                            onClick={() => setOpenFaqKey(isOpen ? null : key)}
                            aria-expanded={isOpen}
                            className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-4 text-sm font-medium text-slate-900 hover:bg-slate-100/70 transition-colors"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown
                              className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                                isOpen ? 'rotate-180' : ''
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                          {isOpen && (
                            <div className="px-4 pb-4 text-sm text-slate-600 leading-relaxed">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
