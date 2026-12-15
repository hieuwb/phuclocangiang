'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Factory } from 'lucide-react';
import {
  FACILITY_ZONES_CONTENT,
  FACTORY_HERO_CONTENT,
  FACTORY_METRICS,
  FACTORY_PROCESS_CONTENT,
} from '@/data/factory';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';

export function FactoryPageClient() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* 1. Factory Hero */}
      <section className="overflow-x-hidden border-b border-[#DCE3EE] bg-[#FFFFFF] pt-8 pb-14 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
        <Container>
          <ScrollReveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#475569]"
            >
              <Link href="/" className="hover:text-[#0B214B] hover:underline">
                {t(FACTORY_HERO_CONTENT.breadcrumbHome)}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#0B214B]">
                {t(FACTORY_HERO_CONTENT.breadcrumbCurrent)}
              </span>
            </nav>
          </ScrollReveal>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal direction="left" className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C9A24B]/50 bg-[#F5F7FB] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0B214B]">
                <Factory className="h-3.5 w-3.5 text-[#C9A24B]" aria-hidden="true" />
                <span>{t(FACTORY_HERO_CONTENT.eyebrow)}</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-[#0B214B] sm:text-4xl lg:text-[2.65rem]">
                {t(FACTORY_HERO_CONTENT.title)}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-[#475569] sm:text-lg">
                {t(FACTORY_HERO_CONTENT.subtitle)}
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md sm:text-base"
                >
                  <span>{t(FACTORY_HERO_CONTENT.primaryCta)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/gallery"
                  className="inline-flex items-center justify-center rounded-lg border-2 border-[#0B214B] bg-[#FFFFFF] px-6 py-3 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F7FB] sm:text-base"
                >
                  {t(FACTORY_HERO_CONTENT.secondaryCta)}
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={80} className="lg:col-span-6">
              <div className="group overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(11,33,75,0.2)]">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]">
                  <FramedImage
                    src={FACTORY_HERO_CONTENT.heroImage}
                    alt={t(FACTORY_HERO_CONTENT.heroImageAlt)}
                    fit="contain"
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-[#DCE3EE] bg-[#FFFFFF] px-5 py-3 text-xs font-semibold text-[#0B214B] sm:text-sm">
                  {t(FACTORY_HERO_CONTENT.heroCaption)}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* 4 Production Capacity Metrics */}
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FACTORY_METRICS.map((metric, idx) => (
              <ScrollReveal key={idx} delay={idx * 80}>
                <div className="h-full rounded-xl border border-[#DCE3EE] border-t-[3px] border-t-[#C9A24B] bg-[#F5F7FB] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div className="text-2xl font-extrabold tracking-tight text-[#0B214B]">
                    {t(metric.value)}
                  </div>
                  <div className="mt-1.5 text-sm font-bold text-[#0E1B33]">
                    {t(metric.label)}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {t(metric.detail)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 2. 6-Stage Cold-Drying Production Process */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-20">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(FACTORY_PROCESS_CONTENT.eyebrow)}
              title={t(FACTORY_PROCESS_CONTENT.title)}
              description={t(FACTORY_PROCESS_CONTENT.description)}
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FACTORY_PROCESS_CONTENT.steps.map((item, idx) => (
              <ScrollReveal key={item.step} delay={(idx % 3) * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]">
                    <FramedImage
                      src={item.image}
                      alt={t(item.imageAlt)}
                      fit="contain"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-[#0B214B] px-2.5 py-1 text-xs font-extrabold tracking-wider text-[#F4AF12]">
                      <span>{t(FACTORY_PROCESS_CONTENT.stepPrefix)}</span>
                      <span>{item.step}</span>
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(item.subtitle)}
                      </div>
                      <h3 className="mt-1 text-lg font-extrabold text-[#0B214B]">
                        {t(item.title)}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {t(item.description)}
                      </p>
                    </div>

                    <div className="mt-5 flex items-start gap-2 rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-3 py-2.5 text-xs font-semibold text-[#0B214B]">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C9A24B]"
                        aria-hidden="true"
                      />
                      <span>{t(item.controlPoint)}</span>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Dedicated Facility Zones + Gallery Link */}
      <section className="bg-[#FFFFFF] py-14 lg:py-20">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                eyebrow={t(FACILITY_ZONES_CONTENT.eyebrow)}
                title={t(FACILITY_ZONES_CONTENT.title)}
                description={t(FACILITY_ZONES_CONTENT.subtitle)}
              />
              <Link
                href="/gallery"
                className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-lg bg-[#0B214B] px-5 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#071633] hover:shadow-md"
              >
                <span>{t(FACILITY_ZONES_CONTENT.galleryButton)}</span>
                <ArrowRight
                  className="h-4 w-4 text-[#F4AF12] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {FACILITY_ZONES_CONTENT.zones.map((zone, idx) => (
              <ScrollReveal key={zone.id} delay={idx * 80}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]">
                    <FramedImage
                      src={zone.image}
                      alt={t(zone.imageAlt)}
                      fit="contain"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex-1 border-t border-[#DCE3EE] bg-[#FFFFFF] p-5">
                    <h3 className="text-base font-extrabold text-[#0B214B]">
                      {t(zone.title)}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                      {t(zone.description)}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
