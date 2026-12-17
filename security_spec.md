# Security Specification & Payload-First TDD

## 1. Data Invariants
1. **Default Deny**: All unmatched Firestore paths are denied by default (`match /{document=**} { allow read, write: if false; }`).
2. **Admin-Only Portfolio Mutation**: `projects/{projectId}` and `siteSettings/{settingId}` are publicly readable for rendering the SEO portfolio, case studies, and homepage metadata, but mutations (`create`, `update`, `delete`) require verified admin identity (`isAdmin()`).
3. **Email Verification Gate**: Admin recognition via `request.auth.token.email` strictly mandates `request.auth.token.email_verified == true`.
4. **Contact PII Isolation**: `contactSubmissions/{submissionId}` contains visitor PII (`email`, `phone`, `fullName`). Public users may `create` a validated inquiry with `status == 'new'` and `createdAt == request.time`, but `get`, `list`, `update`, and `delete` are strictly restricted to `isAdmin()`.
5. **Path ID & Payload Bounds**: Every document ID (`projectId`, `submissionId`, `settingId`) must match `^[a-zA-Z0-9_\-]+$` and stay `<= 128` characters. All strings and arrays have explicit length bounds.
6. **Temporal & Key Integrity**: `createdAt` and `updatedAt` are bound to `request.time`; `createdAt` is immutable on updates; strict `keys().hasAll(...)` and `keys().hasOnly(...)` reject shadow fields.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Project Create**: Anonymous user writes to `/projects/fake-1` -> `PERMISSION_DENIED`.
2. **Unverified Admin Email Spoof**: User with `email: 'suryadasgupta2021@gmail.com'` and `email_verified: false` tries to update `/projects/1` -> `PERMISSION_DENIED`.
3. **Non-Admin Authenticated Project Delete**: Signed-in non-admin user tries to delete `/projects/camden-high-street-practice` -> `PERMISSION_DENIED`.
4. **Shadow Field on Contact Submission**: Visitor submits `/contactSubmissions/sub1` with `{ ..., isAdmin: true }` -> `PERMISSION_DENIED`.
5. **Pre-approved Status Injection on Contact**: Visitor submits `/contactSubmissions/sub2` with `{ ..., status: 'replied' }` -> `PERMISSION_DENIED`.
6. **Client-Spoofed Timestamp on Contact**: Visitor submits `/contactSubmissions/sub3` with `createdAt` != `request.time` -> `PERMISSION_DENIED`.
7. **PII Blanket Read Attempt**: Signed-in non-admin user tries `get` or `list` on `/contactSubmissions` -> `PERMISSION_DENIED`.
8. **Missing Consent Checkbox**: Visitor submits `/contactSubmissions/sub4` with `consentAccepted: false` -> `PERMISSION_DENIED`.
9. **Oversized String DoW Attack**: Visitor submits `/contactSubmissions/sub5` with 50KB `projectDescription` -> `PERMISSION_DENIED`.
10. **Path ID Poisoning**: User writes `/contactSubmissions/bad$id/../../` or 500-char ID -> `PERMISSION_DENIED`.
11. **Self-Assigned Admin Escalation**: Signed-in user tries to write `/admins/{theirUid}` -> `PERMISSION_DENIED`.
12. **Site Settings Tampering**: Non-admin authenticated user tries to modify `/siteSettings/portrait` -> `PERMISSION_DENIED`.
