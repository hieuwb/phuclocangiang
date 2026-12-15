'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES, type HeroSlide } from '@/data/home';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { FramedImage } from '@/components/ui/FramedImage';

interface HeroSectionProps {
  slides?: HeroSlide[];
}

export function HeroSection({ slides }: HeroSectionProps) {
  const { locale, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideList = slides && slides.length > 0 ? slides : HERO_SLIDES;
  const slideCount = slideList.length;
  const activeSlide = slideList[activeIndex % slideCount] ?? slideList[0];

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
      className="relative border-b border-[#E2EAE3] bg-[#F8FAF7] py-8 sm:py-12 lg:py-14"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Crisp Typography & Slide Controls */}
          <div className="lg:col-span-5">
            <div key={activeSlide.id} className="animate-fade-up">
              <div className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#9E7B2F]">
                {t(activeSlide.tag)}
              </div>

              <h1 className="mt-3 text-2xl font-extrabold leading-[1.18] tracking-tight text-[#1B4D2E] sm:text-3xl lg:text-[2.5rem]">
                {t(activeSlide.title)}
              </h1>

              <p className="mt-3.5 text-sm leading-relaxed text-[#485C50] sm:text-base">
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
                  className="inline-flex items-center justify-center rounded-lg border-2 border-[#1B4D2E] bg-[#FFFFFF] px-6 py-2.5 text-sm font-bold text-[#1B4D2E] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] sm:text-base"
                >
                  {contactLabel}
                </Link>
              </div>
            </div>

            {/* Slide Controls & Progress Bars */}
            {slideCount > 1 ? (
              <div className="mt-7 flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={locale === 'en' ? 'Previous slide' : 'Ảnh trước'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2EAE3] bg-[#FFFFFF] text-[#1B4D2E] transition-colors hover:border-[#C9A24B] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={locale === 'en' ? 'Next slide' : 'Ảnh tiếp theo'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2EAE3] bg-[#FFFFFF] text-[#1B4D2E] transition-colors hover:border-[#C9A24B] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <div
                  className="ml-2 flex items-center gap-2"
                  role="tablist"
                  aria-label={
                    locale === 'en' ? 'Select hero slide' : 'Chọn ảnh trình chiếu'
                  }
                >
                  {slideList.map((slide, idx) => {
                    const isActive = idx === activeIndex % slideCount;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-label={t(slide.title)}
                        onClick={() => setActiveIndex(idx)}
                        className="relative h-2 w-10 overflow-hidden rounded-full bg-[#E2EAE3] transition-colors hover:bg-[#C9A24B]/60 cursor-pointer"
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
              </div>
            ) : null}
          </div>

          {/* Right Column: Dual-Frame Uncropped Photo Showcase */}
          <div className="lg:col-span-7">
            <div
              key={activeSlide.id}
              className="animate-fade-up grid grid-cols-12 items-center gap-3.5"
            >
              <div
                className={`${
                  activeSlide.secondaryImage
                    ? 'col-span-12 sm:col-span-7'
                    : 'col-span-12'
                } overflow-hidden rounded-2xl border border-[#E2EAE3] bg-[#FFFFFF] shadow-sm`}
              >
                <div className="relative aspect-[4/3] w-full bg-[#FFFFFF]">
                  <FramedImage
                    src={activeSlide.image}
                    alt={t(activeSlide.imageAlt)}
                    fit={activeSlide.imageFit ?? 'contain'}
                    objectPosition={activeSlide.imagePosition}
                    priority
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="transition-transform duration-700 ease-out hover:scale-[1.02]"
                  />
                </div>
              </div>

              {activeSlide.secondaryImage ? (
                <div className="hidden overflow-hidden rounded-2xl border border-[#E2EAE3] bg-[#FFFFFF] shadow-sm sm:col-span-5 sm:block">
                  <div className="relative aspect-[3/4] w-full bg-[#FFFFFF]">
                    <FramedImage
                      src={activeSlide.secondaryImage}
                      alt={
                        activeSlide.secondaryImageAlt
                          ? t(activeSlide.secondaryImageAlt)
                          : t(activeSlide.imageAlt)
                      }
                      fit="contain"
                      priority
                      sizes="(max-width: 1024px) 40vw, 24vw"
                      className="transition-transform duration-700 ease-out hover:scale-[1.02]"
                    />
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
