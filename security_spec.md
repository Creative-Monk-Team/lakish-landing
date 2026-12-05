# Ward No. 32 Concern Intake — Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Identity & PII Isolation**: `/concerns/{concernId}` stores resident PII (`name`, `contact`, `message`). Unauthenticated users and non-admin signed-in users MUST NEVER be able to `get`, `list`, `update`, or `delete` any document in `/concerns`. Only verified administrators (`request.auth.token.email_verified == true` and either bootstrapped email `tanik.creativemonk@gmail.com` or an existing `/admins/$(request.auth.uid)` record) can read, query, update, or delete concerns.
2. **Document ID Integrity**: Every concern document ID (`concernId`) MUST match `^[a-zA-Z0-9_\-]+$`, `size() >= 10 && size() <= 32`, match `^W32-[0-9]{4}-[A-F0-9]{6}$`, and strictly equal `incoming().referenceId`.
3. **Strict Schema & No Shadow Fields**: On `create`, `/concerns/{concernId}` MUST contain all 12 required keys (`referenceId`, `name`, `contact`, `locality`, `category`, `message`, `consent`, `language`, `status`, `submittedAt`, `createdAt`, `updatedAt`) and NO other keys (preventing ghost fields like `isAdmin`, `verified`, or premature `adminNotes`).
4. **Initial Workflow State**: Every newly created concern MUST start with `status == 'new'` and `consent == true`. Public submitters cannot skip states (`in_review`, `resolved`).
5. **Immutable Audit Fields**: On `update`, `referenceId`, `name`, `contact`, `locality`, `category`, `message`, `consent`, `language`, `submittedAt`, and `createdAt` MUST remain identical to `existing()`. Only `status`, `adminNotes`, and `updatedAt` may change (`affectedKeys().hasOnly(['status', 'adminNotes', 'updatedAt'])`).
6. **Terminal State Locking**: Once a concern reaches `status == 'resolved'`, updates are blocked unless explicitly performed by a verified admin (`isAdmin()`).
7. **Temporal Integrity**: `createdAt` on create and `updatedAt` on both create and update MUST strictly equal `request.time`. Client-forged timestamps are rejected.
8. **Strict String & Enum Bounds**: All strings enforce exact `.size()` bounds matching `firebase-blueprint.json` (`name` 2..100, `contact` 7..120, `message` 15..1000, `submittedAt` 10..40, `adminNotes` 0..500), preventing Denial-of-Wallet payload bloat.
9. **Admin Collection Protection**: `/admins/{adminId}` documents may only be read via `get` by the matching authenticated UID (`request.auth.uid == adminId`) or an existing verified admin; client-side `list`, `create`, `update`, and `delete` are denied (`if false`).
10. **Default Deny Safety Net**: Any unmapped path under `/databases/{database}/documents/{document=**}` is unconditionally denied (`allow read, write: if false`).

## 2. The "Dirty Dozen" Attack Payloads

1. **PII Blanket Scrape (`LIST /concerns` unauthenticated)**: Unauthenticated user attempts `getDocs(collection(db, 'concerns'))`. Expected: `PERMISSION_DENIED`.
2. **PII Cross-User Read (`GET /concerns/W32-2026-AABBCC` by non-admin signed-in user)**: Non-admin authenticated user attempts `getDoc`. Expected: `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof (`LIST /concerns` with `email: 'tanik.creativemonk@gmail.com'`, `email_verified: false`)**: Unverified auth token attempts admin read. Expected: `PERMISSION_DENIED`.
4. **Shadow / Ghost Field Injection on Create (`CREATE /concerns/W32-2026-AABBCC` with `isVerified: true` or `adminNotes: "Approved"`)**: Payload includes an extra key outside `hasOnly(...)`. Expected: `PERMISSION_DENIED`.
5. **State Shortcutting on Create (`CREATE /concerns/W32-2026-AABBCC` with `status: "resolved"`)**: Submitter attempts to bypass `'new'` initial status. Expected: `PERMISSION_DENIED`.
6. **ID Poisoning / Mismatched Reference (`CREATE /concerns/../../bad` or `concernId != data.referenceId`)**: Attacker uses oversized or mismatched document ID. Expected: `PERMISSION_DENIED`.
7. **Client Timestamp Forgery (`CREATE /concerns/W32-2026-AABBCC` with `createdAt: "2020-01-01T00:00:00Z"`)**: Client passes fake timestamp instead of `serverTimestamp()`. Expected: `PERMISSION_DENIED`.
8. **Payload Bloat / Denial-of-Wallet (`CREATE /concerns/W32-2026-AABBCC` with 50KB `message` or 500-char `name`)**: Exceeds blueprint `maxLength`. Expected: `PERMISSION_DENIED`.
9. **Consent Bypass (`CREATE /concerns/W32-2026-AABBCC` with `consent: false`)**: Submitter omits explicit consent. Expected: `PERMISSION_DENIED`.
10. **Invalid Enum Injection (`CREATE /concerns/W32-2026-AABBCC` with `locality: "sector-99"` or `category: "arbitrary"`)**: Unrecognized enum value. Expected: `PERMISSION_DENIED`.
11. **Immortal Field Tampering on Update (`UPDATE /concerns/W32-2026-AABBCC` modifying `message` or `createdAt`)**: Attempt to rewrite resident statement or creation time. Expected: `PERMISSION_DENIED`.
12. **Privilege Escalation (`CREATE /admins/<uid>` as signed-in non-admin)**: User attempts to self-assign admin document. Expected: `PERMISSION_DENIED`.
