import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Mail, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import {
  BRAND_NAME,
  buildWhatsAppUrl,
  EXPERIENCE_PERIOD,
  PERSON_NAME,
  PHONE_TEL,
} from '../lib/constants';

export function Footer() {
  const { generalSettings } = useSiteData();

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <div>
              <Link to="/" className="font-display text-lg font-bold text-white tracking-tight">
                {BRAND_NAME}
              </Link>
              <p className="text-sm text-slate-400 mt-1">
                {PERSON_NAME} · {EXPERIENCE_PERIOD}
              </p>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              SEO Specialist &amp; Organic Growth Strategist helping businesses across India, the UK, USA, Australia, and Canada strengthen organic and AI search visibility.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium">
              <a
                href={generalSettings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <a
                href={generalSettings.gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-slate-300 hover:text-white transition-colors"
              >
                <span>Google Business Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white mb-4">Navigation</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Surya
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  SEO Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="hover:text-white transition-colors">
                  Portfolio (39+ Websites)
                </Link>
              </li>
              <li>
                <Link to="/case-studies" className="hover:text-white transition-colors">
                  SEO Case Studies
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Core Services */}
          <div>
            <h2 className="font-display text-sm font-semibold text-white mb-4">SEO Specialties</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services#technical-seo" className="hover:text-white transition-colors">
                  Technical SEO &amp; Audits
                </Link>
              </li>
              <li>
                <Link to="/services#local-seo" className="hover:text-white transition-colors">
                  Local SEO &amp; GBP Optimization
                </Link>
              </li>
              <li>
                <Link to="/services#healthcare-seo" className="hover:text-white transition-colors">
                  Healthcare &amp; Medical SEO
                </Link>
              </li>
              <li>
                <Link to="/services#dental-seo" className="hover:text-white transition-colors">
                  Dental Clinic SEO
                </Link>
              </li>
              <li>
                <Link to="/services#aeo" className="hover:text-white transition-colors">
                  Answer Engine Optimization (AEO)
                </Link>
              </li>
              <li>
                <Link to="/services#geo" className="hover:text-white transition-colors">
                  Generative Engine Optimization (GEO)
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="space-y-4">
            <h2 className="font-display text-sm font-semibold text-white mb-4">Direct Contact</h2>
            <div className="space-y-3 text-sm">
              <a
                href={`tel:${PHONE_TEL}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{generalSettings.phone}</span>
              </a>
              <a
                href={`mailto:${generalSettings.contactEmail}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>{generalSettings.contactEmail}</span>
              </a>
            </div>
            <div className="pt-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            &copy; {new Date().getFullYear()} {PERSON_NAME} ({BRAND_NAME}). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true">·</span>
            <Link to="/admin" className="hover:text-white transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
