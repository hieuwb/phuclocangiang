'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileCheck2,
  Package,
  ShieldCheck,
} from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from '@/data/products';
import { COMPANY_INFO } from '@/data/company';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';
import type { LocalizedText } from '@/types/i18n';

const CATALOG_COPY = {
  eyebrow: {
    en: 'Product Catalog',
    vi: 'Danh Mục Sản Phẩm',
  } satisfies LocalizedText,
  title: {
    en: 'An Giang Cold-Dried Mango Portfolio',
    vi: 'Danh Mục Xoài Sấy Dẻo An Giang',
  } satisfies LocalizedText,
  description: {
    en: 'Direct factory supply for Vietnam domestic distributors, retail chains, foodservice kitchens, and international importers. Every line is available in retail pouches (100g–500g) or bulk cartons (5kg–10kg).',
    vi: 'Cung ứng trực tiếp từ nhà máy An Giang cho đại lý nội địa, hệ thống bán lẻ, bếp bánh F&B và đối tác xuất khẩu. Tất cả dòng sản phẩm đều linh hoạt đóng túi bán lẻ (100g–500g) hoặc thùng sỉ (5kg–10kg).',
  } satisfies LocalizedText,
  allTab: {
    en: 'All Products',
    vi: 'Tất Cả Sản Phẩm',
  } satisfies LocalizedText,
  specLabels: {
    moisture: { en: 'Moisture', vi: 'Độ ẩm' },
    packaging: { en: 'Packaging', vi: 'Đóng gói' },
    moq: { en: 'MOQ', vi: 'MOQ tối thiểu' },
  },
  actions: {
    viewSpecs: { en: 'View Full Specs', vi: 'Xem Thông Số' },
    quickQuote: { en: 'Quick Quote', vi: 'Báo Giá Nhanh' },
  },
  trustBar: [
    {
      icon: 'shield',
      title: { en: 'HACCP & ISO 22000', vi: 'HACCP & ISO 22000' },
      note: { en: 'Closed-loop cold-drying line', vi: 'Dây chuyền sấy lạnh khép kín' },
    },
    {
      icon: 'package',
      title: { en: 'Retail & Bulk Formats', vi: 'Túi Lẻ & Thùng Sỉ' },
      note: { en: '100g–500g pouches / 5kg–10kg cartons', vi: 'Túi 100g–500g / Thùng 5kg–10kg' },
    },
    {
      icon: 'award',
      title: { en: 'OEM Private Label', vi: 'Gia Công Nhãn Riêng' },
      note: { en: 'Custom artwork & nutrition panels', vi: 'In bao bì & bảng thành phần riêng' },
    },
    {
      icon: 'file',
      title: { en: 'Export Documentation', vi: 'Hồ Sơ Xuất Khẩu' },
      note: { en: 'C/O, Phyto, Health Cert & COA', vi: 'Đầy đủ C/O, Phyto, Y tế & COA' },
    },
  ],
  oemBanner: {
    eyebrow: {
      en: 'Custom Specifications & OEM',
      vi: 'Tùy Chỉnh Quy Cách & Gia Công OEM',
    } satisfies LocalizedText,
    title: {
      en: 'Need Custom Sugar Levels, Moisture, or Private Label Packaging?',
      vi: 'Cần Điều Chỉnh Độ Ngọt, Độ Ẩm Hoặc Bao Bì Thương Hiệu Riêng?',
    } satisfies LocalizedText,
    body: {
      en: 'Our An Giang production team tailors slice thickness, Brix balance, moisture targets, and multi-language pouch printing for both domestic retail and international export orders.',
      vi: 'Đội ngũ sản xuất tại An Giang hỗ trợ tùy chỉnh độ dày lát xoài, độ ngọt Brix, độ ẩm mục tiêu và in ấn túi đa ngôn ngữ cho cả đơn hàng nội địa lẫn xuất khẩu.',
    } satisfies LocalizedText,
    cta: {
      en: 'Request Custom Quote / Sample',
      vi: 'Yêu Cầu Báo Giá & Mẫu Thử',
    } satisfies LocalizedText,
    aboutLink: {
      en: 'Tour Our An Giang Factory',
      vi: 'Xem Quy Trình Nhà Máy',
    } satisfies LocalizedText,
  },
};

function renderTrustIcon(icon: string) {
  switch (icon) {
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-[#0B214B]" aria-hidden="true" />;
    case 'package':
      return <Package className="h-5 w-5 text-[#0B214B]" aria-hidden="true" />;
    case 'award':
      return <Award className="h-5 w-5 text-[#0B214B]" aria-hidden="true" />;
    default:
      return <FileCheck2 className="h-5 w-5 text-[#0B214B]" aria-hidden="true" />;
  }
}

export function ProductsListClient({
  products = PRODUCTS,
}: {
  products?: ProductItem[];
}) {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | ProductCategoryId>('all');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') {
      return products;
    }
    return products.filter((item) => item.categoryId === activeCategory);
  }, [activeCategory, products]);

  const activeCategoryMeta = useMemo(() => {
    if (activeCategory === 'all') return null;
    return PRODUCT_CATEGORIES.find((cat) => cat.id === activeCategory) ?? null;
  }, [activeCategory]);

  return (
    <div className="bg-[#FFFFFF]">
      {/* Page Hero */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                eyebrow={t(CATALOG_COPY.eyebrow)}
                title={t(CATALOG_COPY.title)}
                description={t(CATALOG_COPY.description)}
              />

              <div className="shrink-0">
                <Link
                  href="/contact#quote-form"
                  className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                >
                  <span>{t(CATALOG_COPY.oemBanner.cta)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* 4-Pillar Trust Strip */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CATALOG_COPY.trustBar.map((item, idx) => (
              <ScrollReveal key={idx} delay={idx * 75}>
                <div className="flex h-full items-start gap-3.5 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A24B] hover:shadow-sm">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EE] bg-[#F5F7FB]">
                    {renderTrustIcon(item.icon)}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#0B214B]">
                      {t(item.title)}
                    </p>
                    <p className="mt-0.5 text-xs text-[#475569]">{t(item.note)}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Filter Tabs + Product Cards */}
      <section className="bg-[#FFFFFF] py-12 lg:py-16">
        <Container>
          {/* Category Filter Bar */}
          <div className="flex flex-col gap-4 border-b border-[#DCE3EE] pb-6">
            <div
              role="tablist"
              aria-label={locale === 'en' ? 'Product categories' : 'Nhóm sản phẩm'}
              className="flex flex-wrap items-center gap-2.5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'all'}
                onClick={() => setActiveCategory('all')}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'border-[#0B214B] bg-[#0B214B] text-[#FFFFFF]'
                    : 'border-[#DCE3EE] bg-[#F5F7FB] text-[#0E1B33] hover:border-[#C9A24B] hover:text-[#0B214B]'
                }`}
              >
                <span>{t(CATALOG_COPY.allTab)}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 text-xs ${
                    activeCategory === 'all'
                      ? 'bg-[#FFFFFF]/20 text-[#FFFFFF]'
                      : 'bg-[#FFFFFF] text-[#475569]'
                  }`}
                >
                  {products.length}
                </span>
              </button>

              {PRODUCT_CATEGORIES.map((category) => {
                const count = products.filter(
                  (p) => p.categoryId === category.id,
                ).length;
                const isSelected = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category.id)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#0B214B] bg-[#0B214B] text-[#FFFFFF]'
                        : 'border-[#DCE3EE] bg-[#F5F7FB] text-[#0E1B33] hover:border-[#C9A24B] hover:text-[#0B214B]'
                    }`}
                  >
                    <span>{t(category.label)}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 text-xs ${
                        isSelected
                          ? 'bg-[#FFFFFF]/20 text-[#FFFFFF]'
                          : 'bg-[#FFFFFF] text-[#475569]'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeCategoryMeta ? (
              <p className="text-sm text-[#475569]">
                {t(activeCategoryMeta.description)}
              </p>
            ) : null}
          </div>

          {/* Product Grid */}
          <div
            key={activeCategory}
            className="animate-fade-up mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredProducts.map((product) => (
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
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <span className="inline-flex items-center rounded-md border border-[#DCE3EE] bg-[#F5F7FB] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                      {t(product.categoryLabel)}
                    </span>

                    <h2 className="mt-3 text-lg font-extrabold leading-snug text-[#0B214B]">
                      <Link
                        href={`/products/${product.slug}`}
                        className="transition-colors hover:text-[#9E7B2F]"
                      >
                        {t(product.name)}
                      </Link>
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {t(product.shortDescription)}
                    </p>
                  </div>

                  {/* Key Specs Preview: Moisture, Packaging, MOQ */}
                  <dl className="mt-5 space-y-2.5 rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] p-4 text-xs">
                    <div className="flex items-start justify-between gap-3 border-b border-[#DCE3EE] pb-2">
                      <dt className="shrink-0 font-bold uppercase tracking-wider text-[#475569]">
                        {t(CATALOG_COPY.specLabels.moisture)}
                      </dt>
                      <dd className="text-right font-bold text-[#0E1B33]">
                        {t(product.specs.moisture)}
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-3 border-b border-[#DCE3EE] pb-2">
                      <dt className="shrink-0 font-bold uppercase tracking-wider text-[#475569]">
                        {t(CATALOG_COPY.specLabels.packaging)}
                      </dt>
                      <dd className="text-right font-semibold text-[#0E1B33]">
                        {t(product.specs.packaging)}
                      </dd>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <dt className="shrink-0 font-bold uppercase tracking-wider text-[#475569]">
                        {t(CATALOG_COPY.specLabels.moq)}
                      </dt>
                      <dd className="text-right font-bold text-[#0B214B]">
                        {t(product.specs.moq)}
                      </dd>
                    </div>
                  </dl>

                  {/* Card Actions */}
                  <div className="mt-auto flex flex-wrap items-center gap-3 pt-5">
                    <Link
                      href={`/products/${product.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#0B214B] bg-[#FFFFFF] px-4 py-2.5 text-xs font-bold text-[#0B214B] transition-all duration-200 hover:bg-[#0B214B] hover:text-[#FFFFFF]"
                    >
                      <span>{t(CATALOG_COPY.actions.viewSpecs)}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <Link
                      href={`/contact?product=${product.slug}#quote-form`}
                      className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#F4AF12] px-4 py-2.5 text-xs font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-sm"
                    >
                      {t(CATALOG_COPY.actions.quickQuote)}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Bottom Custom Order & Direct Supply Section */}
      <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-14 lg:py-16">
        <Container>
          <ScrollReveal>
            <div className="rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#9E7B2F]">
                  <span className="h-0.5 w-6 bg-[#C9A24B]" aria-hidden="true" />
                  <span>{t(CATALOG_COPY.oemBanner.eyebrow)}</span>
                </div>
                <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-[#0B214B] sm:text-3xl">
                  {t(CATALOG_COPY.oemBanner.title)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {t(CATALOG_COPY.oemBanner.body)}
                </p>

                <ul className="mt-5 grid grid-cols-1 gap-2.5 text-sm text-[#0E1B33] sm:grid-cols-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                    <span>
                      {locale === 'en'
                        ? 'Retail Pouches: 100g – 500g zipper bags'
                        : 'Túi bán lẻ: Túi zipper 100g – 500g'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                    <span>
                      {locale === 'en'
                        ? 'Bulk Cartons: 5kg / 10kg PE-lined or vacuum'
                        : 'Thùng sỉ: 5kg / 10kg lót PE hoặc hút chân không'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
                <Link
                  href="/contact#quote-form"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-6 py-3.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md lg:w-auto"
                >
                  <span>{t(CATALOG_COPY.oemBanner.cta)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/catalog"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#0B214B] bg-[#FFFFFF] px-6 py-3 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F5F7FB] lg:w-auto"
                >
                  <span>
                    {locale === 'en'
                      ? 'View & Download PDF Catalog'
                      : 'Xem & Tải Catalog PDF'}
                  </span>
                </Link>

                <Link
                  href="/about"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#DCE3EE] bg-[#F5F7FB] px-6 py-3 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B214B] lg:w-auto"
                >
                  <span>{t(CATALOG_COPY.oemBanner.aboutLink)}</span>
                </Link>

                <p className="text-xs text-[#475569] lg:text-right">
                  {locale === 'en' ? 'Direct sales desk: ' : 'Phòng kinh doanh: '}
                  <a
                    href={`mailto:${COMPANY_INFO.contact.email}`}
                    className="font-bold text-[#0B214B] hover:underline"
                  >
                    {COMPANY_INFO.contact.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}
