import { getSiteAssetManifest } from '@/lib/assets';
import { SITE_CONTENT } from '@/lib/content';
import LandingPageClient from '@/components/LandingPageClient';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://lakish.net';

function buildStructuredData() {
  const en = SITE_CONTENT.en;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Lakish — Ward No. 32, Chandigarh',
        description: en.footer.aboutSummary,
        inLanguage: ['en-IN', 'hi-IN', 'pa-IN'],
      },
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: 'Lakish — Ward No. 32, Chandigarh | Shiromani Akali Dal & BJP',
        description: en.hero.intro,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/images/og-lakish.jpg`,
          width: 1200,
          height: 630,
        },
        inLanguage: 'en-IN',
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: en.candidateName,
        description: en.about.paragraphs[0],
        affiliation: {
          '@type': 'Organization',
          name: en.partyName,
        },
        homeLocation: {
          '@type': 'Place',
          name: 'Ward No. 32 (Sectors 44 & 51), Chandigarh, India',
        },
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/og-lakish.jpg`,
      },
      {
        '@type': 'FAQPage',
        '@id': `${SITE_URL}/#faq`,
        mainEntity: en.faq.items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default function HomePage() {
  const assets = getSiteAssetManifest();
  const structuredDataJson = JSON.stringify(buildStructuredData()).replace(
    /</g,
    '\\u003c'
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: structuredDataJson }}
      />
      <LandingPageClient assets={assets} />
    </>
  );
}
