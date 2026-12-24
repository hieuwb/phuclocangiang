'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';
import type { SiteFactoryTile } from '@/sanity/lib/fetchers';

const DEFAULT_FACTORY_TILES: SiteFactoryTile[] = [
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
    imageFit: 'contain',
  },
  {
    id: 'orchards',
    image: '/images/orchard-mango-sunlit-branch.webp',
    imageAlt: {
      en: 'Sunlit fresh mango clusters growing on trees in An Giang orchard',
      vi: 'Chùm xoài tươi đón nắng tại vùng nguyên liệu An Giang',
    },
    caption: {
      en: 'An Giang Mango Orchards',
      vi: 'Vùng Nguyên Liệu Xoài An Giang',
    },
    imageFit: 'contain',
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
    imageFit: 'contain',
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
    imageFit: 'contain',
  },
];

interface HomeFactorySummaryProps {
  tiles?: SiteFactoryTile[];
}

export function HomeFactorySummary({ tiles }: HomeFactorySummaryProps) {
  const { t } = useLanguage();
  const tileList = tiles && tiles.length > 0 ? tiles : DEFAULT_FACTORY_TILES;

  return (
    <section className="border-t border-[#DCE3EE] bg-[#FFFFFF] py-14 lg:py-20">
      <Container>
        <ScrollReveal>
          <EditorialHeading
            title={t({
              en: 'Orchards & Factory',
              vi: 'Vùng Nguyên Liệu & Nhà Máy',
            })}
          />
        </ScrollReveal>

        {/* Balanced 2x2 Visual Grid — Full Uncropped Images + Clean Captions Underneath */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {tileList.map((tile, idx) => (
            <ScrollReveal key={tile.id} delay={idx * 80}>
              <Link
                href="/factory"
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_30px_-14px_rgba(11,33,75,0.2)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]">
                  <FramedImage
                    src={tile.image}
                    alt={t(tile.imageAlt)}
                    fit={tile.imageFit ?? 'contain'}
                    objectPosition={tile.imagePosition}
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 290px"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="border-t border-[#DCE3EE] bg-[#FFFFFF] px-4 py-3 text-center text-xs font-bold text-[#0B214B] sm:text-sm">
                  {t(tile.caption)}
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
            <Link
              href="/factory"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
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
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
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
