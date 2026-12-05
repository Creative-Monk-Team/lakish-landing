'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Car,
  CloudRain,
  Droplets,
  Route,
  Trash2,
  Trees,
} from 'lucide-react';
import type { SiteContent } from '@/lib/content';

interface WardSectionsProps {
  content: SiteContent;
  heroAvenuePhoto: string;
  sector44Photo: string;
  sector51Photo: string;
  onSelectLocalityForConcern: (localityId: 'sector-44' | 'sector-51') => void;
}

const PRIORITY_ICONS = [Route, CloudRain, Droplets, Trash2, Trees, Car];

export default function WardSections({
  content,
  sector44Photo,
  sector51Photo,
  onSelectLocalityForConcern,
}: WardSectionsProps) {
  const sector44 = content.wardInfo.localities[0];
  const sector51 = content.wardInfo.localities[1];

  return (
    <>
      {/* Ward No. 32 Civic Issues — Clean High-Contrast Solid Deep Navy 2-Column Editorial Section */}
      <section
        id="priorities"
        className="w-full bg-[#081735] text-white border-b-4 border-[#FF8A00] py-14 sm:py-16 lg:py-24 xl:py-[104px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[14px] font-extrabold tracking-wide text-[#FFB600] sm:text-[15px]">
                {content.priorities.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-white leading-[1.14] text-balance">
                {content.priorities.heading}
              </h2>
            </div>
            <p className="max-w-[56ch] text-[16px] leading-[1.7] text-[#E2E8F0] sm:text-[17px]">
              {content.priorities.subheading}
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:mt-12 lg:gap-x-16 lg:gap-y-12">
            {content.priorities.items.map((item, index) => {
              const Icon = PRIORITY_ICONS[index] ?? Route;
              return (
                <li
                  key={item.number}
                  className="flex items-start gap-5 border-b border-white/15 pb-9"
                >
                  <div className="flex flex-col items-center shrink-0 min-w-[48px] pt-0.5">
                    <span
                      className="text-[34px] sm:text-[40px] font-extrabold leading-none tracking-tight tabular-nums text-white/25 select-none"
                      aria-hidden="true"
                    >
                      {item.number}
                    </span>
                    <Icon
                      className="mt-2.5 h-6 w-6 text-[#FFB600]"
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0 max-w-[54ch]">
                    <h3 className="text-[clamp(1.375rem,1.8vw,1.625rem)] font-extrabold leading-[1.28] text-white">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[16px] leading-[1.7] text-[#F1F5F9] sm:text-[17px]">
                      {item.summary}
                    </p>
                    <p className="mt-3 text-[14px] font-bold text-[#FFB600]">
                      {item.scope}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Sector 44 and Sector 51 — Two Separate Spacious Editorial Sections */}
      <div id="ward-info" className="w-full">
        {/* Sector 44: Information on Left, Photograph on Right */}
        {sector44 && (
          <section
            id="sector-44-block"
            className="w-full bg-white py-14 sm:py-16 lg:py-24 xl:py-[104px] border-b border-[#E5E7EB]"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
                {/* Left 7 Cols: Sector 44 Editorial Information */}
                <div className="lg:col-span-7">
                  <p className="text-[14px] font-extrabold tracking-wide text-[#19479B] sm:text-[15px]">
                    {content.wardInfo.kicker} · 01
                  </p>
                  <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-[#10245C] leading-[1.14]">
                    {sector44.name}
                  </h2>
                  <p className="mt-2 text-[16px] font-bold text-[#B45309] sm:text-[17px]">
                    {sector44.subhead}
                  </p>

                  <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-[#334155] sm:text-[17px] lg:text-[18px]">
                    {sector44.overview}
                  </p>

                  <dl className="mt-9 divide-y divide-[#DCE2EA] border-t-2 border-b border-[#10245C]">
                    {sector44.rows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-[190px_1fr] sm:gap-6"
                      >
                        <dt className="text-[14px] font-extrabold text-[#19479B] sm:text-[15px]">
                          {row.label}
                        </dt>
                        <dd className="text-[16px] leading-[1.68] text-[#1E293B] sm:text-[17px]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => onSelectLocalityForConcern('sector-44')}
                      className="inline-flex min-h-[50px] items-center gap-3 rounded-[4px] bg-[#10245C] px-7 py-3 text-[15px] font-extrabold text-white hover:bg-[#19479B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                    >
                      <span>{sector44.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Right 5 Cols: Sector 44 Photograph */}
                <div className="lg:col-span-5 lg:pt-4">
                  <figure>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DCE2EA] bg-[#F3F3F3]">
                      <Image
                        src={sector44Photo}
                        alt={`${sector44.name}, ${content.constituencyShort}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <figcaption className="mt-3.5 text-[14px] font-semibold text-[#475569] sm:text-[15px]">
                      {sector44.name} — {content.constituencyShort}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Sector 51: Photograph on Left, Information on Right */}
        {sector51 && (
          <section
            id="sector-51-block"
            className="w-full bg-[#FAF8F3] py-14 sm:py-16 lg:py-24 xl:py-[104px] border-b border-[#E5E7EB]"
          >
            <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
              <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-16">
                {/* Left 5 Cols: Sector 51 Photograph */}
                <div className="order-2 lg:order-1 lg:col-span-5 lg:pt-4">
                  <figure>
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#CBD5E1] bg-white">
                      <Image
                        src={sector51Photo}
                        alt={`${sector51.name}, ${content.constituencyShort}`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <figcaption className="mt-3.5 text-[14px] font-semibold text-[#475569] sm:text-[15px]">
                      {sector51.name} — {content.constituencyShort}
                    </figcaption>
                  </figure>
                </div>

                {/* Right 7 Cols: Sector 51 Editorial Information */}
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <p className="text-[14px] font-extrabold tracking-wide text-[#19479B] sm:text-[15px]">
                    {content.wardInfo.kicker} · 02
                  </p>
                  <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-[#10245C] leading-[1.14]">
                    {sector51.name}
                  </h2>
                  <p className="mt-2 text-[16px] font-bold text-[#B45309] sm:text-[17px]">
                    {sector51.subhead}
                  </p>

                  <p className="mt-6 max-w-[62ch] text-[16px] leading-[1.72] text-[#334155] sm:text-[17px] lg:text-[18px]">
                    {sector51.overview}
                  </p>

                  <dl className="mt-9 divide-y divide-[#CBD5E1] border-t-2 border-b border-[#19479B]">
                    {sector51.rows.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-1 gap-1.5 py-4.5 sm:grid-cols-[190px_1fr] sm:gap-6"
                      >
                        <dt className="text-[14px] font-extrabold text-[#19479B] sm:text-[15px]">
                          {row.label}
                        </dt>
                        <dd className="text-[16px] leading-[1.68] text-[#1E293B] sm:text-[17px]">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-9">
                    <button
                      type="button"
                      onClick={() => onSelectLocalityForConcern('sector-51')}
                      className="inline-flex min-h-[50px] items-center gap-3 rounded-[4px] bg-[#19479B] px-7 py-3 text-[15px] font-extrabold text-white hover:bg-[#10245C] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                    >
                      <span>{sector51.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
