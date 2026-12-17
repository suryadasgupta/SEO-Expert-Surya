/**
 * Security Rule Verification Checklist (Dirty Dozen Adversarial Suite)
 * Documents the assertions enforced by firestore.rules.
 */
export const DIRTY_DOZEN_SECURITY_TESTS = [
  { name: 'Unauthenticated Project Create', path: '/projects/fake-1', expected: 'PERMISSION_DENIED' },
  { name: 'Unverified Admin Email Spoof', path: '/projects/1', expected: 'PERMISSION_DENIED' },
  { name: 'Non-Admin Authenticated Delete', path: '/projects/camden-high-street-practice', expected: 'PERMISSION_DENIED' },
  { name: 'Shadow Field on Contact Submission', path: '/contactSubmissions/sub1', expected: 'PERMISSION_DENIED' },
  { name: 'Pre-approved Status Injection', path: '/contactSubmissions/sub2', expected: 'PERMISSION_DENIED' },
  { name: 'Client-Spoofed Timestamp', path: '/contactSubmissions/sub3', expected: 'PERMISSION_DENIED' },
  { name: 'PII Blanket Read Attempt', path: '/contactSubmissions', expected: 'PERMISSION_DENIED' },
  { name: 'Missing Consent Checkbox', path: '/contactSubmissions/sub4', expected: 'PERMISSION_DENIED' },
  { name: 'Oversized String DoW Attack', path: '/contactSubmissions/sub5', expected: 'PERMISSION_DENIED' },
  { name: 'Path ID Poisoning', path: '/contactSubmissions/bad$id', expected: 'PERMISSION_DENIED' },
  { name: 'Self-Assigned Admin Escalation', path: '/admins/attackerUid', expected: 'PERMISSION_DENIED' },
  { name: 'Site Settings Tampering', path: '/siteSettings/portrait', expected: 'PERMISSION_DENIED' },
] as const;
