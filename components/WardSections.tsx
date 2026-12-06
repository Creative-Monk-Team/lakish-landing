'use client';

import {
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
}

const PRIORITY_ICONS = [Route, CloudRain, Droplets, Trash2, Trees, Car];

export default function WardSections({ content }: WardSectionsProps) {
  return (
    <>
      {/* Ward No. 32 Civic Issues — Clean High-Contrast Solid Deep Navy 2-Column Editorial Section */}
      <section
        id="priorities"
        className="phulkari-texture relative w-full bg-[#081735] text-white py-14 sm:py-16 lg:py-24 xl:py-[104px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="kicker font-extrabold text-[#FF8A00]">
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

          <ol className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-12 xl:grid-cols-3">
            {content.priorities.items.map((item, index) => {
              const Icon = PRIORITY_ICONS[index] ?? Route;
              return (
                <li
                  key={item.number}
                  className="group relative flex flex-col overflow-hidden rounded-[10px] border border-white/12 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF8A00]/60 hover:bg-white/[0.07] sm:p-7"
                >
                  <span
                    className="numeral-outline font-display font-condensed pointer-events-none absolute -top-3 right-3 select-none text-[96px] font-extrabold leading-none tabular-nums transition-colors duration-300 group-hover:[-webkit-text-stroke-color:#FF8A00]"
                    aria-hidden="true"
                  >
                    {item.number}
                  </span>
                  <span
                    className="relative flex h-12 w-12 rotate-45 items-center justify-center rounded-[8px] bg-[#FF6B00] shadow-[0_8px_22px_rgba(255,107,0,0.3)]"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6 -rotate-45 text-white" strokeWidth={2} />
                  </span>
                  <h3 className="relative mt-6 pr-10 text-[clamp(1.375rem,1.8vw,1.6rem)] font-extrabold leading-[1.2] text-white">
                    {item.title}
                  </h3>
                  <p className="relative mt-3 text-[16px] leading-[1.68] text-[#E2E8F0]">
                    {item.summary}
                  </p>
                  <p className="relative mt-auto flex items-center gap-2 pt-5 text-[13.5px] font-bold text-[#4ADE80]">
                    <span className="h-1.5 w-1.5 rotate-45 bg-[#4ADE80]" aria-hidden="true" />
                    {item.scope}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 phulkari-band"
          aria-hidden="true"
        />
      </section>
    </>
  );
}
