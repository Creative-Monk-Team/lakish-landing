'use client';

import { useSyncExternalStore } from 'react';
import { Share2 } from 'lucide-react';
import type { LanguageCode } from '@/lib/content';
import { UI_STRINGS, whatsappShareUrl } from '@/lib/ui-strings';

interface ShareWhatsAppLinkProps {
  language: LanguageCode;
  className: string;
}

function noopSubscribe() {
  return () => {};
}

/** "Share on WhatsApp" link for whichever address the visitor is on (filled in after mount). */
export default function ShareWhatsAppLink({ language, className }: ShareWhatsAppLinkProps) {
  // Empty on the server, the real address in the browser (no hydration mismatch).
  const pageUrl = useSyncExternalStore(
    noopSubscribe,
    () => `${window.location.origin}/`,
    () => ''
  );

  return (
    <a
      href={whatsappShareUrl(language, pageUrl)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <Share2 className="h-4 w-4" aria-hidden="true" />
      <span>{UI_STRINGS[language].shareWhatsApp}</span>
    </a>
  );
}
