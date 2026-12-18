'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, type HeroSlide } from '@/data/home';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';

const SLIDE_DURATION_MS = 6000;

interface HeroSectionProps {
  slides?: HeroSlide[];
}

export function HeroSection({ slides }: HeroSectionProps) {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideList = slides && slides.length > 0 ? slides : HERO_SLIDES;
  const slideCount = slideList.length;
  const safeIndex = activeIndex % slideCount;
  const activeSlide = slideList[safeIndex] ?? slideList[0];

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;

    const timer = window.setInterval(goToNext, SLIDE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [goToNext, isPaused, slideCount]);

  const secondaryCtaLabel = locale === 'en' ? 'Contact Us' : 'Liên Hệ Ngay';

  return (
    <section
      aria-roledescription="carousel"
      aria-label={
        locale === 'en'
          ? 'Featured Phuc Loc An Giang showcase'
          : 'Giới thiệu Phúc Lộc An Giang'
      }
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative h-[480px] w-full overflow-hidden bg-[#F5F7FB] sm:h-[540px] lg:h-[600px]"
    >
      {/* Stacked Full-Bleed Ken Burns Slides */}
      {slideList.map((slide, idx) => {
        const isActive = idx === safeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive
                ? 'z-10 opacity-100'
                : 'pointer-events-none z-0 opacity-0'
            }`}
          >
            <Image
              key={isActive ? `${slide.id}-active` : slide.id}
              src={slide.image}
              alt={t(slide.imageAlt)}
              fill
              priority={idx === 0}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              sizes="100vw"
              style={
                slide.imagePosition
                  ? {
                      objectPosition: slide.imagePosition,
                      transformOrigin: slide.imagePosition,
                    }
                  : undefined
              }
              className={`object-cover ${isActive ? 'animate-ken-burns' : ''}`}
            />
          </div>
        );
      })}

      {/* Frosted Editorial Card */}
      <div className="relative z-20 flex h-full items-center">
        <Container className="w-full">
          <div
            key={activeSlide.id}
            className="animate-fade-up max-w-xl rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF]/92 p-6 shadow-xl backdrop-blur-md sm:p-8"
          >
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#7D5E18]">
              {t(activeSlide.tag)}
            </p>

            <h1 className="mt-2.5 text-2xl font-extrabold leading-[1.18] tracking-tight text-[#0B214B] sm:text-3xl lg:text-[2.35rem]">
              {t(activeSlide.title)}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
              {t(activeSlide.subtitle)}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href={activeSlide.primaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-5 py-3 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
              >
                <span>{t(activeSlide.primaryLabel)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border-2 border-[#0B214B] bg-[#FFFFFF] px-5 py-2.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0B214B] hover:text-white"
              >
                {secondaryCtaLabel}
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Previous / Next Controls */}
      {slideCount > 1 ? (
        <>
          <button
            type="button"
            onClick={goToPrev}
            aria-label={locale === 'en' ? 'Previous slide' : 'Ảnh trước'}
            className="hidden sm:inline-flex absolute top-1/2 left-4 z-30 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE3EE] bg-[#FFFFFF]/90 text-[#0B214B] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#C9A24B] hover:bg-[#FFFFFF] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goToNext}
            aria-label={locale === 'en' ? 'Next slide' : 'Ảnh tiếp theo'}
            className="hidden sm:inline-flex absolute top-1/2 right-4 z-30 h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#DCE3EE] bg-[#FFFFFF]/90 text-[#0B214B] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:border-[#C9A24B] hover:bg-[#FFFFFF] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          {/* Animated Progress Bar Indicators */}
          <div
            role="tablist"
            aria-label={locale === 'en' ? 'Hero slides' : 'Chọn ảnh bìa'}
            className="absolute inset-x-0 bottom-5 z-30 flex items-center justify-center gap-2 px-4"
          >
            {slideList.map((slide, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-label={t(slide.title)}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative h-1.5 w-12 overflow-hidden rounded-full bg-[#FFFFFF]/65 shadow-sm backdrop-blur-sm transition-all hover:bg-[#FFFFFF] cursor-pointer sm:w-16"
                >
                  {isSelected ? (
                    <span
                      key={`${slide.id}-progress`}
                      style={{
                        animationPlayState: isPaused ? 'paused' : 'running',
                      }}
                      className="animate-slide-progress block h-full origin-left rounded-full bg-[#F4AF12]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </>
      ) : null}
    </section>
  );
}
