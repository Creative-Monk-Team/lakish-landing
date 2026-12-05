import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { CONCERN_CONSTRAINTS, type ConcernStatus } from '@/lib/firebase';
import { getAdminFirestore, verifyAdminRequest } from '@/lib/firebase-admin';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = {
  'Cache-Control': 'no-store, no-cache, must-revalidate',
};

const VALID_STATUSES = new Set<string>(CONCERN_CONSTRAINTS.validStatuses);

function sanitizeNotes(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, CONCERN_CONSTRAINTS.adminNotesMax);
}

export async function GET(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if (!authResult.ok) {
    return NextResponse.json(
      { ok: false, error: authResult.error },
      { status: authResult.status, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const snapshot = await getAdminFirestore()
      .collection('concerns')
      .orderBy('createdAt', 'desc')
      .limit(50)
      .get();

    const concerns = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        referenceId: String(data.referenceId || docSnap.id),
        name: String(data.name || ''),
        contact: String(data.contact || ''),
        locality: String(data.locality || ''),
        category: String(data.category || ''),
        message: String(data.message || ''),
        language: String(data.language || 'en'),
        status: (VALID_STATUSES.has(String(data.status))
          ? data.status
          : 'new') as ConcernStatus,
        adminNotes: typeof data.adminNotes === 'string' ? data.adminNotes : '',
        submittedAt: String(data.submittedAt || ''),
      };
    });

    return NextResponse.json(
      {
        ok: true,
        adminEmail: authResult.email,
        concerns,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error(
      'Admin concern list query failed:',
      err instanceof Error ? err.message : 'Unknown error'
    );
    return NextResponse.json(
      { ok: false, error: 'Unable to load concerns from database.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const authResult = await verifyAdminRequest(req);
  if (!authResult.ok) {
    return NextResponse.json(
      { ok: false, error: authResult.error },
      { status: authResult.status, headers: NO_STORE_HEADERS }
    );
  }

  let body: { id?: unknown; status?: unknown; adminNotes?: unknown };
  try {
    body = (await req.json()) as {
      id?: unknown;
      status?: unknown;
      adminNotes?: unknown;
    };
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      throw new Error('Malformed JSON');
    }
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request payload.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const id = typeof body.id === 'string' ? body.id.trim() : '';
  const status = typeof body.status === 'string' ? body.status.trim() : '';
  const adminNotes = sanitizeNotes(body.adminNotes);

  if (!id || !CONCERN_CONSTRAINTS.referenceIdPattern.test(id)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid concern reference ID.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (!VALID_STATUSES.has(status)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid concern status.' },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const docRef = getAdminFirestore().collection('concerns').doc(id);
    const existing = await docRef.get();
    if (!existing.exists) {
      return NextResponse.json(
        { ok: false, error: 'Concern record not found.' },
        { status: 404, headers: NO_STORE_HEADERS }
      );
    }

    await docRef.update({
      status,
      adminNotes,
      updatedAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json(
      {
        ok: true,
        id,
        status,
        adminNotes,
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch (err) {
    console.error(
      'Admin concern update failed:',
      err instanceof Error ? err.message : 'Unknown error'
    );
    return NextResponse.json(
      { ok: false, error: 'Unable to update concern status in database.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
