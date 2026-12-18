import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type AuthError,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  writeBatch,
} from 'firebase/firestore';
import { INITIAL_PROJECTS } from '../data/projects';
import { DEFAULT_GENERAL_SETTINGS, DEFAULT_SEO_SETTINGS } from '../lib/constants';
import {
  ADMIN_EMAIL,
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type {
  Project,
  SiteGeneralSettings,
  SitePortraitSetting,
  SiteSeoSettings,
} from '../types/seo';

interface SiteDataContextValue {
  user: User | null;
  authReady: boolean;
  authError: string | null;
  clearAuthError: () => void;
  isAdmin: boolean;
  projects: Project[];
  cloudProjectIds: Set<string>;
  projectsLoading: boolean;
  generalSettings: SiteGeneralSettings;
  portraitSetting: SitePortraitSetting;
  seoSettings: SiteSeoSettings;
  signInAdmin: () => Promise<void>;
  signInAdminRedirect: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
  refreshData: () => Promise<void>;
  saveProject: (project: Project, isNew?: boolean) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;
  syncBaselineProjects: () => Promise<void>;
  saveGeneralSettings: (settings: Omit<SiteGeneralSettings, 'id'>) => Promise<void>;
  savePortraitSetting: (imageData: string, altText: string) => Promise<void>;
  saveSeoSettings: (settings: Omit<SiteSeoSettings, 'id'>) => Promise<void>;
}

const DEFAULT_PORTRAIT: SitePortraitSetting = {
  id: 'portrait',
  imageData: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_12.31.16_PM_6c4303aa.jpeg',
  altText: 'Surya Kanta Dasgupta — SEO Expert Surya',
};

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

function formatFirebaseAuthError(error: unknown): string {
  const err = error as Partial<AuthError> | undefined;
  const code = err?.code || '';
  const host = typeof window !== 'undefined' ? window.location.hostname : '';

  switch (code) {
    case 'auth/unauthorized-domain':
      return `The domain "${host}" is not in Firebase Authorized Domains yet. Add "${host}" under Firebase Console → Authentication → Settings → Authorized domains, or sign in from the authorized preview URL.`;
    case 'auth/popup-blocked':
      return 'Your browser blocked the Google Sign-In popup window. Allow popups for this site, open Admin in a new tab, or use Redirect Sign-In.';
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'The Google Sign-In window was closed before completing login. Please click Sign In with Google again.';
    case 'auth/operation-not-allowed':
      return 'Google Sign-In provider is disabled in Firebase Authentication for this project.';
    case 'auth/network-request-failed':
      return 'Network error while contacting Google Sign-In. Check your connection and try again.';
    default:
      return err?.message
        ? `Sign-in failed (${code || 'auth-error'}): ${err.message}`
        : 'Unable to complete Google Sign-In. Please try again.';
  }
}

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [cloudProjects, setCloudProjects] = useState<Project[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [generalSettings, setGeneralSettings] = useState<SiteGeneralSettings>(DEFAULT_GENERAL_SETTINGS);
  const [portraitSetting, setPortraitSetting] = useState<SitePortraitSetting>(DEFAULT_PORTRAIT);
  const [seoSettings, setSeoSettings] = useState<SiteSeoSettings>(DEFAULT_SEO_SETTINGS);

  const isAdmin = Boolean(
    user && user.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase() && user.emailVerified
  );

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        setAuthError(null);
      }
    });
    getRedirectResult(auth).catch((err) => {
      setAuthError(formatFirebaseAuthError(err));
    });
    return unsubscribe;
  }, []);

  const refreshData = useCallback(async () => {
    setProjectsLoading(true);
    try {
      const [projectsSnap, settingsSnap] = await Promise.all([
        getDocs(query(collection(db, 'projects'), limit(100))),
        getDocs(query(collection(db, 'siteSettings'), limit(10))),
      ]);

      const fetchedProjects: Project[] = [];
      projectsSnap.forEach((docSnap) => {
        const data = docSnap.data() as Project;
        const rawStatus = data.caseStudyStatus as string | undefined;
        fetchedProjects.push({
          ...data,
          caseStudyStatus:
            rawStatus === 'Published' || rawStatus === 'Outline' ? rawStatus : 'Published',
          id: docSnap.id,
        });
      });
      setCloudProjects(fetchedProjects);

      settingsSnap.forEach((docSnap) => {
        const data = docSnap.data();
        if (docSnap.id === 'general') {
          setGeneralSettings({ ...DEFAULT_GENERAL_SETTINGS, ...(data as Partial<SiteGeneralSettings>), id: 'general' });
        } else if (docSnap.id === 'portrait') {
          const p = data as Partial<SitePortraitSetting>;
          if (p.imageData) {
            setPortraitSetting({
              id: 'portrait',
              imageData: p.imageData,
              altText: p.altText || DEFAULT_PORTRAIT.altText,
            });
          }
        } else if (docSnap.id === 'seo') {
          setSeoSettings({ ...DEFAULT_SEO_SETTINGS, ...(data as Partial<SiteSeoSettings>), id: 'seo' });
        }
      });
    } catch (error) {
      // Public fallback continues gracefully with INITIAL_PROJECTS if offline or rules uninitialized
      console.warn('Unable to fetch remote Firestore portfolio overrides; using bundled defaults.', error);
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  const cloudProjectIds = useMemo(() => new Set(cloudProjects.map((p) => p.id)), [cloudProjects]);

  const projects = useMemo(() => {
    if (cloudProjects.length === 0) {
      return INITIAL_PROJECTS;
    }
    const cloudMap = new Map(cloudProjects.map((p) => [p.id, p]));
    const merged: Project[] = [];

    for (const base of INITIAL_PROJECTS) {
      const override = cloudMap.get(base.id);
      if (override) {
        merged.push(override);
        cloudMap.delete(base.id);
      } else {
        merged.push(base);
      }
    }

    // Append any custom projects added via Admin
    for (const extra of cloudMap.values()) {
      merged.push(extra);
    }

    return merged.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999));
  }, [cloudProjects]);

  const clearAuthError = useCallback(() => {
    setAuthError(null);
  }, []);

  const signInAdmin = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      const message = formatFirebaseAuthError(err);
      setAuthError(message);
      throw err;
    }
  }, []);

  const signInAdminRedirect = useCallback(async () => {
    setAuthError(null);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      const message = formatFirebaseAuthError(err);
      setAuthError(message);
      throw err;
    }
  }, []);

  const signOutAdmin = useCallback(async () => {
    setAuthError(null);
    await signOut(auth);
  }, []);

  const saveProject = useCallback(
    async (project: Project, isNew = false) => {
      const path = `projects/${project.id}`;
      const existsInCloud = cloudProjectIds.has(project.id);
      try {
        const cleanPayload: Record<string, unknown> = {
          id: project.id,
          domain: project.domain.trim(),
          url: project.url.trim(),
          title: project.title.trim(),
          slug: project.slug.trim().toLowerCase(),
          industry: project.industry.trim(),
          country: project.country.trim(),
          seoFocus: project.seoFocus.slice(0, 10),
          description: project.description.trim().slice(0, 1500),
          caseStudyStatus: project.caseStudyStatus,
          aboutWebsite: (project.aboutWebsite || '').trim().slice(0, 2000),
          objectives: project.objectives.slice(0, 12),
          challenges: project.challenges.slice(0, 12),
          strategy: project.strategy.slice(0, 12),
          implementation: project.implementation.slice(0, 15),
          results: project.results.slice(0, 15),
          keyLearnings: project.keyLearnings.slice(0, 12),
          screenshotUrl: (project.screenshotUrl || '').slice(0, 600000),
          featured: Boolean(project.featured),
          sortOrder: Number(project.sortOrder) || 99,
          updatedAt: serverTimestamp(),
        };

        if (isNew || !existsInCloud) {
          cleanPayload.createdAt = serverTimestamp();
          await setDoc(doc(db, 'projects', project.id), cleanPayload);
        } else {
          await setDoc(doc(db, 'projects', project.id), cleanPayload, { merge: true });
        }
        await refreshData();
      } catch (error) {
        handleFirestoreError(error, existsInCloud ? OperationType.UPDATE : OperationType.CREATE, path);
      }
    },
    [cloudProjectIds, refreshData]
  );

  const deleteProject = useCallback(
    async (projectId: string) => {
      const path = `projects/${projectId}`;
      try {
        await deleteDoc(doc(db, 'projects', projectId));
        await refreshData();
      } catch (error) {
        handleFirestoreError(error, OperationType.DELETE, path);
      }
    },
    [refreshData]
  );

  const syncBaselineProjects = useCallback(async () => {
    try {
      const chunkSize = 20;
      for (let i = 0; i < INITIAL_PROJECTS.length; i += chunkSize) {
        const batch = writeBatch(db);
        const chunk = INITIAL_PROJECTS.slice(i, i + chunkSize);
        for (const p of chunk) {
          if (!cloudProjectIds.has(p.id)) {
            batch.set(doc(db, 'projects', p.id), {
              ...p,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        }
        await batch.commit();
      }
      await refreshData();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'projects');
    }
  }, [cloudProjectIds, refreshData]);

  const saveGeneralSettings = useCallback(
    async (settings: Omit<SiteGeneralSettings, 'id'>) => {
      try {
        await setDoc(doc(db, 'siteSettings', 'general'), {
          ...settings,
          id: 'general',
          updatedAt: serverTimestamp(),
        });
        await refreshData();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteSettings/general');
      }
    },
    [refreshData]
  );

  const savePortraitSetting = useCallback(
    async (imageData: string, altText: string) => {
      try {
        await setDoc(doc(db, 'siteSettings', 'portrait'), {
          id: 'portrait',
          imageData: imageData.slice(0, 650000),
          altText: altText.slice(0, 200),
          updatedAt: serverTimestamp(),
        });
        await refreshData();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteSettings/portrait');
      }
    },
    [refreshData]
  );

  const saveSeoSettings = useCallback(
    async (settings: Omit<SiteSeoSettings, 'id'>) => {
      try {
        await setDoc(doc(db, 'siteSettings', 'seo'), {
          ...settings,
          id: 'seo',
          updatedAt: serverTimestamp(),
        });
        await refreshData();
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, 'siteSettings/seo');
      }
    },
    [refreshData]
  );

  const value = useMemo<SiteDataContextValue>(
    () => ({
      user,
      authReady,
      authError,
      clearAuthError,
      isAdmin,
      projects,
      cloudProjectIds,
      projectsLoading,
      generalSettings,
      portraitSetting,
      seoSettings,
      signInAdmin,
      signInAdminRedirect,
      signOutAdmin,
      refreshData,
      saveProject,
      deleteProject,
      syncBaselineProjects,
      saveGeneralSettings,
      savePortraitSetting,
      saveSeoSettings,
    }),
    [
      user,
      authReady,
      authError,
      clearAuthError,
      isAdmin,
      projects,
      cloudProjectIds,
      projectsLoading,
      generalSettings,
      portraitSetting,
      seoSettings,
      signInAdmin,
      signInAdminRedirect,
      signOutAdmin,
      refreshData,
      saveProject,
      deleteProject,
      syncBaselineProjects,
      saveGeneralSettings,
      savePortraitSetting,
      saveSeoSettings,
    ]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
