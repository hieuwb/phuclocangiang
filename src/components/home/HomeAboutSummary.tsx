'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { MangoDivider } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { FramedImage } from '@/components/ui/FramedImage';
import type { SiteAboutPhoto } from '@/sanity/lib/fetchers';

const DEFAULT_ABOUT_PHOTOS: SiteAboutPhoto[] = [
  {
    src: '/images/factory-entrance.webp',
    alt: {
      en: 'Phuc Loc An Giang Processing Plant in Thanh Loc, An Giang',
      vi: 'Nhà máy Chế biến Phúc Lộc An Giang tại Thạnh Lộc, An Giang',
    },
    imageFit: 'contain',
  },
  {
    src: '/images/orchard-mango-fresh-cut.webp',
    alt: {
      en: 'Fresh An Giang mango harvested at peak maturity',
      vi: 'Xoài tươi An Giang thu hoạch đúng độ chín tại vườn',
    },
    imageFit: 'contain',
  },
  {
    src: '/images/bulk-carton-mango-stacked-01.webp',
    alt: {
      en: 'Golden soft-dried mango slices packed cleanly inside bulk cartons',
      vi: 'Xoài sấy dẻo vàng óng xếp ngay ngắn trong thùng thành phẩm',
    },
    imageFit: 'contain',
  },
];

interface HomeAboutSummaryProps {
  photos?: SiteAboutPhoto[];
}

export function HomeAboutSummary({ photos }: HomeAboutSummaryProps) {
  const { t } = useLanguage();

  const photoList = photos && photos.length > 0 ? photos : DEFAULT_ABOUT_PHOTOS;

  const summaryParagraph = {
    en: 'PHUC LOC AN GIANG ONE MEMBER CO., LTD harvests ripe mangoes directly from An Giang orchards and processes them through our closed-loop cold-drying plant, preserving natural golden color and aroma for Vietnam domestic retail, wholesale, and international export.',
    vi: 'CÔNG TY TNHH MTV PHÚC LỘC AN GIANG thu mua xoài chín trực tiếp tại vùng trồng An Giang và chế biến trên dây chuyền sấy lạnh khép kín, giữ trọn màu vàng tự nhiên và hương vị đặc trưng phục vụ thị trường trong nước và xuất khẩu.',
  };

  return (
    <section className="bg-[#FFFFFF] py-14 lg:py-20">
      <Container>
        <ScrollReveal>
          <MangoDivider />

          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-[#2B4635]">
            {t(summaryParagraph)}
          </p>
        </ScrollReveal>

        {/* Clean Borderless Animated Key Figures Bar */}
        <ScrollReveal delay={80}>
          <div className="mx-auto mt-9 grid max-w-4xl grid-cols-2 gap-6 border-y border-[#E2EAE3] py-6 text-center sm:grid-cols-4">
            <div>
              <div className="text-2xl font-extrabold text-[#1B4D2E] sm:text-3xl">
                <AnimatedCounter target={8} suffix="+" />
              </div>
              <div className="mt-1 text-xs font-semibold text-[#485C50] sm:text-sm">
                {t({ en: 'Cold-Drying Chambers', vi: 'Buồng Sấy Lạnh' })}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-[#1B4D2E] sm:text-3xl">
                <AnimatedCounter target={100} suffix="%" />
              </div>
              <div className="mt-1 text-xs font-semibold text-[#485C50] sm:text-sm">
                {t({ en: 'An Giang Mangoes', vi: 'Xoài Tươi An Giang' })}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-[#1B4D2E] sm:text-3xl">
                15–18%
              </div>
              <div className="mt-1 text-xs font-semibold text-[#485C50] sm:text-sm">
                {t({ en: 'Target Moisture', vi: 'Độ Ẩm Chuẩn' })}
              </div>
            </div>

            <div>
              <div className="text-2xl font-extrabold text-[#1B4D2E] sm:text-3xl">
                <AnimatedCounter target={12} />
              </div>
              <div className="mt-1 text-xs font-semibold text-[#485C50] sm:text-sm">
                {t({ en: 'Months Shelf Life', vi: 'Tháng Hạn Sử Dụng' })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Staggered 3-Photo Strip (Uncropped Square Frames) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {photoList.map((photo, idx) => (
            <ScrollReveal key={`${photo.src}-${idx}`} delay={idx * 90}>
              <div className="group relative aspect-square w-full overflow-hidden rounded-xl border border-[#E2EAE3]/80 bg-[#F8FAF7] transition-shadow duration-300 hover:shadow-[0_14px_30px_-14px_rgba(27,77,46,0.22)]">
                <FramedImage
                  src={photo.src}
                  alt={t(photo.alt)}
                  fit={photo.imageFit ?? 'contain'}
                  objectPosition={photo.imagePosition}
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <div className="mt-8 text-center">
            <Link
              href="/about"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4D2E] transition-colors hover:text-[#9E7B2F]"
            >
              <span>
                {t({
                  en: 'Learn More',
                  vi: 'Tìm hiểu thêm',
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
