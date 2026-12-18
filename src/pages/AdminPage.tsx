import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FolderKanban,
  Globe,
  Inbox,
  LayoutDashboard,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  UserCircle,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { useSiteData } from '../context/SiteDataContext';
import { ADMIN_EMAIL, db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  CaseStudyStatus,
  ContactSubmission,
  Project,
  ProjectResultRow,
  SubmissionStatus,
} from '../types/seo';

type AdminTab = 'overview' | 'portfolio' | 'content' | 'seo' | 'submissions';

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 120);
}

async function compressImageFile(file: File, maxDim = 900, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Invalid image file.'));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function AdminPage() {
  const {
    user,
    authReady,
    authError,
    isAdmin,
    projects,
    cloudProjectIds,
    generalSettings,
    portraitSetting,
    seoSettings,
    signInAdmin,
    signInAdminRedirect,
    signOutAdmin,
    saveProject,
    deleteProject,
    syncBaselineProjects,
    saveGeneralSettings,
    savePortraitSetting,
    saveSeoSettings,
  } = useSiteData();

  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [signingIn, setSigningIn] = useState(false);

  // Portfolio editor state
  const [projectSearch, setProjectSearch] = useState('');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Submissions state
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(false);
  const [emailConfigStatus, setEmailConfigStatus] = useState<{
    configured: boolean;
    provider?: string;
    recipient: string;
  } | null>(null);
  const [testingEmail, setTestingEmail] = useState(false);

  // Content & SEO forms
  const [generalForm, setGeneralForm] = useState(generalSettings);
  const [seoForm, setSeoForm] = useState(seoSettings);
  const [portraitAlt, setPortraitAlt] = useState(portraitSetting.altText);
  const [portraitUrlInput, setPortraitUrlInput] = useState(portraitSetting.imageData);

  useEffect(() => {
    setGeneralForm(generalSettings);
  }, [generalSettings]);

  useEffect(() => {
    setSeoForm(seoSettings);
  }, [seoSettings]);

  useEffect(() => {
    setPortraitAlt(portraitSetting.altText);
    setPortraitUrlInput(portraitSetting.imageData);
  }, [portraitSetting]);

  useEffect(() => {
    const editId = searchParams.get('edit');
    if (editId && isAdmin) {
      const found = projects.find((p) => p.id === editId);
      if (found) {
        setActiveTab('portfolio');
        setEditingProject(found);
        setIsCreatingNew(false);
      }
    }
  }, [searchParams, isAdmin, projects]);

  const loadSubmissions = async () => {
    if (!isAdmin) return;
    setSubmissionsLoading(true);
    try {
      const q = query(
        collection(db, 'contactSubmissions'),
        orderBy('createdAt', 'desc'),
        limit(100)
      );
      const snap = await getDocs(q);
      const list: ContactSubmission[] = [];
      snap.forEach((docSnap) => {
        const d = docSnap.data();
        const created =
          d.createdAt && typeof d.createdAt.toDate === 'function'
            ? d.createdAt.toDate().toISOString()
            : '';
        list.push({
          ...(d as ContactSubmission),
          id: docSnap.id,
          createdAt: created,
        });
      });
      setSubmissions(list);
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.LIST, 'contactSubmissions');
      } catch (wrapped) {
        setErrorMessage(
          wrapped instanceof Error ? wrapped.message : 'Unable to load contact submissions.'
        );
      }
    } finally {
      setSubmissionsLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      void loadSubmissions();
      fetch('/api/contact/status')
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (data) setEmailConfigStatus(data);
        })
        .catch(() => {});
    }
  }, [isAdmin]);

  const notify = (msg: string) => {
    setErrorMessage(null);
    setStatusMessage(msg);
  };

  const notifyError = (msg: string) => {
    setStatusMessage(null);
    setErrorMessage(msg);
  };

  const filteredProjects = useMemo(() => {
    const q = projectSearch.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.domain.toLowerCase().includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.industry.toLowerCase().includes(q)
    );
  }, [projects, projectSearch]);

  const handleOpenNewProject = () => {
    const nextOrder = projects.length + 1;
    setIsCreatingNew(true);
    setEditingProject({
      id: `project-${Date.now()}`,
      domain: '',
      url: 'https://www.',
      title: '',
      slug: '',
      industry: 'Professional Services',
      country: 'International Project',
      seoFocus: ['Technical SEO', 'On-Page SEO'],
      description: '',
      caseStudyStatus: 'Published',
      aboutWebsite: '',
      objectives: ['Improve organic search visibility across target commercial keywords.'],
      challenges: ['Editable project challenges — customize in Admin Dashboard.'],
      strategy: ['Technical SEO audit, keyword intent mapping, and on-page optimization.'],
      implementation: ['Editable implementation work log.'],
      results: [],
      keyLearnings: ['Editable key learnings.'],
      screenshotUrl: '',
      featured: false,
      sortOrder: nextOrder,
    });
  };

  const handleSaveProjectForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setBusy(true);
    try {
      const cleanSlug =
        editingProject.slug.trim() || slugify(editingProject.title || editingProject.domain);
      const cleanId = isCreatingNew
        ? cleanSlug.replace(/[^a-zA-Z0-9_\-]/g, '-') || editingProject.id
        : editingProject.id;

      await saveProject(
        {
          ...editingProject,
          id: cleanId,
          slug: cleanSlug,
        },
        isCreatingNew
      );
      notify(`Saved project "${editingProject.title || editingProject.domain}" to Firestore.`);
      setEditingProject(null);
      setIsCreatingNew(false);
    } catch (err) {
      notifyError(err instanceof Error ? err.message : 'Failed to save project.');
    } finally {
      setBusy(false);
    }
  };

  const handlePortraitUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const compressed = await compressImageFile(file, 900, 0.84);
      setPortraitUrlInput(compressed);
      await savePortraitSetting(compressed, portraitAlt);
      notify('Professional portrait uploaded and saved to site settings.');
    } catch (err) {
      notifyError(err instanceof Error ? err.message : 'Could not process image.');
    } finally {
      setBusy(false);
    }
  };

  const handleProjectScreenshotUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingProject) return;
    try {
      const compressed = await compressImageFile(file, 1100, 0.78);
      setEditingProject({ ...editingProject, screenshotUrl: compressed });
    } catch (err) {
      notifyError(err instanceof Error ? err.message : 'Could not process screenshot.');
    }
  };

  const handleUpdateSubmissionStatus = async (id: string, status: SubmissionStatus, adminNotes?: string) => {
    try {
      const submission = submissions.find((s) => s.id === id);
      if (!submission) return;
      await updateDoc(doc(db, 'contactSubmissions', id), {
        status,
        adminNotes: (adminNotes ?? submission.adminNotes ?? '').slice(0, 1500),
      });
      await loadSubmissions();
      notify('Contact submission updated.');
    } catch (err) {
      notifyError(err instanceof Error ? err.message : 'Failed to update submission.');
    }
  };

  const handleDeleteSubmission = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contactSubmissions', id));
      await loadSubmissions();
      notify('Contact submission deleted.');
    } catch (err) {
      notifyError(err instanceof Error ? err.message : 'Failed to delete submission.');
    }
  };

  const handleExportCsv = () => {
    const headers = [
      'ID',
      'Date',
      'Full Name',
      'Business Name',
      'Email',
      'Phone',
      'Website',
      'Country',
      'Service',
      'Budget',
      'Status',
      'Description',
    ];
    const escape = (val: string | undefined) =>
      `"${String(val || '').replace(/"/g, '""')}"`;
    const rows = submissions.map((s) =>
      [
        escape(s.id),
        escape(s.createdAt),
        escape(s.fullName),
        escape(s.businessName),
        escape(s.email),
        escape(s.phone),
        escape(s.websiteUrl),
        escape(s.country),
        escape(s.serviceRequired),
        escape(s.monthlyBudget),
        escape(s.status),
        escape(s.projectDescription),
      ].join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `seo-expert-surya-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authReady) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-600">Checking authentication session...</p>
      </div>
    );
  }

  if (!user) {
    const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;

    return (
      <>
        <SeoHead
          title="Admin Sign In | SEO Expert Surya"
          description="Secure administrator portal for SEO Expert Surya."
          path="/admin"
          noIndex
        />
        <section className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 space-y-6">
            <div className="w-11 h-11 rounded-lg bg-slate-950 text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <h1 className="font-display text-2xl font-bold text-slate-950">
                Admin Dashboard Sign In
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Sign in with your verified administrator Google account (<span className="font-mono text-xs">{ADMIN_EMAIL}</span>) to manage portfolio projects, case studies, portrait assets, SEO metadata, and contact enquiries.
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-900 text-xs leading-relaxed flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5">
                  <p>{authError}</p>
                  {authError.includes('Authorized Domains') && (
                    <a
                      href="https://console.firebase.google.com/project/influential-talon-f3x0l/authentication/settings"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-red-800 underline"
                    >
                      <span>Open Firebase Authorized Domains</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-3">
              <button
                type="button"
                disabled={signingIn}
                onClick={() => {
                  setSigningIn(true);
                  signInAdmin()
                    .catch(() => {})
                    .finally(() => setSigningIn(false));
                }}
                className="w-full py-3 px-4 text-sm font-semibold text-white bg-slate-950 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors"
              >
                {signingIn ? 'Opening Google Sign-In...' : 'Sign In with Google'}
              </button>

              {isEmbedded ? (
                <a
                  href="/admin"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <span>Having trouble in preview? Open Admin in New Tab</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled={signingIn}
                  onClick={() => {
                    setSigningIn(true);
                    signInAdminRedirect()
                      .catch(() => {})
                      .finally(() => setSigningIn(false));
                  }}
                  className="w-full py-2.5 px-4 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-60 rounded-lg transition-colors"
                >
                  Popup blocked? Sign In via Page Redirect
                </button>
              )}
            </div>
          </div>
        </section>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <SeoHead
          title="Access Restricted | SEO Expert Surya"
          description="Administrator access restricted."
          path="/admin"
          noIndex
        />
        <section className="min-h-[70vh] bg-slate-50 flex items-center justify-center px-4 py-16">
          <div className="max-w-md w-full bg-white border border-slate-200 rounded-xl p-8 space-y-5">
            <h1 className="font-display text-2xl font-bold text-slate-950">
              Administrator Access Restricted
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Signed in as <span className="font-mono text-xs">{user.email}</span>. Only the authorized site administrator account can modify portfolio records or view private contact submissions.
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-slate-800 rounded-lg"
              >
                Sign Out
              </button>
              <Link
                to="/"
                className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-200 rounded-lg"
              >
                Return Home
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
        title="Admin Dashboard | SEO Expert Surya"
        description="Content and portfolio administration panel."
        path="/admin"
        noIndex
      />

      <div className="bg-slate-50 min-h-screen pb-16">
        {/* Admin Top Strip */}
        <div className="bg-slate-950 text-white border-b border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-xl font-bold">
                SEO Expert Surya — Admin Dashboard
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Signed in as {user.email}
              </p>
            </div>
            <button
              type="button"
              onClick={() => void signOutAdmin()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-200 border border-slate-700 hover:border-slate-500 rounded-lg self-start sm:self-auto"
            >
              <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1 py-2">
            {(
              [
                { id: 'overview', label: 'Overview', icon: LayoutDashboard },
                { id: 'portfolio', label: `Portfolio (${projects.length})`, icon: FolderKanban },
                { id: 'content', label: 'Portrait & Site Copy', icon: UserCircle },
                { id: 'seo', label: 'SEO Metadata', icon: Globe },
                { id: 'submissions', label: `Enquiries (${submissions.length})`, icon: Inbox },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-slate-950 text-white'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-6">
          {statusMessage && (
            <div className="p-4 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}
          {errorMessage && (
            <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-900 text-sm">
              {errorMessage}
            </div>
          )}

          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Total Portfolio Websites</p>
                  <p className="font-mono text-3xl font-semibold text-slate-950 mt-1 tabular-nums">
                    {projects.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Cloud-Persisted Overrides</p>
                  <p className="font-mono text-3xl font-semibold text-blue-700 mt-1 tabular-nums">
                    {cloudProjectIds.size}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Contact Enquiries</p>
                  <p className="font-mono text-3xl font-semibold text-slate-950 mt-1 tabular-nums">
                    {submissions.length}
                  </p>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-5">
                  <p className="text-xs text-slate-500">Server Email Notifications</p>
                  <p className="text-sm font-semibold text-slate-950 mt-2">
                    {emailConfigStatus?.configured
                      ? `Active via ${emailConfigStatus.provider?.toUpperCase() || 'SMTP'} (${emailConfigStatus.recipient})`
                      : `Pending Secret (${emailConfigStatus?.recipient || ADMIN_EMAIL})`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Sync Baseline Portfolio to Firestore
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    All 39 supplied websites are loaded out of the box. You can edit any individual project directly, or run a one-time sync to write all 39 baseline records into your Firestore collection.
                  </p>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      try {
                        await syncBaselineProjects();
                        notify('Synced all 39 baseline portfolio projects to Firestore.');
                      } catch (e) {
                        notifyError(e instanceof Error ? e.message : 'Sync failed.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="px-4 py-2.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 disabled:opacity-60 rounded-lg transition-colors"
                  >
                    {busy ? 'Syncing...' : 'Sync All 39 Projects to Firestore'}
                  </button>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-slate-950">
                    Email Notifications ({emailConfigStatus?.recipient || ADMIN_EMAIL})
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    All SEO consultation enquiries are saved to Firestore and automatically emailed to{' '}
                    <span className="font-mono text-xs text-slate-900">
                      {emailConfigStatus?.recipient || ADMIN_EMAIL}
                    </span>{' '}
                    when a mail secret is set in server environment Secrets: add{' '}
                    <span className="font-mono text-xs">GMAIL_APP_PASSWORD</span> (recommended for Gmail),{' '}
                    <span className="font-mono text-xs">SMTP_HOST / SMTP_USER / SMTP_PASS</span>, or{' '}
                    <span className="font-mono text-xs">RESEND_API_KEY</span>.
                  </p>
                  <button
                    type="button"
                    disabled={testingEmail}
                    onClick={async () => {
                      if (!user) return;
                      setTestingEmail(true);
                      try {
                        const token = await user.getIdToken();
                        const res = await fetch('/api/contact/test', {
                          method: 'POST',
                          headers: { Authorization: `Bearer ${token}` },
                        });
                        const data = (await res.json()) as { ok?: boolean; message?: string };
                        if (res.ok && data.ok) {
                          notify(data.message || `Test email sent to ${ADMIN_EMAIL}.`);
                        } else {
                          notifyError(data.message || 'Could not send test email.');
                        }
                      } catch (err) {
                        notifyError(err instanceof Error ? err.message : 'Test email request failed.');
                      } finally {
                        setTestingEmail(false);
                      }
                    }}
                    className="px-4 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 disabled:opacity-60 rounded-lg transition-colors"
                  >
                    {testingEmail
                      ? 'Sending Test Email...'
                      : `Send Test Email to ${emailConfigStatus?.recipient || ADMIN_EMAIL}`}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PORTFOLIO & CASE STUDIES */}
          {activeTab === 'portfolio' && (
            <div className="space-y-6">
              {editingProject ? (
                <form
                  onSubmit={handleSaveProjectForm}
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
                >
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200">
                    <h2 className="font-display text-xl font-bold text-slate-950">
                      {isCreatingNew ? 'Add New Portfolio Project' : `Edit: ${editingProject.title}`}
                    </h2>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(null);
                        setIsCreatingNew(false);
                      }}
                      className="text-xs font-semibold text-slate-600 hover:text-slate-950"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Project Title
                      </label>
                      <input
                        type="text"
                        required
                        value={editingProject.title}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, title: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Domain
                      </label>
                      <input
                        type="text"
                        required
                        value={editingProject.domain}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, domain: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Website URL
                      </label>
                      <input
                        type="url"
                        required
                        value={editingProject.url}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, url: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Case Study Slug (lowercase, hyphens)
                      </label>
                      <input
                        type="text"
                        required
                        value={editingProject.slug}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Industry Category
                      </label>
                      <select
                        value={editingProject.industry}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, industry: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Healthcare & Medical">Healthcare &amp; Medical</option>
                        <option value="Dental">Dental</option>
                        <option value="Home Services">Home Services</option>
                        <option value="Local Services">Local Services</option>
                        <option value="Professional Services">Professional Services</option>
                        <option value="Other Industry">Other Industry</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Target Country / Market
                      </label>
                      <input
                        type="text"
                        required
                        value={editingProject.country}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, country: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Case Study Status
                      </label>
                      <select
                        value={editingProject.caseStudyStatus}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            caseStudyStatus: e.target.value as CaseStudyStatus,
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                      >
                        <option value="Published">Published</option>
                        <option value="Outline">Outline</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        SEO Focus Tags (comma-separated)
                      </label>
                      <input
                        type="text"
                        value={editingProject.seoFocus.join(', ')}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            seoFocus: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean)
                              .slice(0, 10),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Short Overview Description
                    </label>
                    <textarea
                      rows={2}
                      value={editingProject.description}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, description: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      About the Website
                    </label>
                    <textarea
                      rows={3}
                      value={editingProject.aboutWebsite || ''}
                      onChange={(e) =>
                        setEditingProject({ ...editingProject, aboutWebsite: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        SEO Objectives (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingProject.objectives.join('\n')}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            objectives: e.target.value.split('\n').filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        SEO Challenges (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingProject.challenges.join('\n')}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            challenges: e.target.value.split('\n').filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        SEO Strategy (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingProject.strategy.join('\n')}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            strategy: e.target.value.split('\n').filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Implementation Work Log (one per line)
                      </label>
                      <textarea
                        rows={4}
                        value={editingProject.implementation.join('\n')}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            implementation: e.target.value.split('\n').filter(Boolean),
                          })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Key Learnings (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={editingProject.keyLearnings.join('\n')}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          keyLearnings: e.target.value.split('\n').filter(Boolean),
                        })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>

                  {/* Verified Before/After Performance Results Editor */}
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-bold text-slate-950">
                        Verified Performance Metrics / Ranking Rows
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProject({
                            ...editingProject,
                            results: [
                              ...editingProject.results,
                              { metric: '', beforeValue: '', afterValue: '', change: '', timeframe: '' },
                            ],
                          })
                        }
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 rounded-lg text-slate-800"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Add Metric Row</span>
                      </button>
                    </div>
                    {editingProject.results.map((row: ProjectResultRow, idx: number) => (
                      <div key={idx} className="grid grid-cols-1 sm:grid-cols-6 gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Metric / Keyword"
                          value={row.metric}
                          onChange={(e) => {
                            const next = [...editingProject.results];
                            next[idx] = { ...next[idx], metric: e.target.value };
                            setEditingProject({ ...editingProject, results: next });
                          }}
                          className="sm:col-span-2 px-2.5 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Before"
                          value={row.beforeValue}
                          onChange={(e) => {
                            const next = [...editingProject.results];
                            next[idx] = { ...next[idx], beforeValue: e.target.value };
                            setEditingProject({ ...editingProject, results: next });
                          }}
                          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="After"
                          value={row.afterValue}
                          onChange={(e) => {
                            const next = [...editingProject.results];
                            next[idx] = { ...next[idx], afterValue: e.target.value };
                            setEditingProject({ ...editingProject, results: next });
                          }}
                          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                        <input
                          type="text"
                          placeholder="Change"
                          value={row.change}
                          onChange={(e) => {
                            const next = [...editingProject.results];
                            next[idx] = { ...next[idx], change: e.target.value };
                            setEditingProject({ ...editingProject, results: next });
                          }}
                          className="px-2.5 py-2 text-xs border border-slate-300 rounded-lg"
                        />
                        <div className="flex gap-1">
                          <input
                            type="text"
                            placeholder="Timeframe"
                            value={row.timeframe}
                            onChange={(e) => {
                              const next = [...editingProject.results];
                              next[idx] = { ...next[idx], timeframe: e.target.value };
                              setEditingProject({ ...editingProject, results: next });
                            }}
                            className="w-full px-2.5 py-2 text-xs border border-slate-300 rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const next = editingProject.results.filter((_, i) => i !== idx);
                              setEditingProject({ ...editingProject, results: next });
                            }}
                            aria-label="Remove metric row"
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Project Screenshot Upload */}
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Project Screenshot (Upload or URL)
                      </label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => void handleProjectScreenshotUpload(e)}
                        className="text-xs text-slate-600"
                      />
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-800">
                      <input
                        type="checkbox"
                        checked={editingProject.featured}
                        onChange={(e) =>
                          setEditingProject({ ...editingProject, featured: e.target.checked })
                        }
                      />
                      <span>Feature on Homepage</span>
                    </label>
                  </div>

                  <div className="flex justify-end gap-3 pt-4 border-t border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingProject(null);
                        setIsCreatingNew(false);
                      }}
                      className="px-4 py-2 text-xs font-medium text-slate-700 border border-slate-300 rounded-lg"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={busy}
                      className="px-5 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 disabled:opacity-60 rounded-lg"
                    >
                      {busy ? 'Saving...' : 'Save Project'}
                    </button>
                  </div>
                </form>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative max-w-md w-full">
                      <Search
                        className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="search"
                        value={projectSearch}
                        onChange={(e) => setProjectSearch(e.target.value)}
                        placeholder="Search projects..."
                        className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleOpenNewProject}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg whitespace-nowrap self-start sm:self-auto"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add Project</span>
                    </button>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                          <th className="py-3 px-4">Project / Domain</th>
                          <th className="py-3 px-4">Industry</th>
                          <th className="py-3 px-4">Market</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {filteredProjects.map((p) => (
                          <tr key={p.id} className="hover:bg-slate-50/70">
                            <td className="py-3 px-4">
                              <div className="font-medium text-slate-950">{p.title}</div>
                              <div className="font-mono text-xs text-slate-500">{p.domain}</div>
                            </td>
                            <td className="py-3 px-4 text-xs text-slate-700">{p.industry}</td>
                            <td className="py-3 px-4 text-xs text-slate-600">{p.country}</td>
                            <td className="py-3 px-4 text-xs text-slate-600">
                              {p.caseStudyStatus}
                              {cloudProjectIds.has(p.id) ? ' · Cloud' : ''}
                            </td>
                            <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingProject(p);
                                  setIsCreatingNew(false);
                                }}
                                className="px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 rounded-md"
                              >
                                Edit
                              </button>
                              {cloudProjectIds.has(p.id) && (
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await deleteProject(p.id);
                                    notify(`Removed "${p.title}" from Firestore.`);
                                  }}
                                  className="px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-md"
                                >
                                  Delete
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 3: PORTRAIT & SITE COPY */}
          {activeTab === 'content' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Portrait Upload */}
              <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Personal Branding Portrait
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Upload your actual professional photograph. It is resized cleanly in-browser to preserve your exact likeness while keeping page loads fast.
                </p>

                <div className="aspect-[4/5] max-w-xs mx-auto rounded-xl overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center">
                  {portraitUrlInput ? (
                    <img
                      src={portraitUrlInput}
                      alt={portraitAlt}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <span className="text-xs text-slate-500">No portrait uploaded yet</span>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 rounded-lg cursor-pointer transition-colors">
                    <Upload className="w-4 h-4" aria-hidden="true" />
                    <span>Upload Portrait Photograph</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => void handlePortraitUpload(e)}
                      className="hidden"
                    />
                  </label>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Or Image URL / Path
                    </label>
                    <input
                      type="text"
                      value={portraitUrlInput}
                      onChange={(e) => setPortraitUrlInput(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Image Alt Text
                    </label>
                    <input
                      type="text"
                      value={portraitAlt}
                      onChange={(e) => setPortraitAlt(e.target.value)}
                      className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg"
                    />
                  </div>

                  <button
                    type="button"
                    disabled={busy}
                    onClick={async () => {
                      setBusy(true);
                      try {
                        await savePortraitSetting(portraitUrlInput, portraitAlt);
                        notify('Portrait settings saved.');
                      } catch (e) {
                        notifyError(e instanceof Error ? e.message : 'Save failed.');
                      } finally {
                        setBusy(false);
                      }
                    }}
                    className="w-full py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg"
                  >
                    Save Portrait Settings
                  </button>
                </div>
              </div>

              {/* Homepage & Contact Copy */}
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  setBusy(true);
                  try {
                    const { id: _ignored, ...rest } = generalForm;
                    await saveGeneralSettings(rest);
                    notify('Homepage & contact settings updated.');
                  } catch (err) {
                    notifyError(err instanceof Error ? err.message : 'Save failed.');
                  } finally {
                    setBusy(false);
                  }
                }}
                className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
              >
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Homepage &amp; Contact Settings
                </h2>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Label
                  </label>
                  <input
                    type="text"
                    value={generalForm.heroLabel}
                    onChange={(e) =>
                      setGeneralForm({ ...generalForm, heroLabel: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={generalForm.heroHeadline}
                    onChange={(e) =>
                      setGeneralForm({ ...generalForm, heroHeadline: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Hero Supporting Text
                  </label>
                  <textarea
                    rows={4}
                    value={generalForm.heroSubheadline}
                    onChange={(e) =>
                      setGeneralForm({ ...generalForm, heroSubheadline: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Intro Heading
                  </label>
                  <input
                    type="text"
                    value={generalForm.introHeading}
                    onChange={(e) =>
                      setGeneralForm({ ...generalForm, introHeading: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Intro Body
                  </label>
                  <textarea
                    rows={4}
                    value={generalForm.introBody}
                    onChange={(e) =>
                      setGeneralForm({ ...generalForm, introBody: e.target.value })
                    }
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={generalForm.contactEmail}
                      onChange={(e) =>
                        setGeneralForm({ ...generalForm, contactEmail: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Phone / WhatsApp Display
                    </label>
                    <input
                      type="text"
                      value={generalForm.phone}
                      onChange={(e) =>
                        setGeneralForm({ ...generalForm, phone: e.target.value })
                      }
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={busy}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg"
                >
                  Save Homepage &amp; Contact Settings
                </button>
              </form>
            </div>
          )}

          {/* TAB 4: SEO METADATA */}
          {activeTab === 'seo' && (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                setBusy(true);
                try {
                  const { id: _ignored, ...rest } = seoForm;
                  await saveSeoSettings(rest);
                  notify('SEO page titles & meta descriptions saved.');
                } catch (err) {
                  notifyError(err instanceof Error ? err.message : 'Save failed.');
                } finally {
                  setBusy(false);
                }
              }}
              className="bg-white border border-slate-200 rounded-xl p-6 space-y-6"
            >
              <h2 className="font-display text-lg font-bold text-slate-950">
                Page-Level SEO Metadata Manager
              </h2>

              {[
                { key: 'home', label: 'Home Page' },
                { key: 'about', label: 'About Page' },
                { key: 'services', label: 'SEO Services Page' },
                { key: 'portfolio', label: 'Portfolio Page' },
                { key: 'contact', label: 'Contact Page' },
              ].map((item) => {
                const titleKey = `${item.key}Title` as keyof typeof seoForm;
                const descKey = `${item.key}Description` as keyof typeof seoForm;
                return (
                  <div
                    key={item.key}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-5 border-b border-slate-200 last:border-b-0 last:pb-0"
                  >
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {item.label} Title
                      </label>
                      <input
                        type="text"
                        value={seoForm[titleKey]}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, [titleKey]: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {item.label} Meta Description
                      </label>
                      <textarea
                        rows={2}
                        value={seoForm[descKey]}
                        onChange={(e) =>
                          setSeoForm({ ...seoForm, [descKey]: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
                      />
                    </div>
                  </div>
                );
              })}

              <button
                type="submit"
                disabled={busy}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-lg"
              >
                Save SEO Metadata
              </button>
            </form>
          )}

          {/* TAB 5: CONTACT SUBMISSIONS */}
          {activeTab === 'submissions' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h2 className="font-display text-lg font-bold text-slate-950">
                  Inbound SEO Enquiries ({submissions.length})
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void loadSubmissions()}
                    className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300"
                  >
                    Refresh
                  </button>
                  <button
                    type="button"
                    disabled={submissions.length === 0}
                    onClick={handleExportCsv}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-950 hover:bg-blue-700 disabled:opacity-50 rounded-lg"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {submissionsLoading ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                  Loading submissions...
                </div>
              ) : submissions.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-8 text-center text-sm text-slate-500">
                  No enquiries submitted yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {submissions.map((sub) => (
                    <div
                      key={sub.id}
                      className="bg-white border border-slate-200 rounded-xl p-6 space-y-4"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                            <span className="font-semibold text-blue-700">
                              {sub.serviceRequired}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{sub.country}</span>
                            {sub.createdAt && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono">
                                  {new Date(sub.createdAt).toLocaleString()}
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="font-display text-base font-bold text-slate-950">
                            {sub.fullName}
                            {sub.businessName ? ` — ${sub.businessName}` : ''}
                          </h3>
                          <p className="text-xs text-slate-600 mt-1">
                            {sub.email} · {sub.phone}
                            {sub.websiteUrl ? ` · ${sub.websiteUrl}` : ''}
                            {sub.monthlyBudget ? ` · Budget: ${sub.monthlyBudget}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <select
                            value={sub.status}
                            onChange={(e) =>
                              void handleUpdateSubmissionStatus(
                                sub.id,
                                e.target.value as SubmissionStatus
                              )
                            }
                            aria-label={`Status for ${sub.fullName}`}
                            className="px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg bg-white"
                          >
                            <option value="new">New</option>
                            <option value="reviewed">Reviewed</option>
                            <option value="replied">Replied</option>
                            <option value="archived">Archived</option>
                          </select>
                          <button
                            type="button"
                            onClick={() => void handleDeleteSubmission(sub.id)}
                            aria-label={`Delete submission from ${sub.fullName}`}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <p className="text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-4 leading-relaxed">
                        {sub.projectDescription}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
