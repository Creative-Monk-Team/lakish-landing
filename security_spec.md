# Ward No. 32 Concern Intake — Security Specification

## 1. Threat Remediation Summary
1. **Public-Write Vulnerability Eliminated**: Direct client-side Firestore `create` rules (`allow create: if ...` without authentication) allow attackers to bypass Next.js origin checks, honeypot checks, and rate limits to flood the database directly. All intake writes now execute exclusively inside `POST /api/concerns` via `firebase-admin`, while `firestore.rules` enforces `allow read, write: if false;` on all client paths.
2. **Authentication Separated from Authorization**: Google Sign-In (`signInWithPopup`) on `/admin` only establishes identity. Every admin read (`GET /api/admin/concerns`) and update (`PATCH /api/admin/concerns`) sends the Firebase ID token to the server, where `verifyAdminRequest()` verifies the token with `verifyIdToken(token, true)` and checks separate server-side authorization (`ADMIN_ALLOWLIST_EMAILS` env var, custom claim `admin === true && role === 'admin'`, or Firestore `admins/{uid}` with `role === 'admin' && active === true`). Verified non-admin Google accounts receive `403 Forbidden`.
3. **Server Credentials Isolated**: Service account credentials (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) remain strictly server-side in environment variables and are never exposed to client bundles.
4. **Data Minimization & Purpose Limitation**: Only civic grievance fields (`referenceId`, `name`, `contact`, `locality`, `category`, `message`, `consent`, `language`, `status`, `submittedAt`, `createdAt`, `updatedAt`, plus optional internal `adminNotes`) are stored. No voting preferences, political profiling, IP addresses, or browser fingerprints are persisted.
5. **UI / API / DB Schema Alignment**:
   - `contact` accepts valid email addresses as short as 6 chars (`a@b.co`) or valid Indian mobile numbers, synchronized at `minLength: 6, maxLength: 120` across UI, API, and blueprint.
   - `locality`, `category`, and `consent` are marked explicitly `required` in the UI and validated identically on the server.
   - `POST /api/concerns` never reports `ok: true` or `persisted: true` unless the Firestore write actually succeeds.

## 2. Adversarial Security Test Cases
1. Unauthenticated direct Firestore client `get`, `list`, `create`, `update`, or `delete` on `/concerns/*` or `/admins/*` -> `PERMISSION_DENIED` (`allow read, write: if false`).
2. Unauthenticated `GET /api/admin/concerns` or `PATCH /api/admin/concerns` -> `401 Unauthorized`.
3. Verified Google user NOT in server allowlist / `admins/{uid}` / custom admin claim -> `403 Forbidden`.
4. Spoofed or invalid Bearer token -> `401 Unauthorized`.
5. `POST /api/concerns` with missing Firebase Admin server credentials -> `503 Service Unavailable` (`ok: false, persisted: false`).
6. `POST /api/concerns` with oversized fields, invalid enums, `consent: false`, or filled honeypot -> `400 Bad Request`.
7. `POST /api/concerns` with extra political/profiling keys (e.g., `votingPreference`, `partyAffiliation`) -> silently ignored/never persisted to Firestore.
8. `PATCH /api/admin/concerns` attempting to alter `name`, `contact`, or `message` -> ignored; server `update()` strictly mutates only `status`, `adminNotes`, and `updatedAt`.
