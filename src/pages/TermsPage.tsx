import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { BRAND_NAME, DEFAULT_CONTACT_EMAIL, PERSON_NAME } from '../lib/constants';

export function TermsPage() {
  return (
    <>
      <SeoHead
        title={`Terms & Conditions | ${BRAND_NAME}`}
        description="Terms and Conditions governing use of the SEO Expert Surya website, portfolio information, and consultation enquiries."
        path="/terms"
        breadcrumbs={[{ label: 'Terms & Conditions', path: '/terms' }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />
          <div className="space-y-2 pb-6 border-b border-slate-200">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
              Terms &amp; Conditions
            </h1>
            <p className="text-xs text-slate-500">Last updated: December 2026</p>
          </div>

          <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                1. Website Purpose
              </h2>
              <p>
                This website presents the professional portfolio, background, and SEO, AEO, and GEO consulting services of {PERSON_NAME} ({BRAND_NAME}). Content is provided for general informational and business enquiry purposes.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                2. No Guaranteed Search Rankings
              </h2>
              <p>
                Search engine algorithms and generative AI search systems are operated independently by third-party platforms. Accordingly, no specific keyword ranking position, organic traffic volume, or AI citation placement is guaranteed. Any consulting engagement scope is agreed separately in writing.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                3. Portfolio &amp; Third-Party Links
              </h2>
              <p>
                Portfolio entries link to external client and project websites for reference. All external domains, trademarks, and business content remain the property of their respective owners.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                4. Contact
              </h2>
              <p>
                Questions regarding these terms may be sent to {DEFAULT_CONTACT_EMAIL}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
