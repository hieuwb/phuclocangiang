'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';
import {
  ABOUT_HERO_CONTENT,
  CERTIFICATIONS_CONTENT,
  STORY_CONTENT,
} from '@/data/about';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';
import Image from 'next/image';

export function AboutPageClient() {
  const { t } = useLanguage();

  const photoStrip = [
    {
      src: '/images/orchard-fresh-mango-crate.webp',
      alt: {
        en: 'Clean freshly harvested mangoes in An Giang',
        vi: 'Sọt xoài tươi vỏ sáng sạch vừa thu hoạch tại An Giang',
      },
      caption: {
        en: 'Selected ripe An Giang mangoes',
        vi: 'Tuyển chọn xoài chín tại vườn An Giang',
      },
    },
    {
      src: '/images/dried-mango-sorting.webp',
      alt: {
        en: 'Sorting golden soft-dried mango slices',
        vi: 'Phân loại từng lát xoài sấy dẻo vàng tự nhiên',
      },
      caption: {
        en: 'Hand-graded soft-dried slices',
        vi: 'Phân loại thủ công từng lát thành phẩm',
      },
    },
    {
      src: '/images/export-warehouse-cartons.webp',
      alt: {
        en: 'Finished goods cartons arranged on pallets',
        vi: 'Kho thành phẩm xếp pallet sạch sẽ sẵn sàng giao hàng',
      },
      caption: {
        en: 'Palletized warehouse for domestic & export dispatch',
        vi: 'Kho thành phẩm chuẩn bị giao nội địa & xuất khẩu',
      },
    },
  ];

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* 1. Clean Editorial Introduction & Factory Photo */}
      <section className="bg-[#FFFFFF] pt-8 pb-14 lg:pt-10 lg:pb-20">
        <Container>
          <ScrollReveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-8 flex items-center gap-2 text-xs font-semibold text-[#475569]"
            >
              <Link href="/" className="hover:text-[#0B214B] hover:underline">
                {t(ABOUT_HERO_CONTENT.breadcrumbHome)}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#0B214B]">
                {t(ABOUT_HERO_CONTENT.breadcrumbCurrent)}
              </span>
            </nav>

            <EditorialHeading
              as="h1"
              title={t(ABOUT_HERO_CONTENT.breadcrumbCurrent)}
            />

            <div className="mx-auto mt-7 max-w-4xl space-y-5 text-base leading-8 text-[#1E3357]">
              <p>{t(ABOUT_HERO_CONTENT.subtitle)}</p>
              {STORY_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{t(paragraph)}</p>
              ))}
              <div className="space-y-1.5 text-sm text-[#475569]">
                <p>
                  <span className="font-bold text-[#0B214B]">
                    {t({ en: 'Company Headquarters', vi: 'Trụ sở công ty' })}:
                  </span>{' '}
                  {t(COMPANY_INFO.address)}
                </p>
                <p>
                  <span className="font-bold text-[#0B214B]">
                    {t(STORY_CONTENT.factsLabels.plantLocation)}:
                  </span>{' '}
                  <a
                    href={COMPANY_INFO.factoryMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#0B214B] hover:underline"
                  >
                    {t(COMPANY_INFO.factoryAddress)}
                  </a>
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={90}>
            <figure className="mx-auto mt-10 max-w-3xl">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(11,33,75,0.2)]">
                <FramedImage
                  src="/images/factory-entrance.webp"
                  alt={t(ABOUT_HERO_CONTENT.entranceCaption)}
                  fit="contain"
                  priority
                  sizes="(max-width: 1024px) 100vw, 768px"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <figcaption className="mt-3 text-center text-xs font-medium text-[#475569] sm:text-sm">
                {t(ABOUT_HERO_CONTENT.entranceCaption)}
              </figcaption>
            </figure>
          </ScrollReveal>
        </Container>
      </section>

      {/* 2. Vision, Mission & Orchard-to-Drying Visual Story */}
      <section className="overflow-x-hidden border-t border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-20">
        <Container>
          {/* Row 1: Vision & Mission + Orchard Photo */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal direction="left" className="space-y-6 lg:col-span-6">
              {STORY_CONTENT.visionMission.map((item) => (
                <div key={item.id}>
                  <h2 className="text-xl font-extrabold text-[#0B214B]">
                    {t(item.title)}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#1E3357]">
                    {t(item.description)}
                  </p>
                </div>
              ))}
            </ScrollReveal>

            <ScrollReveal direction="right" delay={80} className="lg:col-span-6">
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(11,33,75,0.2)]">
                <FramedImage
                  src="/images/orchard-mango-cluster-clean.webp"
                  alt={t({
                    en: 'Uniform fresh mango cluster at An Giang partner orchard',
                    vi: 'Chùm xoài tươi đều trái tại vùng nguyên liệu An Giang',
                  })}
                  fit="contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Row 2: Direct Orchard & Cold-Drying Photo + Text */}
          <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <ScrollReveal
              direction="left"
              className="order-2 lg:order-1 lg:col-span-6"
            >
              <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(11,33,75,0.2)]">
                <FramedImage
                  src="/images/drying-corridor-01.webp"
                  alt={t({
                    en: 'Closed-loop cold-drying chambers inside Phuc Loc An Giang factory',
                    vi: 'Hệ thống buồng sấy lạnh khép kín tại nhà máy Phúc Lộc An Giang',
                  })}
                  fit="contain"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={80}
              className="order-1 space-y-6 lg:order-2 lg:col-span-6"
            >
              {STORY_CONTENT.pillars.slice(0, 2).map((pillar) => (
                <div key={pillar.id}>
                  <h2 className="text-xl font-extrabold text-[#0B214B]">
                    {t(pillar.title)}
                  </h2>
                  <p className="mt-2 text-base leading-relaxed text-[#1E3357]">
                    {t(pillar.description)}
                  </p>
                </div>
              ))}
            </ScrollReveal>
          </div>

          {/* Clean 3-Photo Production Strip */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {photoStrip.map((photo, idx) => (
              <ScrollReveal key={photo.src} delay={idx * 90}>
                <figure>
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] transition-shadow duration-300 hover:shadow-[0_14px_30px_-14px_rgba(11,33,75,0.2)]">
                    <FramedImage
                      src={photo.src}
                      alt={t(photo.alt)}
                      fit="contain"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center text-xs font-medium text-[#475569] sm:text-sm">
                    {t(photo.caption)}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. Client & Partner Factory Visits */}
      <section className="border-t border-[#DCE3EE] bg-[#FFFFFF] py-14 lg:py-18">
        <Container>
          <ScrollReveal>
            <EditorialHeading
              title={t({
                en: 'Client & Partner Factory Visits',
                vi: 'Đón Tiếp Khách Hàng & Đối Tác Tham Quan',
              })}
              subtitle={t({
                en: 'We welcome domestic distributors and international buyers to inspect our orchards, drying chambers, and sorting line in person.',
                vi: 'Phúc Lộc An Giang luôn sẵn sàng đón tiếp đại lý và đối tác trong nước, quốc tế đến tham quan vùng trồng, buồng sấy lạnh và dùng thử trực tiếp tại xưởng.',
              })}
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {[
              {
                src: '/images/visits/client-visit-handshake.webp',
                alt: {
                  en: 'Welcoming international partners at Phuc Loc An Giang reception lounge',
                  vi: 'Đón tiếp đối tác quốc tế tại phòng khách Phúc Lộc An Giang',
                },
                caption: {
                  en: 'Partner reception & cooperation meetings',
                  vi: 'Đón tiếp & trao đổi hợp tác cùng đối tác',
                },
              },
              {
                src: '/images/visits/client-visit-drying-tray-tasting.webp',
                alt: {
                  en: 'Partners inspecting freshly cold-dried mango tray at the factory',
                  vi: 'Khách hàng kiểm tra và dùng thử xoài trực tiếp trên khay sấy lạnh',
                },
                caption: {
                  en: 'Hands-on tray inspection & product tasting',
                  vi: 'Kiểm tra khay sấy & dùng thử tại xưởng',
                },
              },
              {
                src: '/images/visits/client-visit-sorting-tour.webp',
                alt: {
                  en: 'Guided tour of our hygienic mango sorting and packing line',
                  vi: 'Tham quan trực tiếp khu phân loại xoài sấy dẻo tại nhà máy',
                },
                caption: {
                  en: 'Live tour of our clean sorting line',
                  vi: 'Tham quan chuyền phân loại thành phẩm',
                },
              },
            ].map((visit, idx) => (
              <ScrollReveal key={visit.src} delay={idx * 90}>
                <figure>
                  <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] transition-shadow duration-300 hover:shadow-[0_14px_30px_-14px_rgba(11,33,75,0.2)]">
                    <FramedImage
                      src={visit.src}
                      alt={t(visit.alt)}
                      fit="contain"
                      objectPosition="center top"
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center text-xs font-medium text-[#475569] sm:text-sm">
                    {t(visit.caption)}
                  </figcaption>
                </figure>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={120}>
            <div className="mt-8 text-center">
              <Link
                href="/gallery"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
              >
                <span>
                  {t({
                    en: 'View More Photos & Videos',
                    vi: 'Xem thêm tại Thư viện ảnh & video',
                  })}
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* 4. Quality Certifications (Clean & Airy, Zero Clutter) */}
      <section
        id="certifications"
        className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-18"
      >
        <Container>
          <ScrollReveal>
            <EditorialHeading
              title={t({
                en: 'Quality Certifications',
                vi: 'Chứng Nhận Chất Lượng',
              })}
              subtitle={t(CERTIFICATIONS_CONTENT.description)}
            />
          </ScrollReveal>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {CERTIFICATIONS_CONTENT.cards.map((cert, idx) => (
              <ScrollReveal key={cert.id} delay={idx * 90}>
                <div className="flex flex-col items-center rounded-2xl border border-transparent px-4 py-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:border-[#DCE3EE] hover:bg-[#F5F7FB]/70 hover:shadow-[0_12px_28px_-14px_rgba(11,33,75,0.16)]">
                  <Image
                    src={cert.logo}
                    alt={t(cert.title)}
                    width={68}
                    height={68}
                    className="h-17 w-17 shrink-0"
                    unoptimized
                  />
                  <h3 className="mt-4 text-base font-extrabold text-[#0B214B]">
                    {t(cert.title)}
                  </h3>
                  {cert.certCode ? (
                    <p className="mt-1 text-xs font-bold text-[#9E7B2F]">
                      {t(cert.certCode)}
                    </p>
                  ) : null}
                  <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                    {t(cert.description)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={120}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-center">
              <Link
                href="/factory"
                className="group inline-flex items-center gap-2 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
              >
                <span>
                  {t({
                    en: 'Explore Our Cold-Drying Factory',
                    vi: 'Khám Phá Nhà Máy Sấy Lạnh',
                  })}
                </span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 rounded-lg border border-[#0B214B] bg-[#F5F7FB] px-4 py-2 text-sm font-bold text-[#0B214B] transition-colors hover:bg-[#0B214B] hover:text-white"
              >
                <span>
                  {t({
                    en: 'View & Download Company Profile PDF',
                    vi: 'Xem & Tải Hồ Sơ Năng Lực PDF',
                  })}
                </span>
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
