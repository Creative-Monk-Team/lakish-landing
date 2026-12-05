'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Building2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Map,
  MapPin,
  X,
} from 'lucide-react';
import type { LanguageCode, PublicUpdateItem, SiteContent } from '@/lib/content';
import { UI_STRINGS } from '@/lib/ui-strings';

interface PublicUpdatesThreeColSectionProps {
  content: SiteContent;
  language: LanguageCode;
  updateImages: Record<string, string>;
  onSelectLocalityForConcern?: (localityId: 'sector-44' | 'sector-51') => void;
}

export default function PublicUpdatesThreeColSection({
  content,
  language,
  updateImages,
  onSelectLocalityForConcern,
}: PublicUpdatesThreeColSectionProps) {
  const [selectedUpdate, setSelectedUpdate] = useState<PublicUpdateItem | null>(
    null
  );
  const closeModalBtnRef = useRef<HTMLButtonElement | null>(null);
  const scrollTrackRef = useRef<HTMLDivElement | null>(null);

  function scrollCards(direction: 'left' | 'right') {
    const el = scrollTrackRef.current;
    if (!el) return;
    const distance = Math.max(300, Math.round(el.clientWidth * 0.8));
    el.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  }

  useEffect(() => {
    if (!selectedUpdate) return;
    closeModalBtnRef.current?.focus();
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setSelectedUpdate(null);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedUpdate]);

  return (
    <>
      {/* 1. Public Updates & Civic Bulletins — Horizontal Scrollable Cards */}
      <section
        id="updates"
        className="w-full bg-[#FFF9F3] py-14 sm:py-16 lg:py-24 xl:py-[104px] border-b border-[#E5E7EB]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-5 border-b border-[#FDBA74]/60 pb-7 lg:flex-row lg:items-end">
            <div>
              <p className="text-[14px] font-extrabold tracking-wide text-[#C2410C] sm:text-[15px]">
                {content.updates.editionLabel} · {content.updates.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-[#10245C] leading-[1.14] text-balance">
                {content.updates.heading}
              </h2>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:items-center lg:gap-6">
              <p className="max-w-[50ch] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
                {content.updates.subheading}
              </p>
              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollCards('left')}
                  aria-label="Scroll updates left"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#10245C]/30 bg-white text-[#10245C] hover:bg-[#10245C] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCards('right')}
                  aria-label="Scroll updates right"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-[#10245C]/30 bg-white text-[#10245C] hover:bg-[#10245C] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={scrollTrackRef}
            className="mt-9 flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 lg:mt-11 lg:gap-7"
          >
            {content.updates.items.map((item) => {
              const thumb = updateImages[item.imageKey];
              return (
                <article
                  key={item.id}
                  className="flex w-[84vw] max-w-[380px] shrink-0 snap-start flex-col overflow-hidden rounded-[4px] border border-[#CBD5E1] bg-white sm:w-[370px] lg:w-[410px]"
                >
                  {thumb && (
                    <button
                      type="button"
                      onClick={() => setSelectedUpdate(item)}
                      aria-label={item.headline}
                      className="group relative block aspect-[16/10] w-full overflow-hidden border-b border-[#DCE2EA] bg-[#10245C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                    >
                      <Image
                        src={thumb}
                        alt={item.headline}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 84vw, 410px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </button>
                  )}

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-[13px] font-extrabold text-[#19479B] sm:text-[14px]">
                      <span>{item.date}</span>
                      <span className="mx-2 text-[#94A3B8]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#B45309]">{item.categoryLabel}</span>
                    </p>

                    <h3 className="mt-2.5 text-[20px] font-extrabold leading-[1.3] text-[#10245C] sm:text-[21px]">
                      <button
                        type="button"
                        onClick={() => setSelectedUpdate(item)}
                        className="text-left hover:text-[#19479B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                      >
                        {item.headline}
                      </button>
                    </h3>

                    <p className="mt-3 flex-1 text-[15px] leading-[1.68] text-[#334155] sm:text-[16px]">
                      {item.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                      <button
                        type="button"
                        onClick={() => setSelectedUpdate(item)}
                        className="inline-flex min-h-[40px] items-center gap-2 text-[14px] font-extrabold text-[#10245C] underline underline-offset-4 decoration-2 decoration-[#FF8A00] hover:text-[#19479B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                      >
                        <span>{content.updates.readFullLabel}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="text-[13px] text-[#64748B]">
                        {item.sourceNote}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Know Your Ward — Ward No. 32: Sector 44 & Sector 51 */}
      <section
        id="ward-info"
        className="relative w-full bg-[#10245C] text-white py-14 sm:py-16 lg:py-24"
      >
        <div
          className="absolute inset-x-0 top-0 h-[4px] bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#138808]"
          aria-hidden="true"
        />
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          {/* Header */}
          <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[14px] font-extrabold tracking-wide text-[#FF8A00] sm:text-[15px]">
                {content.wardInfo.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-white leading-[1.14] text-balance">
                {content.wardInfo.heading}
              </h2>
            </div>
            <p className="max-w-[58ch] text-[16px] leading-[1.7] text-[#E2E8F0] sm:text-[17px]">
              {content.wardInfo.subheading}
            </p>
          </div>

          {/* Sector 44 & Sector 51 Verified Information Guides */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {content.wardInfo.localities.map((locality) => (
              <div
                key={locality.id}
                className="relative flex flex-col overflow-hidden rounded-[6px] border border-[#FDBA74]/50 bg-white text-[#0F172A] shadow-sm"
              >
                <div
                  className="h-[3px] w-full bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#138808]"
                  aria-hidden="true"
                />

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5 sm:px-8">
                  <div>
                    <p className="text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#C2410C]">
                      {locality.sectorLabel}
                    </p>
                    <h3 className="mt-0.5 text-[36px] font-extrabold leading-none tracking-tight tabular-nums text-[#10245C] sm:text-[42px]">
                      {locality.sectorNumber}
                    </h3>
                  </div>

                  <a
                    href={locality.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-[4px] border border-[#10245C]/25 bg-[#FFF9F3] px-4 py-2 text-[13.5px] font-extrabold text-[#10245C] hover:border-[#FF6B00] hover:bg-[#FF6B00] hover:text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                  >
                    <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{locality.mapLabel}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Live map of the sector (no API key needed; loads only when scrolled near) */}
                <div className="relative h-[240px] w-full bg-[#EEF2F7] sm:h-[280px]">
                  <iframe
                    src={`https://maps.google.com/maps?q=${encodeURIComponent(locality.name)}&z=15&output=embed&hl=${language}`}
                    title={UI_STRINGS[language].sectorMapTitle(locality.sectorNumber)}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 h-full w-full border-0"
                  />
                </div>

                {locality.rows.length > 0 && (
                <dl className="flex-1 divide-y divide-[#E2E8F0] px-6 sm:px-8">
                  {locality.rows.map((row) => (
                    <div key={row.label} className="py-4">
                      <dt className="text-[15px] font-extrabold text-[#10245C] sm:text-[16px]">
                        {row.label}
                      </dt>
                      <dd className="mt-1 text-[15px] leading-[1.6] text-[#475569]">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                )}

                <div className="mt-auto border-t border-[#E2E8F0] bg-[#FFF9F3] px-6 py-4 sm:px-8">
                  <button
                    type="button"
                    onClick={() => onSelectLocalityForConcern?.(locality.id)}
                    className="inline-flex items-center gap-2 text-[14.5px] font-extrabold text-[#C2410C] hover:text-[#138808] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                  >
                    <span>{locality.tellUsLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Ward Boundary Map & Official Civic Resources */}
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            <div className="flex items-start gap-4 rounded-[6px] border border-white/15 bg-[#081735] p-6 sm:p-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-[#FF6B00]/15 text-[#FF8A00]">
                <Map className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-[18px] font-extrabold text-white sm:text-[19px]">
                  {content.wardInfo.boundaryMapTitle}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.68] text-[#CBD5E1] sm:text-[16px]">
                  {content.wardInfo.boundaryMapBody}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 rounded-[6px] border border-white/15 bg-[#081735] p-6 sm:p-7">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-[#138808]/20 text-[#4ADE80]">
                <Building2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[13px] font-extrabold tracking-wide text-[#4ADE80]">
                  {content.wardInfo.officialResourcesTitle}
                </p>
                <a
                  href={content.wardInfo.officialResourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 text-[18px] font-extrabold text-white hover:text-[#FFB600] transition-colors sm:text-[19px]"
                >
                  <span>{content.wardInfo.officialResourceName}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
                <p className="mt-1.5 text-[15px] leading-[1.68] text-[#CBD5E1] sm:text-[16px]">
                  {content.wardInfo.officialResourceDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accessible Full Notice Reading Modal */}
      {selectedUpdate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="update-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081735]/85 p-5"
          onClick={() => setSelectedUpdate(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border-t-4 border-[#FF8A00] bg-white p-6 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCE2EA] pb-5">
              <div>
                <p className="text-[14px] font-extrabold text-[#19479B]">
                  {selectedUpdate.categoryLabel} · {selectedUpdate.date}
                </p>
                <h3
                  id="update-modal-title"
                  className="mt-2 text-[24px] font-extrabold leading-snug text-[#10245C] sm:text-[26px]"
                >
                  {selectedUpdate.headline}
                </h3>
              </div>
              <button
                ref={closeModalBtnRef}
                type="button"
                onClick={() => setSelectedUpdate(null)}
                aria-label={content.updates.closeLabel}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] border border-[#CBD5E1] text-[#10245C] hover:bg-[#F3F3F3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-5 text-[16px] leading-[1.72] text-[#1E293B] sm:text-[17px]">
              {selectedUpdate.body.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCE2EA] pt-5">
              <p className="text-[14px] font-medium text-[#475569]">
                {selectedUpdate.sourceNote}
              </p>
              <button
                type="button"
                onClick={() => setSelectedUpdate(null)}
                className="min-h-[44px] rounded-[4px] bg-[#10245C] px-6 py-2.5 text-[14px] font-extrabold text-white hover:bg-[#19479B] transition-colors"
              >
                {content.updates.closeLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
