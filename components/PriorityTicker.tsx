import type { SiteContent } from '@/lib/content';

interface PriorityTickerProps {
  content: SiteContent;
}

/** Saffron band under the hero that scrolls the ward's civic priorities. */
export default function PriorityTicker({ content }: PriorityTickerProps) {
  const items = content.priorities.items.map((item) => item.title);
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((title) => (
        <li key={title} className="flex items-center whitespace-nowrap">
          <a
            href="#priorities"
            tabIndex={hidden ? -1 : undefined}
            className="font-display px-5 text-[15px] font-bold text-[#081735] hover:underline focus-visible:underline sm:text-[17px]"
          >
            {title}
          </a>
          <span className="h-2 w-2 rotate-45 bg-[#081735]/70" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <nav
      aria-label={content.priorities.heading}
      className="ticker relative overflow-hidden border-b border-[#081735]/10 bg-[#FFB600] py-3"
    >
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#FFB600] to-transparent" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#FFB600] to-transparent" aria-hidden="true" />
    </nav>
  );
}
