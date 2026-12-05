'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Inbox,
  LogIn,
  LogOut,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import {
  CONCERN_CONSTRAINTS,
  getFirebaseClientAuth,
  type ConcernStatus,
} from '@/lib/firebase';
import { useFirebaseAuth } from './FirebaseProvider';

interface ConcernRecord {
  id: string;
  referenceId: string;
  name: string;
  contact: string;
  locality: string;
  category: string;
  message: string;
  language: string;
  status: ConcernStatus;
  adminNotes?: string;
  submittedAt: string;
}

const LOCALITY_LABELS: Record<string, string> = {
  'sector-44': 'Sector 44',
  'sector-51': 'Sector 51',
  'ward-32-general': 'Ward No. 32 (General)',
};

const CATEGORY_LABELS: Record<string, string> = {
  roads: 'Roads & Footpaths',
  water: 'Water Supply',
  drainage: 'Drainage & Sewerage',
  sanitation: 'Cleanliness & Waste',
  'parks-lights': 'Parks & Street Lights',
  parking: 'Parking & Traffic',
  other: 'Other Civic Issue',
};

const STATUS_BADGE_STYLES: Record<ConcernStatus, string> = {
  new: 'bg-[#FFF3E6] text-[#C2410C] border-[#FDBA74]',
  in_review: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  resolved: 'bg-[#ECFDF5] text-[#15803D] border-[#A7F3D0]',
};

const STATUS_LABELS: Record<ConcernStatus, string> = {
  new: 'New',
  in_review: 'In Review',
  resolved: 'Resolved',
};

export default function AdminConcernsClient() {
  const { authReady, user, firebaseConfigured } = useFirebaseAuth();
  const userUid = user?.uid ?? null;

  const [checkedUid, setCheckedUid] = useState<string | null>(null);
  const [authorizedUid, setAuthorizedUid] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [loadingConcerns, setLoadingConcerns] = useState(false);
  const [concerns, setConcerns] = useState<ConcernRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState<'all' | ConcernStatus>('all');
  const [localityFilter, setLocalityFilter] = useState<string>('all');
  const [notesDrafts, setNotesDrafts] = useState<Record<string, string>>({});
  const [savingId, setSavingId] = useState<string | null>(null);

  const isAuthorizedAdmin = Boolean(userUid && authorizedUid === userUid);
  const authCheckingAdmin = Boolean(authReady && userUid && checkedUid !== userUid);

  const fetchConcerns = useCallback(async () => {
    const auth = getFirebaseClientAuth();
    const currentUser = auth?.currentUser;
    if (!currentUser) return;

    setLoadingConcerns(true);
    setActionError(null);

    try {
      const idToken = await currentUser.getIdToken();
      const res = await fetch('/api/admin/concerns', {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${idToken}`,
        },
        cache: 'no-store',
      });

      const data = (await res.json()) as {
        ok?: boolean;
        concerns?: ConcernRecord[];
        error?: string;
      };

      if (res.status === 401 || res.status === 403) {
        setAuthorizedUid(null);
        setCheckedUid(currentUser.uid);
        setConcerns([]);
        if (res.status === 401 && data.error) {
          setAuthError(data.error);
        }
        return;
      }

      if (!res.ok || !data.ok || !Array.isArray(data.concerns)) {
        setActionError(data.error || 'Unable to load concern submissions.');
        setCheckedUid(currentUser.uid);
        return;
      }

      setAuthorizedUid(currentUser.uid);
      setCheckedUid(currentUser.uid);
      setConcerns(data.concerns);
      setNotesDrafts(
        Object.fromEntries(
          data.concerns.map((item) => [item.id, item.adminNotes || ''])
        )
      );
    } catch {
      setActionError('Network error while contacting the concern desk server.');
      setCheckedUid(currentUser.uid);
    } finally {
      setLoadingConcerns(false);
    }
  }, []);

  useEffect(() => {
    if (!authReady || !userUid || !firebaseConfigured) return;

    const timerId = window.setTimeout(() => {
      void fetchConcerns();
    }, 0);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [authReady, userUid, firebaseConfigured, fetchConcerns]);

  async function handleGoogleSignIn() {
    setAuthError(null);
    const auth = getFirebaseClientAuth();
    if (!auth) {
      setAuthError('Firebase client configuration environment variables are not set.');
      return;
    }

    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, provider);
    } catch (error) {
      setAuthError(
        error instanceof Error
          ? error.message
          : 'Unable to sign in with Google right now.'
      );
    }
  }

  async function handleSignOut() {
    setAuthError(null);
    setActionError(null);
    setConcerns([]);
    setAuthorizedUid(null);
    setCheckedUid(null);
    const auth = getFirebaseClientAuth();
    if (auth) {
      await signOut(auth);
    }
  }

  async function handleUpdateConcern(
    record: ConcernRecord,
    nextStatus: ConcernStatus
  ) {
    const auth = getFirebaseClientAuth();
    const currentUser = auth?.currentUser;
    if (!currentUser) return;

    setSavingId(record.id);
    setActionError(null);
    const rawNote = notesDrafts[record.id] ?? '';
    const cleanNote = rawNote
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
      .trim()
      .slice(0, CONCERN_CONSTRAINTS.adminNotesMax);

    try {
      const idToken = await currentUser.getIdToken();
      const res = await fetch('/api/admin/concerns', {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({
          id: record.referenceId,
          status: nextStatus,
          adminNotes: cleanNote,
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        status?: ConcernStatus;
        adminNotes?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setActionError(data.error || 'Unable to update concern status.');
        return;
      }

      setConcerns((prev) =>
        prev.map((item) =>
          item.id === record.id
            ? {
                ...item,
                status: data.status || nextStatus,
                adminNotes: data.adminNotes ?? cleanNote,
              }
            : item
        )
      );
    } catch {
      setActionError('Network error while saving concern status update.');
    } finally {
      setSavingId(null);
    }
  }

  const filteredConcerns = useMemo(() => {
    return concerns.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (localityFilter !== 'all' && item.locality !== localityFilter) {
        return false;
      }
      return true;
    });
  }, [concerns, statusFilter, localityFilter]);

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#0F172A]">
      <div
        className="h-[4px] w-full bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#138808]"
        aria-hidden="true"
      />
      <header className="border-b border-[#DCE2EA] bg-[#10245C] text-white">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#FFB600] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Ward No. 32 Public Site</span>
            </Link>
            <h1 className="mt-1 text-[22px] font-extrabold tracking-tight sm:text-[26px]">
              Ward No. 32 — Resident Concern Desk
            </h1>
          </div>

          {user && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[13px] font-semibold text-[#E2E8F0]">
                {user.email}
              </span>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-[4px] border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-bold text-white hover:bg-white/20 transition-colors"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8">
        {!firebaseConfigured ? (
          <div className="mx-auto max-w-lg rounded-[4px] border border-[#FDBA74]/70 bg-white p-8 text-center">
            <ShieldAlert
              className="mx-auto h-10 w-10 text-[#C2410C]"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-[20px] font-extrabold text-[#10245C]">
              Firebase Client Configuration Required
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
              Set the NEXT_PUBLIC_FIREBASE_* environment variables for project{' '}
              <span className="font-mono font-bold">lakish-c1a02</span> to enable
              administrator sign-in.
            </p>
          </div>
        ) : !authReady || authCheckingAdmin ? (
          <div className="rounded-[4px] border border-[#DCE2EA] bg-white p-10 text-center text-[15px] font-semibold text-[#475569]">
            Verifying session...
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-lg rounded-[4px] border border-[#FDBA74]/70 bg-white p-8 text-center sm:p-10">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF3E6] text-[#C2410C]">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </div>
            <h2 className="mt-5 text-[22px] font-extrabold text-[#10245C]">
              Authorized Desk Sign-In
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#475569]">
              Resident concern submissions contain private contact details and can
              only be viewed by server-authorized ward administrators.
            </p>
            {authError && (
              <p
                role="alert"
                className="mt-4 rounded-[4px] border border-[#B91C1C]/30 bg-[#FEF2F2] px-4 py-3 text-[13px] font-bold text-[#991B1B]"
              >
                {authError}
              </p>
            )}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-[4px] bg-[#FF6B00] px-7 py-3 text-[15px] font-extrabold text-white hover:bg-[#E05A00] transition-colors"
            >
              <LogIn className="h-4 w-4" aria-hidden="true" />
              <span>Sign in with Google</span>
            </button>
          </div>
        ) : !isAuthorizedAdmin ? (
          <div className="mx-auto max-w-lg rounded-[4px] border border-[#B91C1C]/40 bg-[#FEF2F2] p-8 text-center">
            <ShieldAlert
              className="mx-auto h-10 w-10 text-[#B91C1C]"
              aria-hidden="true"
            />
            <h2 className="mt-4 text-[20px] font-extrabold text-[#10245C]">
              Access Restricted
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#334155]">
              Signed in as <span className="font-bold">{user.email}</span>, which
              is not authorized for administrative access on the server.
            </p>
            {actionError && (
              <p className="mt-3 text-[13px] font-bold text-[#991B1B]">
                {actionError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[#10245C] px-6 py-2.5 text-[14px] font-extrabold text-white hover:bg-[#19479B] transition-colors"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Switch account</span>
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {actionError && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-[4px] border border-[#B91C1C]/40 bg-[#FEF2F2] px-5 py-4 text-[14px] font-semibold text-[#991B1B]"
              >
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{actionError}</span>
              </div>
            )}

            {/* Filter & Summary Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-[#DCE2EA] bg-white p-5">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as 'all' | ConcernStatus)
                  }
                  className="min-h-[42px] rounded-[4px] border border-[#94A3B8] bg-white px-3.5 py-2 text-[14px] font-semibold text-[#10245C]"
                >
                  <option value="all">All statuses ({concerns.length})</option>
                  <option value="new">New</option>
                  <option value="in_review">In Review</option>
                  <option value="resolved">Resolved</option>
                </select>

                <select
                  aria-label="Filter by sector"
                  value={localityFilter}
                  onChange={(e) => setLocalityFilter(e.target.value)}
                  className="min-h-[42px] rounded-[4px] border border-[#94A3B8] bg-white px-3.5 py-2 text-[14px] font-semibold text-[#10245C]"
                >
                  <option value="all">All sectors</option>
                  <option value="sector-44">Sector 44</option>
                  <option value="sector-51">Sector 51</option>
                  <option value="ward-32-general">Ward No. 32 (General)</option>
                </select>
              </div>

              <button
                type="button"
                onClick={() => void fetchConcerns()}
                disabled={loadingConcerns}
                className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] border border-[#10245C] bg-white px-4 py-2 text-[14px] font-extrabold text-[#10245C] hover:bg-[#F1F5F9] disabled:opacity-60 transition-colors"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loadingConcerns ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>
            </div>

            {filteredConcerns.length === 0 ? (
              <div className="rounded-[4px] border border-[#DCE2EA] bg-white p-12 text-center">
                <Inbox
                  className="mx-auto h-10 w-10 text-[#94A3B8]"
                  aria-hidden="true"
                />
                <p className="mt-3 text-[16px] font-bold text-[#10245C]">
                  No resident submissions match the selected filters.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredConcerns.map((record) => (
                  <article
                    key={record.id}
                    className="rounded-[4px] border border-[#DCE2EA] bg-white p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-[14px] font-extrabold text-[#10245C]">
                            {record.referenceId}
                          </span>
                          <span
                            className={`inline-flex items-center rounded-[4px] border px-2.5 py-0.5 text-[12px] font-extrabold ${STATUS_BADGE_STYLES[record.status]}`}
                          >
                            {STATUS_LABELS[record.status]}
                          </span>
                          <span className="text-[13px] font-bold text-[#C2410C]">
                            {LOCALITY_LABELS[record.locality] || record.locality}
                          </span>
                          <span className="text-[13px] font-semibold text-[#475569]">
                            · {CATEGORY_LABELS[record.category] || record.category}
                          </span>
                        </div>
                        <p className="mt-2 text-[16px] font-extrabold text-[#0F172A]">
                          {record.name}{' '}
                          <span className="font-semibold text-[#475569]">
                            ({record.contact})
                          </span>
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-[#64748B]">
                        <Clock className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {record.submittedAt
                            ? new Date(record.submittedAt).toLocaleString('en-IN')
                            : 'Saved'}
                        </span>
                      </div>
                    </div>

                    <p className="mt-4 whitespace-pre-wrap text-[15px] leading-relaxed text-[#334155]">
                      {record.message}
                    </p>

                    <div className="mt-5 flex flex-col gap-3 border-t border-[#E2E8F0] pt-4 sm:flex-row sm:items-end sm:justify-between">
                      <div className="flex-1">
                        <label
                          htmlFor={`notes-${record.id}`}
                          className="block text-[12px] font-extrabold uppercase tracking-wider text-[#475569]"
                        >
                          Internal Follow-up Note
                        </label>
                        <input
                          id={`notes-${record.id}`}
                          type="text"
                          maxLength={CONCERN_CONSTRAINTS.adminNotesMax}
                          value={notesDrafts[record.id] ?? ''}
                          onChange={(e) =>
                            setNotesDrafts((prev) => ({
                              ...prev,
                              [record.id]: e.target.value,
                            }))
                          }
                          placeholder="Add internal review note..."
                          className="mt-1.5 block w-full rounded-[4px] border border-[#CBD5E1] px-3.5 py-2 text-[14px] text-[#0F172A] focus:border-[#10245C] focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {(['new', 'in_review', 'resolved'] as const).map(
                          (targetStatus) => (
                            <button
                              key={targetStatus}
                              type="button"
                              disabled={savingId === record.id}
                              onClick={() =>
                                void handleUpdateConcern(record, targetStatus)
                              }
                              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-[4px] border px-3.5 py-2 text-[13px] font-extrabold transition-colors disabled:opacity-50 ${
                                record.status === targetStatus
                                  ? 'border-[#10245C] bg-[#10245C] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#10245C] hover:bg-[#F8FAFC]'
                              }`}
                            >
                              {targetStatus === 'resolved' && (
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                              )}
                              <span>{STATUS_LABELS[targetStatus]}</span>
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
