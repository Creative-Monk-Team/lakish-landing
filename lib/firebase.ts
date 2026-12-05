import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { doc, getDocFromServer, getFirestore } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// CRITICAL: Pass firestoreDatabaseId explicitly for non-default database routing
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

export const ADMIN_EMAIL = 'tanik.creativemonk@gmail.com';

// Synchronized directly with firebase-blueprint.json
export const CONCERN_CONSTRAINTS = {
  referenceIdPattern: /^W32-[0-9]{4}-[A-F0-9]{6}$/,
  referenceIdMin: 10,
  referenceIdMax: 32,
  nameMin: 2,
  nameMax: 100,
  contactMin: 7,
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

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  const serialized = JSON.stringify(errInfo);
  console.error('Firestore Error: ', serialized);
  throw new Error(serialized);
}

let connectionTested = false;

export async function testConnection(): Promise<void> {
  if (typeof window === 'undefined' || connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
