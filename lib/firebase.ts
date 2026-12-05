import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';

const firebaseClientConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() || '',
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim() || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() || '',
  measurementId:
    process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID?.trim() || undefined,
};

export function isFirebaseClientConfigured(): boolean {
  return Boolean(
    firebaseClientConfig.apiKey &&
      firebaseClientConfig.authDomain &&
      firebaseClientConfig.projectId &&
      firebaseClientConfig.appId
  );
}

export function getFirebaseClientApp(): FirebaseApp | null {
  if (!isFirebaseClientConfigured()) {
    return null;
  }
  return getApps().length > 0 ? getApp() : initializeApp(firebaseClientConfig);
}

export function getFirebaseClientAuth(): Auth | null {
  const app = getFirebaseClientApp();
  if (!app) {
    return null;
  }
  return getAuth(app);
}

// Shared schema constraints synchronized across UI, API routes, and firebase-blueprint.json
export const CONCERN_CONSTRAINTS = {
  referenceIdPattern: /^W32-[0-9]{4}-[A-F0-9]{6}$/,
  referenceIdMin: 10,
  referenceIdMax: 32,
  nameMin: 2,
  nameMax: 100,
  contactMin: 6,
  contactMax: 120,
  messageMin: 15,
  messageMax: 1000,
  submittedAtMin: 10,
  submittedAtMax: 40,
  adminNotesMax: 500,
  validLocalities: ['sector-44', 'sector-51', 'ward-32-general'] as const,
  validCategories: [
    'roads',
    'water',
    'drainage',
    'sanitation',
    'parks-lights',
    'parking',
    'other',
  ] as const,
  validLanguages: ['en', 'hi', 'pa'] as const,
  validStatuses: ['new', 'in_review', 'resolved'] as const,
};

export type ConcernLocality = (typeof CONCERN_CONSTRAINTS.validLocalities)[number];
export type ConcernCategory = (typeof CONCERN_CONSTRAINTS.validCategories)[number];
export type ConcernLanguage = (typeof CONCERN_CONSTRAINTS.validLanguages)[number];
export type ConcernStatus = (typeof CONCERN_CONSTRAINTS.validStatuses)[number];
