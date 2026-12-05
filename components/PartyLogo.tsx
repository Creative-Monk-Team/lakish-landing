'use client';

import Image from 'next/image';
import { Scale } from 'lucide-react';

interface PartyLogoProps {
  logoSrc: string | null;
  bjpLogoSrc?: string | null;
  partyName: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export default function PartyLogo({
  logoSrc,
  bjpLogoSrc,
  partyName,
  size = 'md',
  variant = 'light',
}: PartyLogoProps) {
  const dimensions = {
    sm: {
      circle: 'h-9 w-9 sm:h-10 sm:w-10 lg:h-[42px] lg:w-[42px]',
      imgW: 42,
      imgH: 42,
      gap: 'gap-1 sm:gap-1.5',
      pad: 'px-1.5 py-1',
      icon: 'h-5 w-5',
    },
    md: {
      circle: 'h-12 w-12 sm:h-13 sm:w-13',
      imgW: 52,
      imgH: 52,
      gap: 'gap-2',
      pad: 'px-2 py-1.5',
      icon: 'h-6 w-6 sm:h-7 sm:w-7',
    },
    lg: {
      circle: 'h-14 w-14 sm:h-16 sm:w-16',
      imgW: 64,
      imgH: 64,
      gap: 'gap-2.5',
      pad: 'px-2.5 py-2',
      icon: 'h-7 w-7',
    },
  }[size];

  const hasSad = Boolean(logoSrc);
  const hasBjp = Boolean(bjpLogoSrc);

  if (hasSad || hasBjp) {
    return (
      <div
        className={`relative inline-flex shrink-0 items-center ${dimensions.gap} rounded-[6px] ${dimensions.pad} bg-white border shadow-xs ${
          variant === 'dark'
            ? 'border-[#FF6B00]/80 ring-1 ring-[#138808]/40'
            : 'border-[#FF6B00]/45 ring-1 ring-[#138808]/20'
        }`}
        aria-label={partyName}
      >
        {/* Top dual saffron & green BJP-SAD alliance hairline */}
        <span
          className="absolute inset-x-0 top-0 h-[2.5px] rounded-t-[5px] bg-gradient-to-r from-[#FF6B00] via-[#FF8A00] to-[#138808]"
          aria-hidden="true"
        />

        {logoSrc && (
          <span
            className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-[#10245C]/15 ${dimensions.circle}`}
          >
            <Image
              src={logoSrc}
              alt="Shiromani Akali Dal logo"
              width={dimensions.imgW}
              height={dimensions.imgH}
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
              priority={size !== 'sm'}
            />
          </span>
        )}

        {hasSad && hasBjp && (
          <span
            className="h-6 w-[1.5px] shrink-0 bg-gradient-to-b from-[#FF6B00] to-[#138808] opacity-75"
            aria-hidden="true"
          />
        )}

        {bjpLogoSrc && (
          <span
            className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-[#FF6B00]/45 ${dimensions.circle}`}
          >
            <Image
              src={bjpLogoSrc}
              alt="Bharatiya Janata Party logo"
              width={dimensions.imgW}
              height={dimensions.imgH}
              className="h-full w-full object-contain"
              referrerPolicy="no-referrer"
              priority={size !== 'sm'}
            />
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-[6px] border-2 ${
        variant === 'dark'
          ? 'border-[#FF6B00] bg-[#081735] text-[#FFB600]'
          : 'border-[#10245C] bg-[#10245C] text-[#FFB600]'
      } ${dimensions.circle}`}
      aria-label={partyName}
      title={partyName}
    >
      <Scale className={dimensions.icon} strokeWidth={2} aria-hidden="true" />
    </div>
  );
}
