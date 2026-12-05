import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F3] px-5 py-16 text-center">
      <div className="w-full max-w-lg rounded-[4px] border-t-4 border-[#FF8A00] bg-white p-8 sm:p-10 border-x border-b border-[#DCE2EA]">
        <p className="text-[14px] font-extrabold tracking-wide text-[#19479B]">
          404 · Ward No. 32, Chandigarh
        </p>
        <h1 className="mt-2 text-[32px] font-extrabold tracking-tight text-[#10245C] sm:text-[38px]">
          Page Not Found
        </h1>
        <p className="mt-4 text-[16px] leading-[1.7] text-[#334155]">
          The page you requested is not available. Return to the main Lakish —
          Ward No. 32, Chandigarh public information website.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-[4px] bg-[#10245C] px-7 py-3 text-[15px] font-extrabold text-white hover:bg-[#19479B] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
