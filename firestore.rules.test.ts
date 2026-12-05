import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

describe('Firestore Deny-by-Default Security & Schema Alignment', () => {
  it('enforces strict deny-by-default client rules with zero public writes or hardcoded admin emails', () => {
    const rulesPath = path.resolve(process.cwd(), 'firestore.rules');
    assert.ok(fs.existsSync(rulesPath), 'firestore.rules must exist');
    const rules = fs.readFileSync(rulesPath, 'utf8');

    assert.match(rules, /rules_version\s*=\s*'2';/);
    assert.match(rules, /match \/{document=\*\*}\s*\{[\s\S]*allow read, write: if false;/);
    assert.match(rules, /match \/concerns\/\{concernId\}\s*\{\s*allow read, write: if false;\s*\}/);
    assert.match(rules, /match \/admins\/\{adminId\}\s*\{\s*allow read, write: if false;\s*\}/);
    assert.doesNotMatch(rules, /allow\s+(create|update|delete|get|list|read|write)\s*:\s*if\s+(?!false\b)/);
    assert.doesNotMatch(rules, /@gmail\.com/i);
  });

  it('removes legacy AI Studio config and hardcoded project IDs from source files', () => {
    const legacyConfigPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    assert.equal(fs.existsSync(legacyConfigPath), false, 'firebase-applet-config.json must be removed');

    const clientFirebase = fs.readFileSync(path.resolve(process.cwd(), 'lib/firebase.ts'), 'utf8');
    assert.doesNotMatch(clientFirebase, /khaki-balancer-86tp2/);
    assert.doesNotMatch(clientFirebase, /tanik\.creativemonk@gmail\.com/);
    assert.doesNotMatch(clientFirebase, /getDocFromServer/);
    assert.match(clientFirebase, /NEXT_PUBLIC_FIREBASE_API_KEY/);
  });

  it('keeps server-only credentials off NEXT_PUBLIC_ and validates schema alignment in blueprint', () => {
    const blueprint = JSON.parse(
      fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
    );
    const concernProps = blueprint.entities.Concern.properties;
    assert.equal(concernProps.contact.minLength, 6);
    assert.equal(concernProps.contact.maxLength, 120);
    assert.equal(concernProps.name.minLength, 2);
    assert.equal(concernProps.name.maxLength, 100);
    assert.equal(concernProps.message.minLength, 15);
    assert.equal(concernProps.message.maxLength, 1000);
    assert.equal(concernProps.votingPreference, undefined);
    assert.equal(concernProps.politicalAffiliation, undefined);

    const envExample = fs.readFileSync(path.resolve(process.cwd(), '.env.example'), 'utf8');
    assert.match(envExample, /^FIREBASE_PROJECT_ID=lakish-c1a02$/m);
    assert.match(envExample, /^FIREBASE_CLIENT_EMAIL=$/m);
    assert.match(envExample, /^FIREBASE_PRIVATE_KEY=$/m);
    assert.match(envExample, /^ADMIN_ALLOWLIST_EMAILS=$/m);
    assert.match(envExample, /^NEXT_PUBLIC_FIREBASE_PROJECT_ID=lakish-c1a02$/m);
    assert.doesNotMatch(envExample, /NEXT_PUBLIC_.*PRIVATE_KEY/);
    assert.doesNotMatch(envExample, /NEXT_PUBLIC_.*CLIENT_EMAIL/);
  });

  it('documents synthetic test concern payload shape matching schema constraints', () => {
    const syntheticConcern = {
      referenceId: 'W32-2026-A1B2C3',
      name: 'Test Resident',
      contact: '9876543210',
      locality: 'sector-44',
      category: 'roads',
      message: 'Synthetic test record: streetlight repair needed near park gate.',
      consent: true,
      language: 'en',
      status: 'new',
      submittedAt: '2026-12-05T10:00:00.000Z',
    };

    assert.match(syntheticConcern.referenceId, /^W32-[0-9]{4}-[A-F0-9]{6}$/);
    assert.ok(syntheticConcern.name.length >= 2 && syntheticConcern.name.length <= 100);
    assert.ok(syntheticConcern.contact.length >= 6 && syntheticConcern.contact.length <= 120);
    assert.ok(syntheticConcern.message.length >= 15 && syntheticConcern.message.length <= 1000);
    assert.equal(syntheticConcern.consent, true);
    assert.equal(syntheticConcern.status, 'new');
  });
});
