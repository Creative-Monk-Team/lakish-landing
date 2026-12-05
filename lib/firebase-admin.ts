import {
  cert,
  getApp,
  getApps,
  initializeApp,
  type App,
} from 'firebase-admin/app';
import { getAuth, type Auth, type DecodedIdToken } from 'firebase-admin/auth';
import { getFirestore, type Firestore } from 'firebase-admin/firestore';
import type { NextRequest } from 'next/server';

function getServerFirebaseConfig() {
  const projectId =
    process.env.FIREBASE_PROJECT_ID?.trim() ||
    process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() ||
    '';
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim() || '';
  const rawPrivateKey =
    process.env.FIREBASE_PRIVATE_KEY?.trim().replace(/^["']|["']$/g, '') || '';
  const privateKey = rawPrivateKey ? rawPrivateKey.replace(/\\n/g, '\n') : '';
  const databaseId = process.env.FIREBASE_DATABASE_ID?.trim() || '(default)';

  return {
    projectId,
    clientEmail,
    privateKey,
    databaseId,
  };
}

export function isFirebaseAdminConfigured(): boolean {
  const { projectId, clientEmail, privateKey } = getServerFirebaseConfig();
  return Boolean(
    projectId &&
      clientEmail &&
      privateKey &&
      privateKey.includes('BEGIN PRIVATE KEY')
  );
}

function getAdminApp(): App {
  const existing = getApps().find((app) => app.name === 'ward32-admin');
  if (existing) {
    return existing;
  }

  const { projectId, clientEmail, privateKey } = getServerFirebaseConfig();
  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      'Firebase Admin credentials are not configured. Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY on the server.'
    );
  }

  return initializeApp(
    {
      credential: cert({
        projectId,
        clientEmail,
        privateKey,
      }),
      projectId,
    },
    'ward32-admin'
  );
}

export function getAdminFirestore(): Firestore {
  const app = getAdminApp();
  const { databaseId } = getServerFirebaseConfig();
  if (!databaseId || databaseId === '(default)') {
    return getFirestore(app);
  }
  return getFirestore(app, databaseId);
}

export function getAdminAuth(): Auth {
  return getAuth(getAdminApp());
}

function getServerAdminAllowlist(): Set<string> {
  const raw = process.env.ADMIN_ALLOWLIST_EMAILS || '';
  return new Set(
    raw
      .split(',')
      .map((entry) => entry.trim().toLowerCase())
      .filter(Boolean)
  );
}

export type AdminAuthResult =
  | {
      ok: true;
      uid: string;
      email: string;
      decodedToken: DecodedIdToken;
    }
  | {
      ok: false;
      status: number;
      error: string;
    };

/**
 * Separates authentication (valid Firebase Google ID token) from authorization
 * (server-side allowlist, custom admin claim, or active admins/{uid} record).
 */
export async function verifyAdminRequest(
  req: NextRequest
): Promise<AdminAuthResult> {
  if (!isFirebaseAdminConfigured()) {
    return {
      ok: false,
      status: 503,
      error: 'Database service is not configured on the server.',
    };
  }

  const authHeader = req.headers.get('authorization') || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const idToken = match?.[1]?.trim();

  if (!idToken) {
    return {
      ok: false,
      status: 401,
      error: 'Authentication required.',
    };
  }

  let decoded: DecodedIdToken;
  try {
    decoded = await getAdminAuth().verifyIdToken(idToken, true);
  } catch {
    return {
      ok: false,
      status: 401,
      error: 'Invalid or expired authentication token.',
    };
  }

  const email = typeof decoded.email === 'string' ? decoded.email.trim() : '';
  if (!decoded.email_verified || !email) {
    return {
      ok: false,
      status: 403,
      error: 'Verified email address is required for administrative access.',
    };
  }

  const allowlist = getServerAdminAllowlist();
  const inEnvAllowlist = allowlist.has(email.toLowerCase());
  const hasCustomAdminClaim =
    decoded.admin === true && decoded.role === 'admin';

  let hasAdminDoc = false;
  if (!inEnvAllowlist && !hasCustomAdminClaim) {
    try {
      const adminSnap = await getAdminFirestore()
        .collection('admins')
        .doc(decoded.uid)
        .get();
      const adminData = adminSnap.data();
      hasAdminDoc = Boolean(
        adminSnap.exists &&
          adminData?.active === true &&
          adminData?.role === 'admin'
      );
    } catch {
      return {
        ok: false,
        status: 500,
        error: 'Unable to verify administrative authorization.',
      };
    }
  }

  if (!inEnvAllowlist && !hasCustomAdminClaim && !hasAdminDoc) {
    return {
      ok: false,
      status: 403,
      error: 'Forbidden: account is not authorized as a ward administrator.',
    };
  }

  return {
    ok: true,
    uid: decoded.uid,
    email,
    decodedToken: decoded,
  };
}
