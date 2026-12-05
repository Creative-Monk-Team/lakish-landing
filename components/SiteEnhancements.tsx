'use client';

import { useEffect, useState } from 'react';
import { ArrowUp, Send } from 'lucide-react';
import type { LanguageCode } from '@/lib/content';
import { UI_STRINGS } from '@/lib/ui-strings';

interface SiteEnhancementsProps {
  language: LanguageCode;
  concernCtaLabel: string;
}

/**
 * Site-wide helpers that sit on top of the page:
 * - gentle fade-up of each section as it scrolls into view (skipped for reduced motion)
 * - a sticky "Share Your Concern" bar on phones, hidden while the form itself is on screen
 * - a back-to-top button
 */
export default function SiteEnhancements({ language, concernCtaLabel }: SiteEnhancementsProps) {
  const [pastHero, setPastHero] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const strings = UI_STRINGS[language];

  // Section reveal on scroll.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>('main section:not(#home) > div.mx-auto')
    );
    const viewportBottom = window.innerHeight;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.04 }
    );
    for (const el of targets) {
      // Content already on screen (e.g. after a reload mid-page) stays put.
      if (el.getBoundingClientRect().top < viewportBottom) continue;
      el.classList.add('reveal');
      observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  // Track hero / form / footer visibility for the floating controls.
  useEffect(() => {
    const watch = (selector: string, onChange: (visible: boolean) => void, rootMargin = '0px') => {
      const el = document.querySelector(selector);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => onChange(entry.isIntersecting),
        { rootMargin }
      );
      observer.observe(el);
      return observer;
    };
    const observers = [
      watch('#home', (visible) => setPastHero(!visible), '-80px 0px 0px 0px'),
      watch('#concern', setFormVisible),
      watch('footer', setFooterVisible),
    ];
    const onScroll = () => setShowTop(window.scrollY > 1400);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      observers.forEach((o) => o?.disconnect());
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const showStickyCta = pastHero && !formVisible && !footerVisible;

  return (
    <>
      {/* Mobile sticky concern bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-[#FDBA74]/60 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(8,23,53,0.10)] backdrop-blur transition-transform duration-300 lg:hidden ${
          showStickyCta ? 'translate-y-0' : 'pointer-events-none translate-y-full'
        }`}
        aria-hidden={!showStickyCta}
      >
        <a
          href="#concern"
          tabIndex={showStickyCta ? 0 : -1}
          className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-[4px] bg-[#FF6B00] px-6 py-3 text-[15px] font-extrabold text-white hover:bg-[#E05A00] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>{concernCtaLabel}</span>
        </a>
      </div>

      {/* Back to top */}
      <button
        type="button"
        onClick={() =>
          window.scrollTo({
            top: 0,
            behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          })
        }
        aria-label={strings.backToTop}
        title={strings.backToTop}
        tabIndex={showTop ? 0 : -1}
        className={`fixed right-4 z-30 flex h-12 w-12 items-center justify-center rounded-full bg-[#10245C] text-white shadow-[0_8px_24px_rgba(8,23,53,0.28)] transition-all duration-300 hover:bg-[#19479B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF6B00] lg:right-8 lg:bottom-8 ${
          showStickyCta ? 'bottom-[92px]' : 'bottom-5'
        } ${showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'}`}
      >
        <ArrowUp className="h-5 w-5" aria-hidden="true" />
      </button>
    </>
  );
}
