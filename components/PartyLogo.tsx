'use client';

import Image from 'next/image';
import { Scale } from 'lucide-react';

interface PartyLogoProps {
  logoSrc: string | null;
  partyName: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export default function PartyLogo({
  logoSrc,
  partyName,
  size = 'md',
  variant = 'light',
}: PartyLogoProps) {
  const dimensions = {
    sm: {
      box: 'h-12 w-12 lg:h-[54px] lg:w-[54px]',
      imgW: 54,
      imgH: 54,
      icon: 'h-6 w-6 lg:h-7 lg:w-7',
    },
    md: {
      box: 'h-14 w-14 sm:h-16 sm:w-16',
      imgW: 64,
      imgH: 64,
      icon: 'h-7 w-7 sm:h-8 sm:w-8',
    },
    lg: {
      box: 'h-16 w-16 sm:h-[72px] sm:w-[72px]',
      imgW: 72,
      imgH: 72,
      icon: 'h-8 w-8',
    },
  }[size];

  if (logoSrc) {
    return (
      <div
        className={`relative shrink-0 overflow-hidden rounded-[4px] bg-white p-1 border ${
          variant === 'dark'
            ? 'border-[#FFB600]/70'
            : 'border-[#10245C]/20'
        } ${dimensions.box}`}
      >
        <Image
          src={logoSrc}
          alt={partyName}
          width={dimensions.imgW}
          height={dimensions.imgH}
          className="h-full w-full object-contain"
          referrerPolicy="no-referrer"
          priority={size !== 'sm'}
        />
      </div>
    );
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center rounded-[4px] border-2 ${
        variant === 'dark'
          ? 'border-[#FF8A00] bg-[#081735] text-[#FFB600]'
          : 'border-[#10245C] bg-[#10245C] text-[#FFB600]'
      } ${dimensions.box}`}
      aria-label={partyName}
      title={partyName}
    >
      <Scale className={dimensions.icon} strokeWidth={2} aria-hidden="true" />
    </div>
  );
}
