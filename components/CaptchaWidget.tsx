'use client';

import 'altcha/types/react';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { CAPTCHA_CHALLENGE_URL } from '@/lib/leads-api';
import type { LanguageCode } from '@/lib/content';

/**
 * Self-hosted ALTCHA "I'm not a robot" check (proof-of-work, no tracking cookies).
 * The leads backend issues the challenge and verifies the solution on submit.
 */

export interface CaptchaHandle {
  /** Returns a verified payload, solving the challenge first if the visitor has not ticked the box yet. */
  getPayload: () => Promise<string | null>;
  /** Clears the widget so a fresh challenge is solved (e.g. after the server rejected the old one). */
  reset: () => void;
}

interface AltchaElement extends HTMLElement {
  verify: () => Promise<{ payload: string } | null>;
  reset: () => void;
}

interface AltchaStateEvent extends Event {
  detail?: { state?: string; payload?: string };
}

const PUNJABI_STRINGS: Record<string, string> = {
  label: 'ਮੈਂ ਰੋਬੋਟ ਨਹੀਂ ਹਾਂ',
  verify: 'ਪੁਸ਼ਟੀ ਕਰੋ',
  verified: 'ਪੁਸ਼ਟੀ ਹੋ ਗਈ',
  verifying: 'ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ...',
  waitAlert: 'ਪੁਸ਼ਟੀ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ... ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ।',
  verificationRequired: 'ਪੁਸ਼ਟੀ ਲਾਜ਼ਮੀ ਹੈ!',
  error: 'ਪੁਸ਼ਟੀ ਅਸਫਲ ਰਹੀ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  expired: 'ਪੁਸ਼ਟੀ ਦੀ ਮਿਆਦ ਖਤਮ ਹੋ ਗਈ। ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
  loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ...',
  reload: 'ਦੁਬਾਰਾ ਲੋਡ ਕਰੋ',
  cancel: 'ਰੱਦ ਕਰੋ',
};

let altchaLoader: Promise<void> | null = null;

function loadAltcha(): Promise<void> {
  if (!altchaLoader) {
    altchaLoader = (async () => {
      await import('altcha');
      await import('altcha/i18n/hi');
      const registry = (globalThis as { $altcha?: { i18n: { get: (k: string) => Record<string, string> | undefined; set: (k: string, v: Record<string, string>) => void } } }).$altcha;
      if (registry) {
        registry.i18n.set('pa', { ...(registry.i18n.get('en') || {}), ...PUNJABI_STRINGS });
      }
    })();
  }
  return altchaLoader;
}

interface CaptchaWidgetProps {
  language: LanguageCode;
  invalid?: boolean;
  describedBy?: string;
}

const CaptchaWidget = forwardRef<CaptchaHandle, CaptchaWidgetProps>(function CaptchaWidget(
  { language, invalid = false, describedBy },
  ref
) {
  const [ready, setReady] = useState(false);
  const widgetRef = useRef<AltchaElement | null>(null);
  const payloadRef = useRef<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    loadAltcha()
      .then(() => {
        if (!cancelled) setReady(true);
      })
      .catch(() => {
        // If the script fails to load, submission still works server-side only when a payload exists,
        // so the form will show the captcha error and the visitor can reload.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const widget = widgetRef.current;
    if (!ready || !widget) return;
    const onStateChange = (event: Event) => {
      const detail = (event as AltchaStateEvent).detail;
      payloadRef.current = detail?.state === 'verified' && detail.payload ? detail.payload : null;
    };
    widget.addEventListener('statechange', onStateChange);
    return () => widget.removeEventListener('statechange', onStateChange);
  }, [ready]);

  useImperativeHandle(
    ref,
    () => ({
      async getPayload() {
        if (payloadRef.current) return payloadRef.current;
        await loadAltcha().catch(() => undefined);
        const widget = widgetRef.current;
        if (!widget || typeof widget.verify !== 'function') return null;
        try {
          const result = await widget.verify();
          payloadRef.current = result?.payload || payloadRef.current;
        } catch {
          return null;
        }
        return payloadRef.current;
      },
      reset() {
        payloadRef.current = null;
        widgetRef.current?.reset?.();
      },
    }),
    []
  );

  return (
    <div
      className={`min-h-[66px] rounded-[4px] ${invalid ? 'ring-2 ring-[#B91C1C]' : ''}`}
      aria-describedby={describedBy}
      style={
        {
          '--altcha-max-width': '100%',
          '--altcha-border-radius': '4px',
          '--altcha-color-border': '#94A3B8',
        } as React.CSSProperties
      }
    >
      {ready ? (
        <altcha-widget
          ref={widgetRef as React.Ref<HTMLElement>}
          challenge={CAPTCHA_CHALLENGE_URL}
          name="altcha"
          auto="onfocus"
          language={language}
          suppressHydrationWarning
        />
      ) : (
        <div className="flex h-[66px] items-center rounded-[4px] border border-[#94A3B8] bg-white px-4 text-[14px] text-[#64748B]">
          …
        </div>
      )}
    </div>
  );
});

export default CaptchaWidget;
