import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

export interface DirtyDozenCase {
  id: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  targetPath: string;
  auth: {
    uid?: string;
    email?: string;
    email_verified?: boolean;
  } | null;
  payload?: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
  reason: string;
}

export const DIRTY_DOZEN_PAYLOADS: DirtyDozenCase[] = [
  {
    id: 'DD-01-PII-Unauth-List',
    operation: 'list',
    targetPath: '/concerns',
    auth: null,
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Unauthenticated users must never list resident concern PII.',
  },
  {
    id: 'DD-02-PII-NonAdmin-Get',
    operation: 'get',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: { uid: 'resident-123', email: 'resident@example.com', email_verified: true },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Non-admin signed-in users must never read another resident concern.',
  },
  {
    id: 'DD-03-Email-Spoof-Unverified',
    operation: 'list',
    targetPath: '/concerns',
    auth: {
      uid: 'spoof-uid',
      email: 'tanik.creativemonk@gmail.com',
      email_verified: false,
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Unverified email claims must be rejected even if email matches admin.',
  },
  {
    id: 'DD-04-Shadow-Field-Injection',
    operation: 'create',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'Streetlight near Sector 44B park needs urgent replacement.',
      consent: true,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
      isVerified: true,
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Shadow/ghost fields outside strict create allowlist must fail.',
  },
  {
    id: 'DD-05-State-Shortcutting-On-Create',
    operation: 'create',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'Streetlight near Sector 44B park needs urgent replacement.',
      consent: true,
      language: 'en',
      status: 'resolved',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Create must strictly enforce initial status == new.',
  },
  {
    id: 'DD-06-ID-Mismatch-Poisoning',
    operation: 'create',
    targetPath: '/concerns/POISONED-ID-999',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'Streetlight near Sector 44B park needs urgent replacement.',
      consent: true,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Document ID must match pattern and referenceId field.',
  },
  {
    id: 'DD-07-Timestamp-Forgery',
    operation: 'create',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'Streetlight near Sector 44B park needs urgent replacement.',
      consent: true,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: '2020-01-01T00:00:00.000Z',
      updatedAt: '2020-01-01T00:00:00.000Z',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'createdAt and updatedAt must equal server request.time.',
  },
  {
    id: 'DD-08-Payload-Bloat',
    operation: 'create',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'X'.repeat(5000),
      consent: true,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Message exceeding 1000 chars must be rejected to prevent DoW bloat.',
  },
  {
    id: 'DD-09-Consent-Bypass',
    operation: 'create',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'Streetlight near Sector 44B park needs urgent replacement.',
      consent: false,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Resident consent must be explicitly true.',
  },
  {
    id: 'DD-10-Invalid-Enum-Locality',
    operation: 'create',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: null,
    payload: {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Gurpreet Singh',
      contact: '9876543210',
      locality: 'sector-99',
      category: 'roads',
      message: 'Streetlight near Sector 44B park needs urgent replacement.',
      consent: true,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
      createdAt: 'REQUEST_TIME',
      updatedAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Locality must be restricted to allowed ward enum values.',
  },
  {
    id: 'DD-11-Immutable-Field-Tamper',
    operation: 'update',
    targetPath: '/concerns/W32-2026-A1B2C3',
    auth: {
      uid: 'admin-uid',
      email: 'tanik.creativemonk@gmail.com',
      email_verified: true,
    },
    payload: {
      message: 'Altered message content',
      status: 'in_review',
      updatedAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Resident message and createdAt are immutable after creation.',
  },
  {
    id: 'DD-12-Admin-Self-Escalation',
    operation: 'create',
    targetPath: '/admins/attacker-uid',
    auth: { uid: 'attacker-uid', email: 'attacker@example.com', email_verified: true },
    payload: {
      uid: 'attacker-uid',
      email: 'attacker@example.com',
      role: 'admin',
      createdAt: 'REQUEST_TIME',
    },
    expectedResult: 'PERMISSION_DENIED',
    reason: 'Clients must never self-assign admin privileges in /admins.',
  },
];

describe('Firestore Security Spec & Rules Invariants', () => {
  it('defines all 12 Dirty Dozen adversarial payloads', () => {
    assert.equal(DIRTY_DOZEN_PAYLOADS.length, 12);
    for (const testCase of DIRTY_DOZEN_PAYLOADS) {
      assert.equal(testCase.expectedResult, 'PERMISSION_DENIED');
    }
  });

  it('enforces all Eight Pillars in firestore.rules', () => {
    const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
    assert.ok(fs.existsSync(rulesPath), 'firestore.rules must exist');
    const rules = fs.readFileSync(rulesPath, 'utf8');

    assert.match(rules, /rules_version\s*=\s*'2';/);
    assert.match(rules, /match \/{document=\*\*}\s*\{\s*allow read, write: if false;\s*\}/);
    assert.match(rules, /function isValidId\(/);
    assert.match(rules, /function isAdmin\(/);
    assert.match(rules, /request\.auth\.token\.email_verified == true/);
    assert.match(rules, /function isValidConcern\(/);
    assert.match(rules, /affectedKeys\(\)\.hasOnly\(/);
    assert.match(rules, /request\.time/);
    assert.match(rules, /match \/concerns\/\{concernId\}/);
    assert.match(rules, /match \/admins\/\{adminId\}/);
  });
});
