'use client';

import Image from 'next/image';
import { Briefcase, GraduationCap, Landmark, Scale } from 'lucide-react';
import type { LanguageCode, SiteContent } from '@/lib/content';

interface KnowYourCandidateProps {
  content: SiteContent;
  language: LanguageCode;
  biographyPortrait: string | null;
  parkCivicPhoto: string;
}

const ELECTION_SYMBOL_COPY: Record<
  LanguageCode,
  { kicker: string; name: string }
> = {
  en: { kicker: 'ELECTION SYMBOL', name: 'Balance (Tarazu)' },
  hi: { kicker: 'चुनाव चिह्न', name: 'तराज़ू (Balance)' },
  pa: { kicker: 'ਚੋਣ ਨਿਸ਼ਾਨ', name: 'ਤੱਕੜੀ (Tarazu)' },
};

export function KnowYourCandidateSection({
  content,
  language,
  biographyPortrait,
}: KnowYourCandidateProps) {
  const displayPhoto = biographyPortrait || '/images/candidate-lakish.webp';
  const displayAlt = content.about.portraitCaption;
  const symbolCopy = ELECTION_SYMBOL_COPY[language];

  return (
    /* About Lakish — Spacious 55:45 Editorial Biography & Structured Personal Details */
    <section
      id="about"
      className="bg-white py-14 sm:py-16 lg:py-24 xl:py-[104px] border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-14 xl:gap-20">
          {/* Left 55%: Complete Biography + Readable Information Rows */}
          <div>
            <p className="kicker font-extrabold text-[#C2410C]">
              {content.about.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-[#10245C] leading-[1.14] text-balance">
              {content.candidateName} — {content.constituencyShort}
            </h2>
            <p className="mt-2.5 text-[16px] font-bold text-[#138808] sm:text-[17px]">
              {content.partyName} · {content.about.heading}
            </p>

            {/* Full Biography with Comfortable 60–65ch Reading Measure */}
            <div className="mt-8 max-w-[65ch] space-y-5 text-[16px] leading-[1.72] text-[#334155] sm:text-[17px] lg:text-[18px]">
              <p className="font-medium text-[#0F172A]">
                {content.about.paragraphs[0]}
              </p>
              {content.about.paragraphs.slice(1).map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Clean Structured Personal Information Rows (No Cramped Cards) */}
            <dl className="mt-10 divide-y divide-[#DCE2EA] border-t-2 border-b border-[#FF6B00]">
              {content.about.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[200px_1fr] sm:gap-6"
                >
                  <dt className="text-[14px] font-extrabold text-[#C2410C] sm:text-[15px]">
                    {fact.label}
                  </dt>
                  <dd className="text-[16px] font-semibold leading-[1.6] text-[#0F172A] sm:text-[17px]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#profile-ledger"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[4px] bg-[#FF6B00] px-7 py-3 text-[15px] font-extrabold text-white hover:bg-[#E05A00] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
              >
                {content.profileLedger.heading}
              </a>
              <a
                href="#priorities"
                className="inline-flex min-h-[50px] items-center justify-center rounded-[4px] border-2 border-[#10245C] px-7 py-3 text-[15px] font-extrabold text-[#10245C] hover:bg-[#10245C] hover:text-white transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
              >
                {content.priorities.heading}
              </a>
            </div>
          </div>

          {/* Right 45%: Balanced 1:1 Candidate Portrait Card (img.jpeg) + Election Symbol */}
          <div className="lg:sticky lg:top-28">
            <div className="mx-auto w-full max-w-[460px] space-y-5">
              <figure className="relative overflow-hidden rounded-[4px] border border-[#FDBA74]/60 bg-white p-3.5 sm:p-5">
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#138808]"
                  aria-hidden="true"
                />
                <div className="relative aspect-square w-full overflow-hidden rounded-[4px] bg-white">
                  <Image
                    src={displayPhoto}
                    alt={displayAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-contain"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="mt-4 border-t border-[#E2E8F0] pt-3.5 text-center text-[14px] font-bold text-[#10245C] sm:text-[15px]">
                  {content.about.portraitCaption}
                </figcaption>
              </figure>

              {/* Official Election Symbol — Balance (Tarazu) */}
              <div className="phulkari-texture flex items-center gap-6 overflow-hidden rounded-[8px] bg-[#10245C] px-6 py-5 text-white shadow-[0_14px_34px_rgba(16,36,92,0.22)] sm:px-7 sm:py-6">
                <div
                  className="ml-1 flex h-14 w-14 shrink-0 rotate-45 items-center justify-center rounded-[8px] bg-[#FF6B00] shadow-[0_8px_22px_rgba(255,107,0,0.35)]"
                  aria-hidden="true"
                >
                  <Scale className="h-7 w-7 -rotate-45 text-white" strokeWidth={2} />
                </div>
                <div className="min-w-0">
                  <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#FFB600] sm:text-[13px]">
                    {symbolCopy.kicker}
                  </p>
                  <p className="font-display mt-0.5 text-[24px] font-extrabold tracking-tight text-white sm:text-[28px] leading-tight">
                    {symbolCopy.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProfileHorizontalBandProps {
  content: SiteContent;
}

const PROFILE_ICONS = {
  education: GraduationCap,
  profession: Briefcase,
  public: Landmark,
};

export function ProfileHorizontalBand({ content }: ProfileHorizontalBandProps) {
  return (
    /* Education, Profession & Public Profile — 3 Balanced Columns with Thin Vertical Dividers */
    <section
      id="profile-ledger"
      className="bg-white py-14 sm:py-16 lg:py-24 xl:py-[104px] border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#DCE2EA] pb-7 lg:flex-row lg:items-end">
          <div>
            <p className="kicker font-extrabold text-[#C2410C]">
              {content.profileLedger.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-[#10245C] leading-[1.14] text-balance">
              {content.profileLedger.heading}
            </h2>
          </div>
          <p className="max-w-[54ch] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
            {content.profileLedger.subheading}
          </p>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#DCE2EA] lg:grid-cols-3 lg:divide-y-0 lg:divide-x">
          {content.profileLedger.columns.map((column) => {
            const Icon = PROFILE_ICONS[column.key];
            return (
              <div
                key={column.key}
                className="py-9 first:pt-0 last:pb-0 lg:px-10 lg:py-2 lg:first:pl-0 lg:last:pr-0 xl:px-12"
              >
                <div className="flex items-center gap-3 pb-5 border-b-2 border-[#FF6B00]/30">
                  <Icon
                    className="h-5 w-5 shrink-0 text-[#FF6B00]"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <h3 className="text-[clamp(1.375rem,1.8vw,1.75rem)] font-extrabold tracking-tight text-[#10245C] leading-snug">
                    {column.title}
                  </h3>
                </div>

                <dl className="mt-6 space-y-6">
                  {column.items.map((item) => (
                    <div key={item.label}>
                      <dt className="text-[14px] font-extrabold text-[#C2410C] sm:text-[15px]">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 text-[16px] leading-[1.7] text-[#334155] sm:text-[17px]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
