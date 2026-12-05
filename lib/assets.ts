import fs from 'node:fs';
import path from 'node:path';

export interface GalleryPhotoAsset {
  src: string;
  filename: string;
  alt: string;
  captionEn: string;
  captionPa: string;
  captionHi: string;
  localityTag: string;
}

export interface VideoAsset {
  src: string;
  filename: string;
  title: string;
}

export interface SiteAssetManifest {
  partyLogo: string | null;
  bjpLogo: string | null;
  heroPortrait: string | null;
  heroMobilePortrait: string | null;
  biographyPortrait: string | null;
  wardPhotos: {
    heroAvenue: string;
    sector44: string;
    sector51: string;
    parkCivic: string;
    wardStreet: string;
  };
  galleryPhotos: GalleryPhotoAsset[];
  videos: VideoAsset[];
  updateImages: Record<string, string>;
}

const IMAGE_EXTENSIONS = ['.avif', '.webp', '.png', '.jpg', '.jpeg'];
const VIDEO_EXTENSIONS = ['.mp4', '.webm'];

function findFirstExistingAsset(relativeBasePaths: string[]): string | null {
  const publicDir = path.join(process.cwd(), 'public');
  for (const relBase of relativeBasePaths) {
    const hasExt = IMAGE_EXTENSIONS.some((ext) =>
      relBase.toLowerCase().endsWith(ext)
    );
    if (hasExt) {
      const fullPath = path.join(publicDir, relBase);
      if (fs.existsSync(fullPath)) {
        return `/${relBase.replace(/^\/+/, '')}`;
      }
    } else {
      for (const ext of IMAGE_EXTENSIONS) {
        const candidate = `${relBase}${ext}`;
        const fullPath = path.join(publicDir, candidate);
        if (fs.existsSync(fullPath)) {
          return `/${candidate.replace(/^\/+/, '')}`;
        }
      }
    }
  }
  return null;
}

const CHANDIGARH_CIVIC_GALLERY: GalleryPhotoAsset[] = [
  {
    src: '/images/ward/sector-44.webp',
    filename: 'sector-44.webp',
    alt: 'Sector 44 Chandigarh market courtyard and pedestrian walkway',
    captionEn: 'Sector 44 Market Courtyard & Pedestrian Walkways, Chandigarh',
    captionPa: 'ਸੈਕਟਰ 44 ਮਾਰਕੀਟ ਅਤੇ ਪੈਦਲ ਰਸਤੇ, ਚੰਡੀਗੜ੍ਹ',
    captionHi: 'सेक्टर 44 बाज़ार परिसर एवं पैदल मार्ग, चंडीगढ़',
    localityTag: 'Sector 44',
  },
  {
    src: '/images/ward/sector-51.webp',
    filename: 'sector-51.webp',
    alt: 'Sector 51 Chandigarh cooperative housing societies and green park',
    captionEn: 'Sector 51 Cooperative Housing Societies & Neighbourhood Park',
    captionPa: 'ਸੈਕਟਰ 51 ਕੋਆਪਰੇਟਿਵ ਹਾਊਸਿੰਗ ਸੁਸਾਇਟੀਆਂ ਅਤੇ ਮੁਹੱਲਾ ਪਾਰਕ',
    captionHi: 'सेक्टर 51 कोऑपरेटिव हाउसिंग सोसाइटियाँ एवं पार्क',
    localityTag: 'Sector 51',
  },
  {
    src: '/images/ward/park-civic.webp',
    filename: 'park-civic.webp',
    alt: 'Chandigarh sector park morning walking track and LED streetlights',
    captionEn: 'Morning Walking Track, Seating & LED Streetlighting in Ward No. 32',
    captionPa: 'ਵਾਰਡ ਨੰ. 32 ਵਿੱਚ ਸੈਰ ਟਰੈਕ, ਬੈਂਚ ਅਤੇ LED ਸਟ੍ਰੀਟ ਲਾਈਟਾਂ',
    captionHi: 'वार्ड नं. 32 में मॉर्निंग वॉकिंग ट्रैक, बेंच व LED स्ट्रीट लाइट',
    localityTag: 'Ward No. 32',
  },
  {
    src: '/images/ward/ward-street.webp',
    filename: 'ward-street.webp',
    alt: 'Clean residential internal road with tree shade in Chandigarh',
    captionEn: 'Internal Residential Avenue & Roadside Curbs, Ward No. 32',
    captionPa: 'ਅੰਦਰੂਨੀ ਰਿਹਾਇਸ਼ੀ ਸੜਕ ਅਤੇ ਹਰਿਆਲੀ, ਵਾਰਡ ਨੰ. 32',
    captionHi: 'आंतरिक आवासीय सड़क एवं हरित क्षेत्र, वार्ड नं. 32',
    localityTag: 'Sector 44 & 51',
  },
  {
    src: '/images/ward/hero-avenue.webp',
    filename: 'hero-avenue.webp',
    alt: 'Golden hour tree-lined boulevard in Chandigarh',
    captionEn: 'Chandigarh Tree-Lined Civic Boulevard at Dawn',
    captionPa: 'ਚੰਡੀਗੜ੍ਹ ਦੀ ਸਵੇਰ ਦੀ ਹਰਿਆਲੀ ਭਰੀ ਮੁੱਖ ਸੜਕ',
    captionHi: 'चंडीगढ़ का हरित मार्ग — प्रभात दृश्य',
    localityTag: 'Chandigarh',
  },
];

function listGalleryPhotos(): GalleryPhotoAsset[] {
  const galleryDir = path.join(process.cwd(), 'public', 'images', 'gallery');
  const uploaded: GalleryPhotoAsset[] = [];

  if (fs.existsSync(galleryDir)) {
    try {
      const entries = fs.readdirSync(galleryDir, { withFileTypes: true });
      for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
        if (!entry.isFile()) continue;
        const ext = path.extname(entry.name).toLowerCase();
        if (!IMAGE_EXTENSIONS.includes(ext)) continue;
        const cleanLabel = entry.name
          .replace(/\.[^.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
        uploaded.push({
          src: `/images/gallery/${entry.name}`,
          filename: entry.name,
          alt: `${cleanLabel} — Ward No. 32, Chandigarh`,
          captionEn: `${cleanLabel} — Ward No. 32, Chandigarh`,
          captionPa: `${cleanLabel} — ਵਾਰਡ ਨੰ. 32, ਚੰਡੀਗੜ੍ਹ`,
          captionHi: `${cleanLabel} — वार्ड नं. 32, चंडीगढ़`,
          localityTag: 'Ward No. 32',
        });
      }
    } catch {
      // Ignore read errors
    }
  }

  return uploaded.length > 0
    ? [...uploaded, ...CHANDIGARH_CIVIC_GALLERY]
    : CHANDIGARH_CIVIC_GALLERY;
}

function listVideos(): VideoAsset[] {
  const videosDir = path.join(process.cwd(), 'public', 'videos');
  if (!fs.existsSync(videosDir)) return [];

  try {
    const entries = fs.readdirSync(videosDir, { withFileTypes: true });
    return entries
      .filter((entry) => {
        if (!entry.isFile()) return false;
        const ext = path.extname(entry.name).toLowerCase();
        return VIDEO_EXTENSIONS.includes(ext);
      })
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((entry) => ({
        src: `/videos/${entry.name}`,
        filename: entry.name,
        title: entry.name
          .replace(/\.[^.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase()),
      }));
  } catch {
    return [];
  }
}

function listUpdateImages(): Record<string, string> {
  const updatesDir = path.join(process.cwd(), 'public', 'images', 'updates');
  const map: Record<string, string> = {
    'resident-concern-desk': '/images/ward/sector-44.webp',
    'electoral-roll-advisory': '/images/ward/hero-avenue.webp',
    'monsoon-drainage-checklist': '/images/ward/ward-street.webp',
  };

  if (!fs.existsSync(updatesDir)) {
    return map;
  }

  try {
    const entries = fs.readdirSync(updatesDir, { withFileTypes: true });
    for (const entry of entries) {
      if (!entry.isFile()) continue;
      const ext = path.extname(entry.name).toLowerCase();
      if (!IMAGE_EXTENSIONS.includes(ext)) continue;
      const key = entry.name.replace(/\.[^.]+$/, '');
      map[key] = `/images/updates/${entry.name}`;
    }
  } catch {
    // Keep default images
  }
  return map;
}

export function getSiteAssetManifest(): SiteAssetManifest {
  return {
    partyLogo: findFirstExistingAsset([
      'images/sad-logo',
      'images/shiromani-akali-dal-logo',
      'sad-logo',
    ]),
    bjpLogo: findFirstExistingAsset([
      'images/bjp-logo',
      'images/bjp-logo-1',
      'bjp-logo',
    ]),
    heroPortrait: findFirstExistingAsset([
      'images/hero-desktop',
      'images/newhero',
      'images/bg-hero',
      'images/lakish-hero',
    ]),
    heroMobilePortrait: findFirstExistingAsset([
      'images/hero-mobile',
      'images/hero-mobile-bg',
      'images/hero-desktop',
    ]),
    biographyPortrait: findFirstExistingAsset([
      'images/candidate-lakish',
      'images/lakish-biography',
      'images/lakish-profile',
      'images/lakish-portrait',
    ]),
    wardPhotos: {
      heroAvenue: '/images/ward/hero-avenue.webp',
      sector44: '/images/ward/sector-44.webp',
      sector51: '/images/ward/sector-51.webp',
      parkCivic: '/images/ward/park-civic.webp',
      wardStreet: '/images/ward/ward-street.webp',
    },
    galleryPhotos: listGalleryPhotos(),
    videos: listVideos(),
    updateImages: listUpdateImages(),
  };
}
