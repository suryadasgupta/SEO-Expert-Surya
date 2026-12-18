import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { SERVICES_DATA } from '../data/services';
import { buildWhatsAppUrl, PHONE_TEL } from '../lib/constants';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

const BUDGET_OPTIONS = [
  'Prefer to discuss after audit',
  'Under $500 / ₹40,000 per month',
  '$500 – $1,200 / ₹40,000 – ₹1,00,000 per month',
  '$1,200 – $2,500 / £1,000 – £2,000 per month',
  '$2,500+ / £2,000+ per month',
];

export function ContactPage() {
  const { generalSettings, seoSettings } = useSiteData();
  const [searchParams] = useSearchParams();

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [country, setCountry] = useState('');
  const [serviceRequired, setServiceRequired] = useState('Technical SEO');
  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [projectDescription, setProjectDescription] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'error';
    message: string;
    emailNotice?: string;
  } | null>(null);

  useEffect(() => {
    const svc = searchParams.get('service');
    if (svc) {
      setServiceRequired(svc);
    }
  }, [searchParams]);

  const normalizeWebsiteUrl = (raw: string): string => {
    const trimmed = raw.trim();
    if (!trimmed) return '';
    if (/^https?:\/\//i.test(trimmed)) return trimmed;
    if (/^[a-z0-9.-]+\.[a-z]{2,}(?:\/.*)?$/i.test(trimmed)) {
      return `https://${trimmed}`;
    }
    return trimmed;
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s().-]{6,30}$/.test(phone.trim())) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    const normalizedSite = normalizeWebsiteUrl(websiteUrl);
    if (normalizedSite) {
      try {
        const parsed = new URL(normalizedSite);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          next.websiteUrl = 'Please enter a valid website URL starting with https:// or http://.';
        }
      } catch {
        next.websiteUrl = 'Please enter a valid website URL (e.g. https://www.example.com).';
      }
    }
    if (country.trim().length < 2) {
      next.country = 'Please specify your target country or market.';
    }
    if (serviceRequired.trim().length < 2) {
      next.serviceRequired = 'Please select the SEO service you are interested in.';
    }
    if (projectDescription.trim().length < 10) {
      next.projectDescription = 'Please share at least 10 characters describing your goals or website.';
    }
    if (!consentAccepted) {
      next.consentAccepted = 'Please confirm consent so we can respond to your enquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitResult(null);

    // Honeypot bot trap
    if (honeypot.trim() !== '') {
      return;
    }

    if (!validate()) {
      return;
    }

    setSubmitting(true);
    const submissionId = `sub_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
    const normalizedSite = normalizeWebsiteUrl(websiteUrl).slice(0, 300);

    try {
      const payload: Record<string, unknown> = {
        id: submissionId,
        fullName: fullName.trim().slice(0, 120),
        email: email.trim().slice(0, 160),
        phone: phone.trim().slice(0, 40),
        country: country.trim().slice(0, 100),
        serviceRequired: serviceRequired.trim().slice(0, 120),
        projectDescription: projectDescription.trim().slice(0, 3000),
        consentAccepted: true,
        status: 'new',
        createdAt: serverTimestamp(),
      };

      if (businessName.trim()) {
        payload.businessName = businessName.trim().slice(0, 160);
      }
      if (normalizedSite) {
        payload.websiteUrl = normalizedSite;
      }
      if (monthlyBudget.trim()) {
        payload.monthlyBudget = monthlyBudget.trim().slice(0, 80);
      }

      try {
        await setDoc(doc(db, 'contactSubmissions', submissionId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `contactSubmissions/${submissionId}`);
      }

      let emailNotice = `Your SEO consultation enquiry has been saved securely for Surya Kanta Dasgupta (${generalSettings.contactEmail}). For immediate assistance, you can also reach Surya via WhatsApp.`;

      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            submissionId,
            fullName: fullName.trim(),
            businessName: businessName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            websiteUrl: normalizedSite,
            country: country.trim(),
            serviceRequired: serviceRequired.trim(),
            monthlyBudget: monthlyBudget.trim(),
            projectDescription: projectDescription.trim(),
          }),
        });
        if (res.ok) {
          const data = (await res.json()) as {
            emailSent?: boolean;
            recipient?: string;
            message?: string;
          };
          if (data.emailSent) {
            emailNotice = `Your consultation details have been sent securely to ${data.recipient || generalSettings.contactEmail} and saved for review.`;
          } else if (data.message) {
            emailNotice = data.message;
          }
        }
      } catch {
        // Database save already succeeded; keep honest notice
      }

      setSubmitResult({
        type: 'success',
        message: 'Thank you — your SEO consultation enquiry has been received.',
        emailNotice,
      });

      setFullName('');
      setBusinessName('');
      setEmail('');
      setPhone('');
      setWebsiteUrl('');
      setCountry('');
      setMonthlyBudget('');
      setProjectDescription('');
      setConsentAccepted(false);
      setErrors({});
    } catch {
      setSubmitResult({
        type: 'error',
        message:
          'We could not save your submission right now. Please verify your connection or message Surya directly on WhatsApp (+91 9804249049).',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead
        title={seoSettings.contactTitle}
        description={seoSettings.contactDescription}
        path="/contact"
        breadcrumbs={[{ label: 'Contact', path: '/contact' }]}
      />

      {/* Hero */}
      <section className="bg-slate-950 text-white py-14 lg:py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: 'Contact' }]} dark />
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold tracking-wider text-blue-400 uppercase">
              Consultation &amp; Enquiries
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Let&apos;s Discuss Your SEO Growth
            </h1>
            <p className="text-base text-slate-300 leading-relaxed">
              Looking to improve organic search visibility, local SEO performance, or AI search presence? Let&apos;s discuss your business goals.
            </p>
          </div>
        </div>
      </section>

      {/* Form & Direct Contact Columns */}
      <section className="bg-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-slate-200 rounded-xl p-6 sm:p-8 bg-white space-y-5"
            >
              <h2 className="font-display text-xl font-bold text-slate-950">
                Project Enquiry Form
              </h2>

              {submitResult && (
                <div
                  role="status"
                  className={`p-4 rounded-lg border text-sm flex items-start gap-3 ${
                    submitResult.type === 'success'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}
                >
                  {submitResult.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">{submitResult.message}</p>
                    {submitResult.emailNotice && (
                      <p className="text-xs opacity-90">{submitResult.emailNotice}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Spam Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-fax">Leave this field empty</label>
                <input
                  id="company-fax"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullName" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Hannah Patel"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="businessName" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Business / Practice Name
                  </label>
                  <input
                    id="businessName"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Phone / WhatsApp Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+44 / +91 / +1..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="websiteUrl" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Website URL
                  </label>
                  <input
                    id="websiteUrl"
                    type="url"
                    value={websiteUrl}
                    onChange={(e) => setWebsiteUrl(e.target.value)}
                    placeholder="https://www.example.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {errors.websiteUrl && (
                    <p className="text-xs text-red-600 mt-1">{errors.websiteUrl}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="country" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Country / Target Market <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="country"
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. United Kingdom, India, USA"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                  {errors.country && (
                    <p className="text-xs text-red-600 mt-1">{errors.country}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="serviceRequired" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Service Required <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="serviceRequired"
                    value={serviceRequired}
                    onChange={(e) => setServiceRequired(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {SERVICES_DATA.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Full SEO + AEO + GEO Retainer">
                      Full SEO + AEO + GEO Retainer
                    </option>
                    <option value="Other / Not Sure Yet">Other / Not Sure Yet</option>
                  </select>
                  {errors.serviceRequired && (
                    <p className="text-xs text-red-600 mt-1">{errors.serviceRequired}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="monthlyBudget" className="block text-xs font-semibold text-slate-800 mb-1.5">
                    Monthly SEO Budget (Optional)
                  </label>
                  <select
                    id="monthlyBudget"
                    value={monthlyBudget}
                    onChange={(e) => setMonthlyBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="">Select an option (optional)</option>
                    {BUDGET_OPTIONS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="projectDescription" className="block text-xs font-semibold text-slate-800 mb-1.5">
                  Project Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="projectDescription"
                  rows={4}
                  required
                  value={projectDescription}
                  onChange={(e) => setProjectDescription(e.target.value)}
                  placeholder="Share your website goals, target locations, current challenges, or timeline..."
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
                {errors.projectDescription && (
                  <p className="text-xs text-red-600 mt-1">{errors.projectDescription}</p>
                )}
              </div>

              <div>
                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentAccepted}
                    onChange={(e) => setConsentAccepted(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                  />
                  <span>
                    I agree to the{' '}
                    <Link to="/privacy-policy" className="text-blue-700 underline">
                      Privacy Policy
                    </Link>{' '}
                    and consent to Surya Kanta Dasgupta reviewing and responding to this enquiry.
                  </span>
                </label>
                {errors.consentAccepted && (
                  <p className="text-xs text-red-600 mt-1">{errors.consentAccepted}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{submitting ? 'Submitting Enquiry...' : 'Send SEO Enquiry'}</span>
              </button>
            </form>
          </div>

          {/* Right: Direct Contact Cards */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-slate-950">
                Direct Consultation Channels
              </h2>

              <div className="space-y-4 text-sm">
                <a
                  href={`tel:${PHONE_TEL}`}
                  className="flex items-center justify-between p-4 bg-white border border-slate-200 hover:border-blue-300 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-500">Phone Call</p>
                      <p className="font-mono font-semibold text-slate-950 tabular-nums">
                        {generalSettings.phone}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-blue-700">Call Now</span>
                </a>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-emerald-100">Fastest Response</p>
                      <p className="font-semibold">WhatsApp {generalSettings.whatsapp}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={`mailto:${generalSettings.contactEmail}`}
                  className="flex items-center justify-between p-4 bg-white border border-slate-200 hover:border-blue-300 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">Email</p>
                      <p className="font-medium text-slate-950 truncate">
                        {generalSettings.contactEmail}
                      </p>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="bg-slate-950 text-white rounded-xl p-6 space-y-4">
              <h3 className="font-display text-base font-semibold">Verified Profiles</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Review professional background on LinkedIn or view verified business profile details on Google.
              </p>
              <div className="flex flex-col gap-2.5 text-xs font-semibold">
                <a
                  href={generalSettings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg transition-colors"
                >
                  <span>LinkedIn — Surya Kanta Dasgupta</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={generalSettings.gbpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between px-4 py-2.5 bg-slate-900 border border-slate-800 hover:border-slate-600 rounded-lg transition-colors"
                >
                  <span>Google Business Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
