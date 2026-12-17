import React from 'react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { BRAND_NAME, DEFAULT_CONTACT_EMAIL, PERSON_NAME, PHONE_DISPLAY } from '../lib/constants';

export function PrivacyPolicyPage() {
  return (
    <>
      <SeoHead
        title={`Privacy Policy | ${BRAND_NAME}`}
        description="Privacy Policy detailing how contact enquiry information and analytics data are handled on SEO Expert Surya."
        path="/privacy-policy"
        breadcrumbs={[{ label: 'Privacy Policy', path: '/privacy-policy' }]}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />
          <div className="space-y-2 pb-6 border-b border-slate-200">
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-slate-950">
              Privacy Policy
            </h1>
            <p className="text-xs text-slate-500">Last updated: December 2026</p>
          </div>

          <div className="space-y-6 text-sm text-slate-600 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                1. Information Collected
              </h2>
              <p>
                When you submit an enquiry through the contact form on {BRAND_NAME} ({PERSON_NAME}), we collect the details you voluntarily provide: full name, business name, email address, phone number, website URL, country, requested SEO service, optional budget indication, and project description.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                2. How Information Is Used
              </h2>
              <p>
                Submitted details are used solely to review your website requirements, prepare SEO consultation feedback, and respond to your business enquiry. We do not sell, rent, or distribute your contact data to third-party marketing lists.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                3. Data Storage &amp; Security
              </h2>
              <p>
                Contact enquiries are stored securely in protected cloud database storage accessible only to the verified site administrator. External links (such as WhatsApp, LinkedIn, Google Business Profile, and portfolio client websites) are governed by their respective third-party privacy policies.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-lg font-semibold text-slate-950">
                4. Data Removal Requests
              </h2>
              <p>
                You may request deletion or correction of any enquiry information you previously submitted by contacting {DEFAULT_CONTACT_EMAIL} or calling {PHONE_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
}
