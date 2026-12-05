'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Calendar,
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

function getDaysUntilPollingIST(): { days: number; status: 'upcoming' | 'today' | 'passed' } {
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
    wardBadge: string;
    sectorsText: string;
    allianceText: string;
    pollingLabel: string;
    pollingDateText: string;
    pollingDisclaimer: string;
    daysToGoLabel: string;
    pollingTodayLabel: string;
    pollingConcludedLabel: string;
    knowCandidateCta: string;
    electionInfoCta: string;
  }
> = {
  en: {
    electionKicker: 'CHANDIGARH MUNICIPAL CORPORATION ELECTION 2026',
    wardBadge: 'Ward No. 32',
    sectorsText: 'Sector 44 & Sector 51, Chandigarh',
    allianceText: 'Joint Candidate · Shiromani Akali Dal & BJP',
    pollingLabel: 'POLLING DAY',
    pollingDateText: 'Wednesday, 23 December 2026',
    pollingDisclaimer: 'Confirm with the official State Election Commission notice',
    daysToGoLabel: 'days to go',
    pollingTodayLabel: 'Polling Day Today',
    pollingConcludedLabel: 'Polling Completed',
    knowCandidateCta: 'Know Your Candidate',
    electionInfoCta: 'Election Information',
  },
  hi: {
    electionKicker: 'चंडीगढ़ नगर निगम चुनाव 2026',
    wardBadge: 'वार्ड नं. 32',
    sectorsText: 'सेक्टर 44 एवं सेक्टर 51, चंडीगढ़',
    allianceText: 'संयुक्त उम्मीदवार · शिरोमणि अकाली दल एवं भाजपा',
    pollingLabel: 'मतदान दिवस',
    pollingDateText: 'बुधवार, 23 दिसंबर 2026',
    pollingDisclaimer: 'आधिकारिक राज्य चुनाव आयोग की अधिसूचना से पुष्टि करें',
    daysToGoLabel: 'दिन शेष',
    pollingTodayLabel: 'आज मतदान दिवस',
    pollingConcludedLabel: 'मतदान संपन्न',
    knowCandidateCta: 'उम्मीदवार को जानें',
    electionInfoCta: 'चुनाव जानकारी',
  },
  pa: {
    electionKicker: 'ਚੰਡੀਗੜ੍ਹ ਨਗਰ ਨਿਗਮ ਚੋਣਾਂ 2026',
    wardBadge: 'ਵਾਰਡ ਨੰ. 32',
    sectorsText: 'ਸੈਕਟਰ 44 ਅਤੇ ਸੈਕਟਰ 51, ਚੰਡੀਗੜ੍ਹ',
    allianceText: 'ਸਾਂਝੇ ਉਮੀਦਵਾਰ · ਸ਼੍ਰੋਮਣੀ ਅਕਾਲੀ ਦਲ ਅਤੇ ਭਾਜਪਾ',
    pollingLabel: 'ਵੋਟਿੰਗ ਦਿਨ',
    pollingDateText: 'ਬੁੱਧਵਾਰ, 23 ਦਸੰਬਰ 2026',
    pollingDisclaimer: 'ਅਧਿਕਾਰਤ ਰਾਜ ਚੋਣ ਕਮਿਸ਼ਨ ਦੇ ਨੋਟਿਸ ਨਾਲ ਪੁਸ਼ਟੀ ਕਰੋ',
    daysToGoLabel: 'ਦਿਨ ਬਾਕੀ',
    pollingTodayLabel: 'ਅੱਜ ਵੋਟਿੰਗ ਦਿਨ',
    pollingConcludedLabel: 'ਵੋਟਿੰਗ ਮੁਕੰਮਲ',
    knowCandidateCta: 'ਉਮੀਦਵਾਰ ਬਾਰੇ ਜਾਣੋ',
    electionInfoCta: 'ਚੋਣ ਜਾਣਕਾਰੀ',
  },
};

export default function HeroSection({
  content,
  language,
  heroPortrait,
  heroMobilePortrait,
  heroAvenuePhoto,
}: HeroSectionProps) {
  const desktopBanner =
    heroPortrait || '/images/hero-desktop.webp' || heroAvenuePhoto;
  const mobileBanner =
    heroMobilePortrait || '/images/hero-mobile.webp' || desktopBanner;

  const copy = HERO_LOCALE_COPY[language];
  const countdown = getDaysUntilPollingIST();

  return (
    <section id="home" className="relative bg-[#081735]">
      {/* Full-Viewport (100vh) Full-Bleed Background Hero Banner across Mobile, Tablet, and Desktop */}
      <div className="relative flex min-h-[calc(100svh-76px)] w-full items-center overflow-hidden bg-[#081735] lg:min-h-[calc(100svh-132px)]">
        <div className="absolute inset-0 h-full w-full bg-[#081735]">
          <picture className="block h-full w-full bg-[#081735]">
            <source
              media="(min-width: 1024px)"
              srcSet={desktopBanner}
              type="image/webp"
            />
            <img
              src={mobileBanner}
              alt={content.hero.portraitCaption}
              width={887}
              height={1774}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center lg:object-[76%_top] xl:object-right-top"
            />
          </picture>
          {/* Mobile & Tablet subtle left-to-right readability veil over mb-img background */}
          <div
            className="lg:hidden absolute inset-0 bg-gradient-to-r from-[#081735]/85 via-[#081735]/60 to-[#081735]/20 pointer-events-none"
            aria-hidden="true"
          />
          {/* Subtle left-side readability guard on medium-large desktop screens without darkening Lakish's face */}
          <div
            className="hidden lg:block xl:hidden absolute inset-0 bg-gradient-to-r from-[#081735]/90 via-[#081735]/55 via-48% to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </div>

        {/* Hero Content Overlay — Fits Cleanly Inside 100vh on Mobile and Desktop */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center px-5 py-7 sm:px-8 sm:py-10 md:px-10 lg:min-h-[calc(100svh-132px)] lg:px-16 lg:py-12 xl:px-20 xl:py-14">
          <div className="w-full max-w-[600px] text-white">
            {/* Election Kicker */}
            <p className="text-[11px] font-extrabold tracking-[0.14em] text-[#FF9D2E] sm:text-[13px]">
              {copy.electionKicker}
            </p>

            {/* Candidate Name Heading */}
            <h1 className="mt-2 text-[clamp(2.75rem,8vw,5rem)] font-extrabold tracking-tight text-white leading-[1.02] sm:mt-3">
              {content.hero.headline}
            </h1>

            {/* Ward Badge & Sectors Line */}
            <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-5 sm:gap-x-4">
              <span className="inline-flex items-center rounded-[4px] bg-[#FF8A00] px-3.5 py-1 text-[14px] font-extrabold text-[#081735] sm:px-4 sm:py-1.5 sm:text-[16px]">
                {copy.wardBadge}
              </span>
              <span className="text-[16px] font-bold text-white sm:text-[22px] leading-snug">
                {copy.sectorsText}
              </span>
            </div>

            {/* Joint Candidate Official Party Logos Row */}
            <div className="mt-3.5 flex flex-wrap items-center gap-3 sm:mt-5 sm:gap-3.5">
              <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-1 border border-white/30 sm:h-[54px] sm:w-[54px]">
                  <Image
                    src="/images/sad-logo.webp"
                    alt="Shiromani Akali Dal logo"
                    width={54}
                    height={54}
                    className="h-full w-full object-contain"
                    referrerPolicy="no-referrer"
                    priority
                  />
                </span>
                <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-1 border border-white/30 sm:h-[54px] sm:w-[54px]">
                  <Image
                    src="/images/bjp-logo.webp"
                    alt="Bharatiya Janata Party logo"
                    width={54}
                    height={54}
                    className="h-full w-full object-contain"
                    referrerPolicy="no-referrer"
                    priority
                  />
                </span>
              </div>
              <p className="text-[14px] font-semibold text-[#E2E8F0] sm:text-[17px]">
                {copy.allianceText}
              </p>
            </div>

            {/* Polling Day & Dynamic IST Countdown Card */}
            <div className="mt-4 rounded-[4px] border border-white/20 bg-[#0A1D4D]/80 px-3.5 py-3.5 sm:mt-6 sm:px-5 sm:py-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="flex items-start gap-3 min-w-0 sm:gap-3.5">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] bg-[#FF8A00] text-[#081735] sm:h-11 sm:w-11">
                    <Calendar className="h-4.5 w-4.5 sm:h-5 sm:w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold tracking-[0.14em] text-[#CBD5E1] sm:text-[11px]">
                      {copy.pollingLabel}
                    </p>
                    <p className="mt-0.5 text-[17px] font-extrabold text-white sm:text-[22px] leading-snug">
                      {copy.pollingDateText}
                    </p>
                    <p className="mt-1 flex items-start gap-1.5 text-[11px] leading-snug text-[#CBD5E1] sm:mt-1.5 sm:text-[13px]">
                      <ShieldAlert
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF8A00]"
                        aria-hidden="true"
                      />
                      <span>{copy.pollingDisclaimer}</span>
                    </p>
                  </div>
                </div>

                {/* Dynamic IST Countdown Block */}
                <div
                  suppressHydrationWarning
                  className="flex shrink-0 items-baseline gap-2 border-t border-white/15 pt-2.5 sm:flex-col sm:items-center sm:justify-center sm:border-t-0 sm:border-l sm:pl-5 sm:pt-0 sm:text-center"
                >
                  {countdown.status === 'upcoming' ? (
                    <>
                      <span
                        suppressHydrationWarning
                        className="text-[28px] font-extrabold leading-none tabular-nums text-[#FF8A00] sm:text-[38px]"
                      >
                        {countdown.days}
                      </span>
                      <span className="text-[12px] font-bold text-[#E2E8F0] whitespace-nowrap sm:text-[13px]">
                        {copy.daysToGoLabel}
                      </span>
                    </>
                  ) : (
                    <span
                      suppressHydrationWarning
                      className="text-[13px] font-extrabold text-[#FFB600] whitespace-nowrap sm:text-[14px]"
                    >
                      {countdown.status === 'today'
                        ? copy.pollingTodayLabel
                        : copy.pollingConcludedLabel}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Hero Action Buttons (4px roundness) */}
            <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-6 sm:gap-3.5">
              <a
                href="#about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[#FF8A00] px-4 py-2.5 text-[14px] font-extrabold text-[#081735] hover:bg-[#FFB600] transition-colors whitespace-nowrap shrink-0 sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.knowCandidateCta}</span>
              </a>

              <a
                href="#voting"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-white/40 bg-[#081735]/45 px-4 py-2.5 text-[14px] font-bold text-white hover:bg-white hover:text-[#081735] transition-colors whitespace-nowrap shrink-0 sm:min-h-[48px] sm:px-6 sm:py-3 sm:text-[15px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
              >
                <Vote className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.electionInfoCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
