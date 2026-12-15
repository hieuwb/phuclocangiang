'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export function HomeFactorySummary() {
  const { t } = useLanguage();

  const bentoTiles = [
    {
      id: 'drying-chambers',
      image: '/images/drying-corridor-01.webp',
      imageAlt: {
        en: 'Insulated stainless cold-drying chambers corridor at Phuc Loc An Giang',
        vi: 'Hành lang hệ thống 8+ buồng sấy lạnh inox tại nhà máy Phúc Lộc An Giang',
      },
      caption: {
        en: '8+ Closed-Loop Cold-Drying Chambers',
        vi: 'Hệ Thống 8+ Buồng Sấy Lạnh Khép Kín',
      },
      wrapperClass: 'sm:col-span-2 lg:col-span-7',
      linkClass: 'aspect-[16/10] sm:aspect-[16/9]',
      sizes: '(max-width: 1024px) 100vw, 58vw',
      delay: 0,
    },
    {
      id: 'orchards',
      image: '/images/orchard-mango-cluster.webp',
      imageAlt: {
        en: 'Fresh mangoes growing on trees in An Giang orchard',
        vi: 'Xoài tươi chín tự nhiên tại vùng nguyên liệu An Giang',
      },
      caption: {
        en: 'An Giang Mango Orchards',
        vi: 'Vùng Nguyên Liệu Xoài An Giang',
      },
      wrapperClass: 'lg:col-span-5 lg:h-full',
      linkClass: 'aspect-[4/3] lg:aspect-auto lg:h-full',
      sizes: '(max-width: 1024px) 100vw, 42vw',
      delay: 90,
    },
    {
      id: 'slicing-trays',
      image: '/images/01_Xoai_say_deo_5_duong/album_photo_54.webp',
      imageAlt: {
        en: 'Workers wearing gloves arranging mango slices onto drying trays',
        vi: 'Công nhân sơ chế và xếp từng lát xoài lên khay sấy sạch',
      },
      caption: {
        en: 'Hygienic Slicing & Tray Staging',
        vi: 'Sơ Chế & Xếp Khay Sạch',
      },
      wrapperClass: 'lg:col-span-6',
      linkClass: 'aspect-[16/10]',
      sizes: '(max-width: 1024px) 100vw, 50vw',
      delay: 140,
    },
    {
      id: 'warehouse',
      image: '/images/export-warehouse-cartons.webp',
      imageAlt: {
        en: 'Palletized cartons inside clean finished goods warehouse',
        vi: 'Kho thành phẩm sạch sẽ với các lô thùng hàng xếp pallet',
      },
      caption: {
        en: 'Palletized Finished Warehouse',
        vi: 'Kho Thành Phẩm Xuất Xưởng',
      },
      wrapperClass: 'lg:col-span-6',
      linkClass: 'aspect-[16/10]',
      sizes: '(max-width: 1024px) 100vw, 50vw',
      delay: 200,
    },
  ];

  return (
    <section className="border-t border-[#E2EAE3] bg-[#FFFFFF] py-14 lg:py-20">
      <Container>
        <ScrollReveal>
          <EditorialHeading
            title={t({
              en: 'Orchards & Factory',
              vi: 'Vùng Nguyên Liệu & Nhà Máy',
            })}
          />
        </ScrollReveal>

        {/* 4-Image Visual Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {bentoTiles.map((tile) => (
            <ScrollReveal
              key={tile.id}
              delay={tile.delay}
              className={tile.wrapperClass}
            >
              <Link
                href="/factory"
                className={`group relative block w-full overflow-hidden rounded-2xl bg-[#F8FAF7] transition-shadow duration-300 hover:shadow-[0_16px_34px_-14px_rgba(27,77,46,0.22)] ${tile.linkClass}`}
              >
                <Image
                  src={tile.image}
                  alt={t(tile.imageAlt)}
                  fill
                  sizes={tile.sizes}
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-lg border border-[#E2EAE3]/80 bg-[#FFFFFF]/92 px-3.5 py-2 text-xs font-bold text-[#1B4D2E] shadow-sm backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-sm">
                  {t(tile.caption)}
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/factory"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4D2E] transition-colors hover:text-[#9E7B2F]"
            >
              <span>
                {t({
                  en: 'Explore Factory Process',
                  vi: 'Khám phá quy trình nhà máy',
                })}
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4D2E] transition-colors hover:text-[#9E7B2F]"
            >
              <span>
                {t({
                  en: 'Photo & Video Gallery',
                  vi: 'Thư viện ảnh & video',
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
  );
}
