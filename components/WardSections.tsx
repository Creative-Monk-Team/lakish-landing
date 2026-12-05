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
        className="relative w-full bg-[#081735] text-white py-14 sm:py-16 lg:py-24 xl:py-[104px]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-5 border-b border-white/20 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-[14px] font-extrabold tracking-wide text-[#FF8A00] sm:text-[15px]">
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
                      className="mt-2.5 h-6 w-6 text-[#FF8A00]"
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
                    <p className="mt-3 text-[14px] font-bold text-[#4ADE80]">
                      {item.scope}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
        <div
          className="absolute inset-x-0 bottom-0 h-[4px] bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#138808]"
          aria-hidden="true"
        />
      </section>
    </>
  );
}
