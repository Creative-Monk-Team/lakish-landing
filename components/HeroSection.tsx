'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  MessageSquarePlus,
  Scale,
  ShieldAlert,
  UserRound,
  Vote,
} from 'lucide-react';
import type { LanguageCode, SiteContent } from '@/lib/content';

interface HeroSectionProps {
  content: SiteContent;
  language: LanguageCode;
  heroPortrait: string | null;
  heroMobilePortrait: string | null;
  heroAvenuePhoto: string;
}

const POLLING_DATE_ISO = '2026-12-23';

function getDaysUntilPollingIST(): {
  days: number;
  status: 'upcoming' | 'today' | 'passed';
} {
  const istTodayStr = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

  const todayUtc = Date.parse(`${istTodayStr}T00:00:00Z`);
  const pollingUtc = Date.parse(`${POLLING_DATE_ISO}T00:00:00Z`);
  const diffDays = Math.round((pollingUtc - todayUtc) / (24 * 60 * 60 * 1000));

  if (diffDays > 0) return { days: diffDays, status: 'upcoming' };
  if (diffDays === 0) return { days: 0, status: 'today' };
  return { days: 0, status: 'passed' };
}

const HERO_LOCALE_COPY: Record<
  LanguageCode,
  {
    electionKicker: string;
    wardLabel: string;
    sectorsText: string;
    allianceText: string;
    civicSummary: string;
    pollingLabel: string;
    pollingDateText: string;
    pollingDisclaimer: string;
    daysToGoLabel: string;
    pollingTodayLabel: string;
    pollingConcludedLabel: string;
    symbolLabel: string;
    symbolName: string;
  }
> = {
  en: {
    electionKicker: 'CHANDIGARH MUNICIPAL CORPORATION ELECTION 2026',
    wardLabel: 'Ward No. 32',
    sectorsText: 'Sector 44 & Sector 51, Chandigarh',
    allianceText: 'Joint Candidate · Shiromani Akali Dal & BJP',
    civicSummary:
      'Dedicated municipal representation for Sector 44 & Sector 51—focused on internal roads, water pressure, stormwater drainage, clean parks, and responsive civic follow-up.',
    pollingLabel: 'POLLING DAY',
    pollingDateText: 'Wednesday, 23 December 2026',
    pollingDisclaimer: 'Confirm with the official State Election Commission notice',
    daysToGoLabel: 'days to go',
    pollingTodayLabel: 'Polling Day Today',
    pollingConcludedLabel: 'Polling Completed',
    symbolLabel: 'Election symbol',
    symbolName: 'Balance (Tarazu)',
  },
  hi: {
    electionKicker: 'चंडीगढ़ नगर निगम चुनाव 2026',
    wardLabel: 'वार्ड नं. 32',
    sectorsText: 'सेक्टर 44 एवं सेक्टर 51, चंडीगढ़',
    allianceText: 'संयुक्त उम्मीदवार · शिरोमणि अकाली दल एवं भाजपा',
    civicSummary:
      'सेक्टर 44 और सेक्टर 51 के लिए समर्पित नगर निगम प्रतिनिधित्व—सड़क, पेयजल प्रेशर, जल निकासी, स्वच्छ पार्क और त्वरित शिकायत समाधान पर केंद्रित।',
    pollingLabel: 'मतदान दिवस',
    pollingDateText: 'बुधवार, 23 दिसंबर 2026',
    pollingDisclaimer: 'आधिकारिक राज्य चुनाव आयोग की अधिसूचना से पुष्टि करें',
    daysToGoLabel: 'दिन शेष',
    pollingTodayLabel: 'आज मतदान दिवस',
    pollingConcludedLabel: 'मतदान संपन्न',
    symbolLabel: 'चुनाव चिह्न',
    symbolName: 'तराज़ू (Balance)',
  },
  pa: {
    electionKicker: 'ਚੰਡੀਗੜ੍ਹ ਨਗਰ ਨਿਗਮ ਚੋਣਾਂ 2026',
    wardLabel: 'ਵਾਰਡ ਨੰ. 32',
    sectorsText: 'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ',
    allianceText: 'ਸਾਂਝੇ ਉਮੀਦਵਾਰ · ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ ਅਤੇ ਭਾਜਪਾ',
    civicSummary:
      'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51 ਲਈ ਸਮਰਪਿਤ ਨਗਰ ਨਿਗਮ ਨੁਮਾਇੰਦਗੀ—ਅੰਦਰੂਨੀ ਸੜਕਾਂ, ਪਾਣੀ ਦੇ ਪ੍ਰੈਸ਼ਰ, ਨਿਕਾਸੀ, ਸਾਫ਼ ਪਾਰਕਾਂ ਅਤੇ ਤੁਰੰਤ ਹੱਲ ’ਤੇ ਕੇਂਦਰਿਤ।',
    pollingLabel: 'ਵੋਟਿੰਗ ਦਿਨ',
    pollingDateText: 'ਬੁੱਧਵਾਰ, 23 ਦਸੰਬਰ 2026',
    pollingDisclaimer: 'ਅਧਿਕਾਰਤ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ ਦੇ ਨੋਟਿਸ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ',
    daysToGoLabel: 'ਦਿਨ ਬਾਕੀ',
    pollingTodayLabel: 'ਅੱਜ ਵੋਟਿੰਗ ਦਿਨ',
    pollingConcludedLabel: 'ਵੋਟਿੰਗ ਮੁਕੰਮਲ',
    symbolLabel: 'ਚੋਣ ਨਿਸ਼ਾਨ',
    symbolName: 'ਤੱਕੜੀ (Tarazu)',
  },
};

export default function HeroSection({
  content,
  language,
  heroPortrait,
  heroAvenuePhoto,
}: HeroSectionProps) {
  const desktopBanner = heroPortrait || heroAvenuePhoto || '/images/hero-desktop.webp';
  const prefersReducedMotion = useReducedMotion();

  const copy = HERO_LOCALE_COPY[language];
  const countdown = getDaysUntilPollingIST();

  const motionProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const },
      };

  return (
    <section id="home" className="relative bg-[#071430]">
      <div className="relative flex w-full flex-col overflow-hidden bg-[#071430] lg:min-h-[calc(100svh-130px)] lg:flex-row lg:items-center">
        {/* Full-Bleed Responsive Backdrop */}
        <div className="relative h-[min(56svh,470px)] w-full bg-[#071430] sm:h-[min(62svh,560px)] lg:absolute lg:inset-0 lg:h-full">
          <picture className="block h-full w-full bg-[#071430]">
            {/* Phones crop the same banner so the candidate is visible above the text
                (the old mobile art showed only the crowd). */}
            <img
              src={desktopBanner}
              alt={content.hero.portraitCaption}
              width={1950}
              height={807}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[82%_12%] sm:object-[80%_15%] lg:object-[76%_top] xl:object-[80%_top]"
            />
          </picture>

          {/* Mobile & Tablet Readability Scrim */}
          <div
            className="lg:hidden absolute inset-0 bg-gradient-to-b from-[#071430]/25 via-transparent via-35% to-[#071430] pointer-events-none"
            aria-hidden="true"
          />

          {/* Desktop Left-Side Contrast Veil — preserves portrait clarity on the right */}
          <div
            className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#071430]/95 via-[#071430]/78 via-[43%] to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Subtle Bottom Edge Grounding */}
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#071430]/70 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Embroidery lattice fading out towards the portrait */}
        <div
          className="phulkari-texture pointer-events-none absolute inset-0 [mask-image:linear-gradient(90deg,#000_0%,rgba(0,0,0,0.55)_38%,transparent_62%)] max-lg:[mask-image:linear-gradient(180deg,transparent_30%,rgba(0,0,0,0.6)_60%,transparent)]"
          aria-hidden="true"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto -mt-28 flex w-full max-w-[1440px] items-center px-5 pb-10 sm:-mt-36 sm:px-8 md:px-10 lg:mt-0 lg:min-h-[calc(100svh-130px)] lg:px-16 lg:py-12 xl:px-20 xl:py-14">
          <motion.div
            {...motionProps}
            className="w-full max-w-[610px] text-white"
          >
            {/* Election Kicker */}
            <p className="kicker font-extrabold text-[#FFB600]">{copy.electionKicker}</p>

            {/* Candidate Identity Lockup */}
            <h1 className="font-condensed relative mt-4 inline-block text-[clamp(4rem,15vw,8.5rem)] font-extrabold leading-[0.86] tracking-[-0.02em] text-white sm:mt-5">
              {content.hero.headline}
              <svg
                className="name-swash pointer-events-none absolute -bottom-[0.14em] left-[0.02em] h-[0.2em] w-[96%] overflow-visible"
                viewBox="0 0 400 24"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M4 17 C 90 5, 210 3, 396 12"
                  fill="none"
                  stroke="#FF6B00"
                  strokeWidth="9"
                  strokeLinecap="round"
                />
              </svg>
            </h1>

            <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[17px] leading-snug sm:mt-7 sm:text-[22px]">
              <span className="font-display font-extrabold text-[#FFB600]">{copy.wardLabel}</span>
              <span className="text-white/45 max-sm:hidden" aria-hidden="true">
                ·
              </span>
              <span className="font-bold text-white">{copy.sectorsText}</span>
            </p>

            {/* Concise Civic Proposition */}
            <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.62] text-slate-200/95 sm:text-[16.5px]">
              {copy.civicSummary}
            </p>

            {/* Alliance + symbol card and polling-day countdown */}
            <div className="mt-6 grid gap-3 sm:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] sm:gap-4">
              <div className="relative flex flex-col overflow-hidden rounded-[8px] border border-white/15 bg-[#0A1D4D]/80 backdrop-blur-md">
                <div className="flex items-center gap-3 px-4 pt-3.5 pb-3">
                  <div className="flex shrink-0 items-center -space-x-2">
                    <span className="relative z-10 flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-2 ring-[#0A1D4D]">
                      <Image
                        src="/images/sad-logo.webp"
                        alt="Shiromani Akali Dal logo"
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                        referrerPolicy="no-referrer"
                        priority
                      />
                    </span>
                    <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-2 ring-[#0A1D4D]">
                      <Image
                        src="/images/bjp-logo.webp"
                        alt="Bharatiya Janata Party logo"
                        width={40}
                        height={40}
                        className="h-full w-full object-contain"
                        referrerPolicy="no-referrer"
                        priority
                      />
                    </span>
                  </div>
                  <p className="text-[13.5px] font-bold leading-snug text-white sm:text-[14.5px]">
                    {copy.allianceText}
                  </p>
                </div>
                <div className="flex flex-1 items-center gap-3 border-t border-white/10 bg-[#FF6B00]/12 px-4 py-3">
                  <span
                    className="flex h-10 w-10 shrink-0 rotate-45 items-center justify-center rounded-[6px] bg-[#FF6B00] shadow-[0_6px_18px_rgba(255,107,0,0.35)]"
                    aria-hidden="true"
                  >
                    <Scale className="h-5 w-5 -rotate-45 text-white" strokeWidth={2.2} />
                  </span>
                  <p className="min-w-0 pl-1 leading-tight">
                    <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFB600]">
                      {copy.symbolLabel}
                    </span>
                    <span className="font-display block text-[19px] font-extrabold text-white sm:text-[21px]">
                      {copy.symbolName}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-between rounded-[8px] border border-[#FFB600]/35 bg-gradient-to-br from-[#FFB600]/16 to-[#FF6B00]/8 px-4 py-3.5 backdrop-blur-md">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFD27A]">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  {copy.pollingLabel}
                </div>
                <div suppressHydrationWarning className="mt-1.5 flex items-baseline gap-2">
                  {countdown.status === 'upcoming' ? (
                    <>
                      <span
                        suppressHydrationWarning
                        className="font-display font-condensed text-[52px] font-extrabold leading-[0.9] tabular-nums text-[#FFB600] sm:text-[60px]"
                      >
                        {countdown.days}
                      </span>
                      <span className="text-[14px] font-bold text-white">{copy.daysToGoLabel}</span>
                    </>
                  ) : (
                    <span
                      suppressHydrationWarning
                      className="font-display text-[22px] font-extrabold text-[#FFB600]"
                    >
                      {countdown.status === 'today'
                        ? copy.pollingTodayLabel
                        : copy.pollingConcludedLabel}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[14px] font-bold text-white">{copy.pollingDateText}</p>
                <p className="mt-2 flex items-start gap-1.5 text-[11.5px] leading-snug text-slate-300">
                  <ShieldAlert className="mt-px h-3.5 w-3.5 shrink-0 text-[#FFB600]" aria-hidden="true" />
                  <span>{copy.pollingDisclaimer}</span>
                </p>
              </div>
            </div>

            {/* Clear Primary & Secondary Action Hierarchy */}
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
              <a
                href="#concern"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-[6px] bg-[#FF6B00] px-5 py-2.5 text-[15px] font-extrabold text-white shadow-[0_10px_28px_rgba(255,107,0,0.38)] transition-all hover:-translate-y-0.5 hover:bg-[#E05A00] whitespace-nowrap shrink-0 sm:min-h-[52px] sm:px-6 sm:text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageSquarePlus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{content.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <a
                href="#about"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[6px] border border-white/35 bg-[#081735]/50 px-5 py-2.5 text-[15px] font-bold text-white hover:bg-white hover:text-[#081735] transition-colors whitespace-nowrap shrink-0 sm:min-h-[52px] sm:px-6 sm:text-[16px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
              >
                <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{content.hero.tertiaryLink}</span>
              </a>

              <a
                href="#voting"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-1.5 py-2 text-[14px] font-bold text-[#E2E8F0] underline decoration-white/35 underline-offset-4 hover:text-[#FFB600] hover:decoration-[#FFB600] transition-colors whitespace-nowrap shrink-0 sm:text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
              >
                <Vote className="h-4 w-4 shrink-0 text-[#FF8A00]" aria-hidden="true" />
                <span>{content.hero.secondaryCta}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Saffron & Green Alliance Accent Bar */}
      <div
        className="phulkari-band w-full"
        aria-hidden="true"
      />
    </section>
  );
}
