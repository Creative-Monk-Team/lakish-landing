'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand, Play, X } from 'lucide-react';
import type { LanguageCode, SiteContent } from '@/lib/content';
import type { GalleryPhotoAsset, VideoAsset } from '@/lib/assets';

interface GalleryMediaSectionProps {
  content: SiteContent;
  language: LanguageCode;
  galleryPhotos: GalleryPhotoAsset[];
  videos: VideoAsset[];
}

export default function GalleryMediaSection({
  content,
  language,
  galleryPhotos,
  videos,
}: GalleryMediaSectionProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoAsset | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const getCaption = (photo: GalleryPhotoAsset) => {
    if (language === 'pa') return photo.captionPa;
    if (language === 'hi') return photo.captionHi;
    return photo.captionEn;
  };

  useEffect(() => {
    if (lightboxIndex !== null) {
      closeBtnRef.current?.focus();
    }
  }, [lightboxIndex]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setActiveVideo(null);
      } else if (lightboxIndex !== null && galleryPhotos.length > 0) {
        if (e.key === 'ArrowRight') {
          setLightboxIndex((prev) =>
            prev === null ? null : (prev + 1) % galleryPhotos.length
          );
        } else if (e.key === 'ArrowLeft') {
          setLightboxIndex((prev) =>
            prev === null
              ? null
              : (prev - 1 + galleryPhotos.length) % galleryPhotos.length
          );
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, galleryPhotos.length]);

  const hasVideos = videos.length > 0;
  const leadPhotos = galleryPhotos.slice(0, 2);
  const remainingPhotos = galleryPhotos.slice(2);

  return (
    <>
      {/* Photo Gallery — Clean Spacious Editorial Grid with Consistent 4:3 Proportions & Accessible Lightbox */}
      <section
        id="gallery"
        className="bg-white py-14 sm:py-16 lg:py-24 xl:py-[104px] border-b border-[#E5E7EB]"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 md:px-10 lg:px-16 xl:px-20">
          <div className="flex flex-col justify-between gap-4 border-b border-[#FDBA74]/60 pb-7 lg:flex-row lg:items-end">
            <div>
              <p className="text-[14px] font-extrabold tracking-wide text-[#C2410C] sm:text-[15px]">
                {content.gallery.kicker}
              </p>
              <h2 className="mt-2 text-[clamp(2rem,3vw,2.75rem)] font-extrabold tracking-tight text-[#10245C] leading-[1.14] text-balance">
                {content.gallery.heading}
              </h2>
            </div>
            <p className="max-w-[54ch] text-[16px] leading-[1.7] text-[#475569] sm:text-[17px]">
              {content.gallery.subheading}
            </p>
          </div>

          <div className="mt-10 lg:mt-12">
            {galleryPhotos.length > 0 ? (
              <div className="space-y-8 lg:space-y-10">
                {/* Lead Row: 2 Large 4:3 Editorial Photographs */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
                  {leadPhotos.map((photo, idx) => (
                    <figure key={photo.src} className="group flex flex-col">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        aria-label={getCaption(photo)}
                        className="relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DCE2EA] bg-[#10245C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                      >
                        <Image
                          src={photo.src}
                          alt={getCaption(photo)}
                          fill
                          sizes="(max-width: 768px) 100vw, 48vw"
                          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          referrerPolicy="no-referrer"
                        />
                        <span
                          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[4px] bg-[#081735]/85 text-[#FFB600] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                          aria-hidden="true"
                        >
                          <Expand className="h-4 w-4" />
                        </span>
                      </button>
                      <figcaption className="mt-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="text-[15px] font-bold leading-snug text-[#10245C] sm:text-[16px]">
                          {getCaption(photo)}
                        </span>
                        <span className="text-[14px] font-extrabold text-[#138808] whitespace-nowrap">
                          {photo.localityTag}
                        </span>
                      </figcaption>
                    </figure>
                  ))}
                </div>

                {/* Secondary Row: Balanced 3-Column 4:3 Photographs */}
                {remainingPhotos.length > 0 && (
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                    {remainingPhotos.map((photo, idx) => {
                      const realIndex = idx + 2;
                      return (
                        <figure key={photo.src} className="group flex flex-col">
                          <button
                            type="button"
                            onClick={() => setLightboxIndex(realIndex)}
                            aria-label={getCaption(photo)}
                            className="relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-[#DCE2EA] bg-[#10245C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10245C]"
                          >
                            <Image
                              src={photo.src}
                              alt={getCaption(photo)}
                              fill
                              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31vw"
                              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                              referrerPolicy="no-referrer"
                            />
                            <span
                              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-[4px] bg-[#081735]/85 text-[#FFB600] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"
                              aria-hidden="true"
                            >
                              <Expand className="h-4 w-4" />
                            </span>
                          </button>
                          <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                            <span className="text-[15px] font-semibold leading-snug text-[#1E293B]">
                              {getCaption(photo)}
                            </span>
                            <span className="text-[13px] font-extrabold text-[#138808] whitespace-nowrap">
                              {photo.localityTag}
                            </span>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-[4px] border border-[#DCE2EA] bg-[#FAF8F3] px-8 py-14 text-center">
                <p className="text-xl font-bold text-[#10245C]">
                  {content.gallery.emptyTitle}
                </p>
                <p className="mx-auto mt-3 max-w-[58ch] text-[16px] leading-[1.7] text-[#475569]">
                  {content.gallery.emptyBody}
                </p>
              </div>
            )}

            {/* Recorded Videos Row (Only rendered when genuine videos exist in /public/videos) */}
            {hasVideos && (
              <div className="mt-12 rounded-[4px] border-t-2 border-[#10245C] bg-[#081735] p-7 text-white sm:p-9">
                <div className="flex flex-col justify-between gap-2 border-b border-white/20 pb-5 sm:flex-row sm:items-end">
                  <div>
                    <p className="text-[13px] font-extrabold tracking-wide text-[#FFB600]">
                      WARD NO. 32 MEDIA
                    </p>
                    <h3 className="mt-1 text-[24px] font-extrabold text-white">
                      Recorded Videos
                    </h3>
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {videos.map((video) => (
                    <button
                      key={video.src}
                      type="button"
                      onClick={() => setActiveVideo(video)}
                      className="flex min-h-[56px] items-center gap-4 rounded-[4px] border border-white/20 bg-[#10245C] px-4 py-3.5 text-left hover:border-[#FF8A00] hover:text-[#FFB600] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
                    >
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[4px] bg-[#FF8A00] text-[#081735]">
                        <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                      </span>
                      <span className="text-[15px] font-bold leading-snug">
                        {video.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Accessible Image Lightbox */}
      {lightboxIndex !== null && galleryPhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={getCaption(galleryPhotos[lightboxIndex])}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#081735]/95 p-5"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between text-white">
              <span
                aria-live="polite"
                className="text-[15px] font-extrabold tabular-nums text-[#FFB600]"
              >
                {lightboxIndex + 1} / {galleryPhotos.length} ·{' '}
                {galleryPhotos[lightboxIndex].localityTag}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={content.gallery.closeLightbox}
                className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/40 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-[#FFB600]/60 bg-black">
              <Image
                src={galleryPhotos[lightboxIndex].src}
                alt={getCaption(galleryPhotos[lightboxIndex])}
                fill
                sizes="100vw"
                className="object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-white">
              <p className="text-[16px] font-medium text-[#EEF2F8]">
                {getCaption(galleryPhotos[lightboxIndex])}
              </p>
              {galleryPhotos.length > 1 && (
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + galleryPhotos.length) %
                          galleryPhotos.length
                      )
                    }
                    aria-label={content.gallery.previousPhoto}
                    className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/40 text-white hover:bg-[#FF8A00] hover:border-[#FF8A00] hover:text-[#081735] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex + 1) % galleryPhotos.length
                      )
                    }
                    aria-label={content.gallery.nextPhoto}
                    className="flex h-11 w-11 items-center justify-center rounded-[4px] border border-white/40 text-white hover:bg-[#FF8A00] hover:border-[#FF8A00] hover:text-[#081735] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Accessible Video Player Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#081735]/95 p-5"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-[4px] border-t-4 border-[#FF8A00] bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between bg-[#10245C] px-5 py-4 text-white">
              <span className="text-base font-bold">{activeVideo.title}</span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video"
                className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-white/30 text-white hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFB600]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <video
              src={activeVideo.src}
              controls
              autoPlay
              className="aspect-video w-full bg-black"
            />
          </div>
        </div>
      )}
    </>
  );
}
