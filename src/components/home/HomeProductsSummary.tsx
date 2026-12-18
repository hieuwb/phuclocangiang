'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, type ProductItem } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';

type ProductTabId = 'dried' | 'formats' | 'all';

export function HomeProductsSummary({
  products = PRODUCTS,
}: {
  products?: ProductItem[];
}) {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<ProductTabId>('dried');

  const tabs: Array<{ id: ProductTabId; label: { en: string; vi: string } }> = [
    {
      id: 'dried',
      label: { en: 'Soft-Dried Mango', vi: 'Xoài Sấy Dẻo' },
    },
    {
      id: 'formats',
      label: { en: 'Retail & Bulk Formats', vi: 'Đóng Gói & Thùng Sỉ' },
    },
    {
      id: 'all',
      label: { en: 'All Products', vi: 'Tất Cả' },
    },
  ];

  const driedLines = products.filter(
    (item) => item.categoryId === 'soft-dried' || item.categoryId === 'seasoned',
  );
  const formatLines = products.filter(
    (item) => item.categoryId === 'oem-retail' || item.categoryId === 'bulk-foodservice',
  );

  const visibleProducts =
    activeTab === 'dried'
      ? (driedLines.length > 0 ? driedLines.slice(0, 3) : products.slice(0, 3))
      : activeTab === 'formats'
        ? (formatLines.length > 0 ? formatLines.slice(0, 3) : products.slice(3, 6))
        : products;

  return (
    <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-20">
      <Container>
        <ScrollReveal>
          <EditorialHeading
            title={t({
              en: 'Our Products',
              vi: 'Sản Phẩm Chủ Lực',
            })}
          />

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label={t({
              en: 'Filter product showcase',
              vi: 'Lọc danh mục sản phẩm',
            })}
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          >
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-5 py-2 text-xs font-bold transition-all duration-200 sm:text-sm cursor-pointer ${
                    isSelected
                      ? 'bg-[#0B214B] text-white shadow-sm'
                      : 'border border-[#DCE3EE] bg-[#FFFFFF] text-[#475569] hover:border-[#C9A24B] hover:text-[#0B214B]'
                  }`}
                >
                  {t(tab.label)}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Product Grid */}
        <div
          key={activeTab}
          className="animate-fade-up mt-10 grid grid-cols-1 gap-7 md:grid-cols-3"
        >
          {visibleProducts.map((product) => {
            const isDriedLine =
              product.categoryId === 'soft-dried' ||
              product.categoryId === 'seasoned';

            return (
              <article
                key={product.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]"
                >
                  <FramedImage
                    src={product.image}
                    alt={t(product.imageAlt)}
                    fit={product.imageFit ?? 'contain'}
                    objectPosition={product.imagePosition}
                    sizes="(max-width: 768px) 92vw, 384px"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                {/* Sliding Golden Accent Bar */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full origin-left scale-x-0 bg-[#F4AF12] transition-transform duration-300 group-hover:scale-x-100"
                />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-base font-extrabold leading-snug text-[#0B214B] transition-colors group-hover:text-[#071633] sm:text-lg">
                      <Link href={`/products/${product.slug}`}>
                        {t(product.name)}
                      </Link>
                    </h3>

                    <p className="mt-2 text-xs leading-relaxed text-[#1E3357] sm:text-sm">
                      <span className="font-bold text-[#0B214B]">
                        {t({ en: 'Ingredients', vi: 'Thành phần' })}:
                      </span>{' '}
                      {t(product.specs.ingredients)}
                    </p>
                  </div>

                  <p className="mt-3 border-t border-[#DCE3EE] pt-3 text-xs font-medium text-[#475569]">
                    {isDriedLine ? (
                      <>
                        {t({ en: 'Moisture', vi: 'Độ ẩm' })}{' '}
                        {t(product.specs.moisture)} &middot;{' '}
                        {t({ en: 'Shelf life', vi: 'HSD' })}{' '}
                        {t(product.specs.shelfLife)}
                      </>
                    ) : (
                      t(product.specs.packaging)
                    )}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <ScrollReveal delay={120}>
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
            >
              <span>
                {t({
                  en: 'View All Products',
                  vi: 'Xem Tất Cả Sản Phẩm',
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
