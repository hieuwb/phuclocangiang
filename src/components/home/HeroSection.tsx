'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '@/data/home';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';

export function HeroSection() {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const contactLabel = locale === 'en' ? 'Contact Us' : 'Liên Hệ Ngay';

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-roledescription="carousel"
      aria-label={
        locale === 'en'
          ? 'Featured Phuc Loc An Giang showcase'
          : 'Giới thiệu nổi bật Phúc Lộc An Giang'
      }
      className="relative h-[480px] w-full overflow-hidden bg-[#F8FAF7] sm:h-[540px] lg:h-[600px]"
    >
      {/* Stacked Slides with Ken Burns Motion */}
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
            }`}
          >
            <Image
              key={isActive ? `${slide.id}-active` : slide.id}
              src={slide.image}
              alt={t(slide.imageAlt)}
              fill
              priority={idx === 0}
              sizes="100vw"
              className={`object-cover ${isActive ? 'animate-ken-burns' : ''}`}
            />
          </div>
        );
      })}

      {/* Editorial Frosted Overlay Card Anchored in Container */}
      <div className="relative z-20 flex h-full items-center">
        <Container className="w-full">
          <div
            key={activeSlide.id}
            className="animate-fade-up max-w-xl rounded-2xl border border-[#E2EAE3] bg-[#FFFFFF]/92 p-6 shadow-xl backdrop-blur-md sm:p-8"
          >
            <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9E7B2F]">
              {t(activeSlide.tag)}
            </div>

            <h1 className="mt-2.5 text-2xl font-extrabold leading-[1.18] tracking-tight text-[#1B4D2E] sm:text-3xl lg:text-[2.35rem]">
              {t(activeSlide.title)}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#485C50] sm:text-base">
              {t(activeSlide.subtitle)}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href={activeSlide.primaryHref}
                className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4A922] px-6 py-3 text-sm font-bold text-[#1B4D2E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DE9516] hover:shadow-md sm:text-base"
              >
                <span>{t(activeSlide.primaryLabel)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border-2 border-[#1B4D2E] bg-[#FFFFFF] px-6 py-2.5 text-sm font-bold text-[#1B4D2E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F8FAF7] sm:text-base"
              >
                {contactLabel}
              </Link>
            </div>
          </div>
        </Container>
      </div>

      {/* Subtle Prev / Next Controls */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label={locale === 'en' ? 'Previous slide' : 'Ảnh trước'}
        className="absolute top-1/2 left-4 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2EAE3] bg-[#FFFFFF]/90 text-[#1B4D2E] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#FFFFFF] sm:inline-flex cursor-pointer"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={handleNext}
        aria-label={locale === 'en' ? 'Next slide' : 'Ảnh tiếp theo'}
        className="absolute top-1/2 right-4 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2EAE3] bg-[#FFFFFF]/90 text-[#1B4D2E] shadow-md backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#FFFFFF] sm:inline-flex cursor-pointer"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Bottom Slide Progress Bars */}
      <div
        className="absolute right-0 bottom-5 left-0 z-30 flex items-center justify-center gap-2.5"
        role="tablist"
        aria-label={locale === 'en' ? 'Select hero slide' : 'Chọn ảnh trình chiếu'}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={t(slide.title)}
              onClick={() => setActiveIndex(idx)}
              className="group relative h-2 w-12 overflow-hidden rounded-full bg-[#FFFFFF]/55 backdrop-blur-sm transition-all hover:bg-[#FFFFFF]/80 cursor-pointer"
            >
              {isActive ? (
                <span
                  key={`${slide.id}-${isPaused ? 'paused' : 'run'}`}
                  style={{
                    animationPlayState: isPaused ? 'paused' : 'running',
                  }}
                  className="animate-slide-progress block h-full w-full rounded-full bg-[#F4A922]"
                />
              ) : null}
            </button>
          );
        })}
      </div>
    </section>
  );
}
