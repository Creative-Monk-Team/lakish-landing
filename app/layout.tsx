import type { Metadata, Viewport } from 'next';
import {
  Anek_Devanagari,
  Anek_Gurmukhi,
  Anek_Latin,
  Mukta,
  Noto_Sans_Gurmukhi,
  Noto_Sans_Devanagari,
} from 'next/font/google';
import './globals.css';
import FirebaseProvider from '@/components/FirebaseProvider';

const mukta = Mukta({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-mukta',
  display: 'swap',
  preload: true,
});

const notoGurmukhi = Noto_Sans_Gurmukhi({
  subsets: ['gurmukhi'],
  weight: ['400', '600', '700'],
  variable: '--font-gurmukhi',
  display: 'swap',
  preload: false,
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ['devanagari'],
  weight: ['400', '600', '700'],
  variable: '--font-devanagari',
  display: 'swap',
  preload: false,
});

// Display face for headings: Anek has matching Latin, Devanagari and Gurmukhi
// cuts with a width axis, so the three language versions share one voice.
const anekLatin = Anek_Latin({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-display-latin',
  display: 'swap',
  preload: true,
});

const anekDevanagari = Anek_Devanagari({
  subsets: ['devanagari'],
  axes: ['wdth'],
  variable: '--font-display-devanagari',
  display: 'swap',
  preload: false,
});

const anekGurmukhi = Anek_Gurmukhi({
  subsets: ['gurmukhi'],
  axes: ['wdth'],
  variable: '--font-display-gurmukhi',
  display: 'swap',
  preload: false,
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://lakish.net';
const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'false';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#081735',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Lakish — Ward No. 32, Chandigarh | Shiromani Akali Dal & BJP',
  description:
    'Official public information website for Lakish (Joint Candidate — Shiromani Akali Dal & BJP), Ward No. 32 (Sectors 44 & 51), Chandigarh. Read civic priorities, share concerns, and access official voter links.',
  alternates: {
    canonical: '/',
  },
  robots: ALLOW_INDEXING
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
        },
      }
    : {
        index: false,
        follow: false,
      },
  openGraph: {
    title: 'Lakish — Ward No. 32, Chandigarh | Shiromani Akali Dal & BJP',
    description:
      'Public civic information website for Lakish (Joint Candidate — Shiromani Akali Dal & BJP), Ward No. 32 (Sectors 44 & 51), Municipal Corporation Chandigarh.',
    url: `${SITE_URL}/`,
    siteName: 'Lakish — Ward No. 32, Chandigarh',
    type: 'website',
    locale: 'en_IN',
    alternateLocale: ['hi_IN', 'pa_IN'],
    images: [
      {
        url: `${SITE_URL}/images/og-lakish.jpg`,
        width: 1200,
        height: 630,
        alt: 'Lakish — Joint Candidate (Shiromani Akali Dal & BJP) for Ward No. 32, Chandigarh',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lakish — Ward No. 32, Chandigarh | Shiromani Akali Dal & BJP',
    description:
      'Public civic information website for Lakish (Shiromani Akali Dal & BJP), Ward No. 32 (Sectors 44 & 51), Chandigarh.',
    images: [`${SITE_URL}/images/og-lakish.jpg`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${mukta.variable} ${notoGurmukhi.variable} ${notoDevanagari.variable} ${anekLatin.variable} ${anekDevanagari.variable} ${anekGurmukhi.variable} scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#FAF8F3] text-[#0F172A] antialiased selection:bg-[#FF8A00]/25 selection:text-[#081735]"
      >
        <FirebaseProvider>{children}</FirebaseProvider>
      </body>
    </html>
  );
}
