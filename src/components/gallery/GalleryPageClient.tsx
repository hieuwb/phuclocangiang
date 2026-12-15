'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  Play,
  X,
  ZoomIn,
} from 'lucide-react';
import {
  GALLERY_PAGE_CONTENT,
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  PHOTO_CATEGORIES,
  type GalleryMediaTab,
  type GalleryPhotoItem,
  type GalleryVideoItem,
  type PhotoCategoryId,
} from '@/data/gallery';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FramedImage } from '@/components/ui/FramedImage';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

const YOUTUBE_ID_REGEX = /^[A-Za-z0-9_-]{11}$/;

export function GalleryPageClient({
  photos = GALLERY_PHOTOS,
  videos = GALLERY_VIDEOS,
}: {
  photos?: GalleryPhotoItem[];
  videos?: GalleryVideoItem[];
}) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<GalleryMediaTab>('photos');
  const [activePhotoCategory, setActivePhotoCategory] =
    useState<PhotoCategoryId>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoIds, setActiveVideoIds] = useState<Record<string, boolean>>({});

  const filteredPhotos = useMemo(() => {
    if (activePhotoCategory === 'all') {
      return photos;
    }
    return photos.filter((photo) => photo.category === activePhotoCategory);
  }, [activePhotoCategory, photos]);

  const activePhoto =
    lightboxIndex !== null && filteredPhotos[lightboxIndex]
      ? filteredPhotos[lightboxIndex]
      : null;

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev - 1 + filteredPhotos.length) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => {
      if (prev === null || filteredPhotos.length === 0) return null;
      return (prev + 1) % filteredPhotos.length;
    });
  }, [filteredPhotos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, closeLightbox, showPrevious, showNext]);

  const handlePhotoCategoryChange = (categoryId: PhotoCategoryId) => {
    setActivePhotoCategory(categoryId);
    setLightboxIndex(null);
  };

  const getCategoryLabel = (categoryId: Exclude<PhotoCategoryId, 'all'>) => {
    const found = PHOTO_CATEGORIES.find((item) => item.id === categoryId);
    return found ? t(found.label) : '';
  };

  const handleActivateVideo = (videoId: string) => {
    setActiveVideoIds((prev) => ({ ...prev, [videoId]: true }));
  };

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* Header + 2-Tab Switcher */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <Container>
          <ScrollReveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#475569]"
            >
              <Link href="/" className="hover:text-[#0B214B] hover:underline">
                {t(GALLERY_PAGE_CONTENT.breadcrumbHome)}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#0B214B]">
                {t(GALLERY_PAGE_CONTENT.breadcrumbCurrent)}
              </span>
            </nav>

            <SectionHeading
              eyebrow={t(GALLERY_PAGE_CONTENT.eyebrow)}
              title={t(GALLERY_PAGE_CONTENT.title)}
              description={t(GALLERY_PAGE_CONTENT.subtitle)}
            />

            {/* Top-Level 2 Filter Tabs: Photo Gallery vs Videos */}
            <div
              className="mt-8 inline-flex rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-1"
              role="tablist"
              aria-label="Gallery media type"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'photos'}
                onClick={() => setActiveTab('photos')}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === 'photos'
                    ? 'bg-[#0B214B] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0B214B]'
                }`}
              >
                <Camera className="h-4 w-4 text-[#F4AF12]" aria-hidden="true" />
                <span>{t(GALLERY_PAGE_CONTENT.tabs.photos)}</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'videos'}
                onClick={() => {
                  setActiveTab('videos');
                  setLightboxIndex(null);
                }}
                className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold transition-all duration-200 cursor-pointer ${
                  activeTab === 'videos'
                    ? 'bg-[#0B214B] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0B214B]'
                }`}
              >
                <Film className="h-4 w-4 text-[#F4AF12]" aria-hidden="true" />
                <span>{t(GALLERY_PAGE_CONTENT.tabs.videos)}</span>
              </button>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Tab Content */}
      <section className="bg-[#FFFFFF] py-12 lg:py-16">
        <Container>
          {activeTab === 'photos' ? (
            <div>
              {/* Photo Sub-Category Filter */}
              <div
                className="flex flex-wrap gap-2.5"
                role="tablist"
                aria-label="Factory photo areas"
              >
                {PHOTO_CATEGORIES.map((category) => {
                  const isActive = activePhotoCategory === category.id;
                  const count =
                    category.id === 'all'
                      ? photos.length
                      : photos.filter((p) => p.category === category.id)
                          .length;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handlePhotoCategoryChange(category.id)}
                      className={`rounded-lg border px-4 py-2 text-xs font-bold tracking-wide transition-colors sm:text-sm cursor-pointer ${
                        isActive
                          ? 'border-[#0B214B] bg-[#0B214B] text-white'
                          : 'border-[#DCE3EE] bg-[#F5F7FB] text-[#475569] hover:border-[#C9A24B] hover:text-[#0B214B]'
                      }`}
                    >
                      {t(category.label)} ({count})
                    </button>
                  );
                })}
              </div>

              {/* Photo Grid */}
              <div
                key={`${activeTab}-${activePhotoCategory}`}
                className="animate-fade-up mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
              >
                {filteredPhotos.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B214B] cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFFFFF]">
                      <FramedImage
                        src={photo.src}
                        alt={t(photo.title)}
                        fit={photo.imageFit ?? 'contain'}
                        objectPosition={photo.imagePosition}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-[#DCE3EE] bg-[#FFFFFF]/95 px-2.5 py-1 text-[11px] font-bold text-[#0B214B] transition-transform duration-200 group-hover:scale-105">
                        <ZoomIn className="h-3.5 w-3.5 text-[#9E7B2F]" aria-hidden="true" />
                        <span>{t(GALLERY_PAGE_CONTENT.zoomHint)}</span>
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col justify-between border-t border-[#DCE3EE] bg-[#FFFFFF] p-4 sm:p-5">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                          {getCategoryLabel(photo.category)}
                        </span>
                        <h2 className="mt-1 text-base font-extrabold text-[#0B214B]">
                          {t(photo.title)}
                        </h2>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                          {t(photo.caption)}
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div key={activeTab} className="animate-fade-up">
              {/* YouTube Video Grid */}
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                {videos.map((video) => {
                  const hasValidYoutubeId = YOUTUBE_ID_REGEX.test(
                    video.youtubeId.trim(),
                  );
                  const isPlaying =
                    hasValidYoutubeId && Boolean(activeVideoIds[video.id]);
                  return (
                    <article
                      key={video.id}
                      className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-[#F5F7FB]">
                        {isPlaying ? (
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId.trim()}?autoplay=1&rel=0`}
                            title={t(video.title)}
                            referrerPolicy="strict-origin-when-cross-origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="h-full w-full border-0"
                          />
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleActivateVideo(video.id)}
                            aria-label={`${t(GALLERY_PAGE_CONTENT.playVideoLabel)}: ${t(video.title)}`}
                            className="group relative h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B214B]"
                          >
                            <Image
                              src={video.posterImage}
                              alt={t(video.posterAlt)}
                              fill
                              sizes="(max-width: 768px) 100vw, 50vw"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-[#0E1B33]/25 transition-colors group-hover:bg-[#0E1B33]/35">
                              <span className="inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#FFFFFF] bg-[#F4AF12] text-[#0B214B] shadow-lg transition-transform group-hover:scale-105">
                                <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                              </span>
                            </div>
                            <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-[#0B214B] px-2.5 py-1 text-xs font-bold text-[#F4AF12]">
                              <Clock className="h-3 w-3" aria-hidden="true" />
                              <span>{video.duration}</span>
                            </span>
                          </button>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between border-t border-[#DCE3EE] p-5 sm:p-6">
                        <div>
                          <span className="inline-flex rounded border border-[#DCE3EE] bg-[#F5F7FB] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                            {t(video.categoryLabel)}
                          </span>
                          <h2 className="mt-2.5 text-lg font-extrabold text-[#0B214B]">
                            {t(video.title)}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                            {t(video.description)}
                          </p>
                        </div>

                        {!isPlaying ? (
                          <div className="mt-5 pt-3 border-t border-[#DCE3EE]">
                            <button
                              type="button"
                              onClick={() => handleActivateVideo(video.id)}
                              className="inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-4 py-2 text-xs font-bold text-[#0B214B] transition-colors hover:bg-[#D9990C] cursor-pointer"
                            >
                              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                              <span>{t(GALLERY_PAGE_CONTENT.playVideoLabel)}</span>
                            </button>
                          </div>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>

              <p className="mt-6 rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] px-4 py-3 text-xs text-[#475569]">
                {t(GALLERY_PAGE_CONTENT.videoNotice)}
              </p>
            </div>
          )}
        </Container>
      </section>

      {/* Lightbox Modal for Photo Gallery */}
      {activePhoto !== null && lightboxIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(activePhoto.title)}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1B33]/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="animate-modal-zoom w-full max-w-4xl overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#DCE3EE] bg-[#F5F7FB] px-5 py-3.5">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                  {getCategoryLabel(activePhoto.category)} &bull; {lightboxIndex + 1} /{' '}
                  {filteredPhotos.length}
                </div>
                <h3 className="truncate text-sm font-extrabold text-[#0B214B] sm:text-base">
                  {t(activePhoto.title)}
                </h3>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label={t(GALLERY_PAGE_CONTENT.modalLabels.close)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EE] bg-[#FFFFFF] text-[#0B214B] transition-colors hover:bg-[#DCE3EE]/60 cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#F5F7FB]">
              <Image
                src={activePhoto.src}
                alt={t(activePhoto.title)}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className={
                  activePhoto.objectPosition === 'top'
                    ? 'object-contain object-top'
                    : 'object-contain'
                }
              />

              <button
                type="button"
                onClick={showPrevious}
                aria-label={t(GALLERY_PAGE_CONTENT.modalLabels.previous)}
                className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-[#FFFFFF]/95 text-[#0B214B] shadow-md transition-colors hover:bg-[#F4AF12] cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label={t(GALLERY_PAGE_CONTENT.modalLabels.next)}
                className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3EE] bg-[#FFFFFF]/95 text-[#0B214B] shadow-md transition-colors hover:bg-[#F4AF12] cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-col gap-1 border-t border-[#DCE3EE] bg-[#FFFFFF] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-relaxed text-[#475569] sm:text-sm">
                {t(activePhoto.caption)}
              </p>
              <span className="shrink-0 text-[11px] font-medium text-[#475569]">
                {t(GALLERY_PAGE_CONTENT.modalLabels.keyboardHint)}
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
