import type { LanguageCode } from '@/lib/content';

// Small interface labels used by the site-wide helpers (sticky CTA, sharing, maps).
export const UI_STRINGS: Record<
  LanguageCode,
  {
    backToTop: string;
    shareWhatsApp: string;
    shareMessage: string;
    copyReference: string;
    copied: string;
    sectorMapTitle: (sector: string) => string;
    languageLabel: string;
  }
> = {
  en: {
    backToTop: 'Back to top',
    shareWhatsApp: 'Share on WhatsApp',
    shareMessage:
      'Ward No. 32 (Sectors 44 & 51), Chandigarh — candidate information, voter guidance and a form to share your civic concern:',
    copyReference: 'Copy reference ID',
    copied: 'Copied',
    sectorMapTitle: (sector) => `Map of Sector ${sector}, Chandigarh`,
    languageLabel: 'Language',
  },
  hi: {
    backToTop: 'ऊपर जाएँ',
    shareWhatsApp: 'व्हाट्सऐप पर साझा करें',
    shareMessage:
      'वार्ड नं. 32 (सेक्टर 44 और 51), चंडीगढ़ — उम्मीदवार जानकारी, मतदाता मार्गदर्शन और अपनी नागरिक समस्या दर्ज करने का फ़ॉर्म:',
    copyReference: 'संदर्भ आईडी कॉपी करें',
    copied: 'कॉपी हो गया',
    sectorMapTitle: (sector) => `सेक्टर ${sector}, चंडीगढ़ का नक्शा`,
    languageLabel: 'भाषा',
  },
  pa: {
    backToTop: 'ਉੱਪਰ ਜਾਓ',
    shareWhatsApp: 'ਵਟਸਐਪ ’ਤੇ ਸਾਂਝਾ ਕਰੋ',
    shareMessage:
      'ਵਾਰਡ ਨੰ. 32 (ਸੈਕਟਰ 44 ਅਤੇ 51), ਚੰਡੀਗੜ੍ਹ — ਉਮੀਦਵਾਰ ਦੀ ਜਾਣਕਾਰੀ, ਵੋਟਰ ਮਾਰਗਦਰਸ਼ਨ ਅਤੇ ਆਪਣੀ ਨਾਗਰਿਕ ਸਮੱਸਿਆ ਦਰਜ ਕਰਨ ਦਾ ਫ਼ਾਰਮ:',
    copyReference: 'ਹਵਾਲਾ ਆਈਡੀ ਕਾਪੀ ਕਰੋ',
    copied: 'ਕਾਪੀ ਹੋ ਗਿਆ',
    sectorMapTitle: (sector) => `ਸੈਕਟਰ ${sector}, ਚੰਡੀਗੜ੍ਹ ਦਾ ਨਕਸ਼ਾ`,
    languageLabel: 'ਭਾਸ਼ਾ',
  },
};

export function whatsappShareUrl(language: LanguageCode, pageUrl: string): string {
  const text = pageUrl
    ? `${UI_STRINGS[language].shareMessage} ${pageUrl}`
    : UI_STRINGS[language].shareMessage;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}
