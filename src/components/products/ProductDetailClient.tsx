'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FileText,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import type { NewsArticle } from '@/data/news';
import type { ProductItem } from '@/data/products';
import { COMPANY_INFO } from '@/data/company';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';
import type { LocalizedText } from '@/types/i18n';

interface ProductDetailClientProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
  relatedArticles?: NewsArticle[];
}

const DETAIL_COPY = {
  breadcrumbHome: { en: 'Home', vi: 'Trang chủ' } satisfies LocalizedText,
  breadcrumbProducts: { en: 'Products', vi: 'Sản phẩm' } satisfies LocalizedText,
  highlightsTitle: {
    en: 'Key Product Advantages',
    vi: 'Ưu Điểm Nổi Bật',
  } satisfies LocalizedText,
  cutStyleLabel: { en: 'Cut Format', vi: 'Kiểu cắt' } satisfies LocalizedText,
  tradeTermsLabel: { en: 'Delivery Terms', vi: 'Điều kiện giao hàng' } satisfies LocalizedText,
  primaryCta: {
    en: 'Request Quote / Get Sample',
    vi: 'Nhận Báo Giá / Đăng Ký Mẫu Thử',
  } satisfies LocalizedText,
  backToCatalog: {
    en: 'Back to All Products',
    vi: 'Quay Lại Danh Mục',
  } satisfies LocalizedText,
  directContactTitle: {
    en: 'Direct Factory Contact (Hotline, WhatsApp & Zalo)',
    vi: 'Liên Hệ Trực Tiếp Nhà Máy (SĐT, WhatsApp & Zalo)',
  } satisfies LocalizedText,
  directContactNote: {
    en: 'Speak directly with our An Giang sales team for domestic distribution or export orders.',
    vi: 'Trao đổi trực tiếp với bộ phận kinh doanh tại An Giang cho đơn hàng nội địa và xuất khẩu.',
  } satisfies LocalizedText,
  specSection: {
    eyebrow: {
      en: 'Technical Specifications',
      vi: 'Thông Số Kỹ Thuật',
    } satisfies LocalizedText,
    title: {
      en: 'Product Specification & Packaging Table',
      vi: 'Bảng Thông Số Sản Phẩm & Quy Cách Đóng Gói',
    } satisfies LocalizedText,
    description: {
      en: 'Standardized quality parameters for domestic retail, wholesale distribution, and international import compliance.',
      vi: 'Thông số tiêu chuẩn hóa phục vụ phân phối bán lẻ trong nước, bán sỉ và hồ sơ nhập khẩu quốc tế.',
    } satisfies LocalizedText,
  },
  specRows: {
    ingredients: { en: 'Ingredients', vi: 'Thành phần' },
    moisture: { en: 'Moisture', vi: 'Độ ẩm' },
    brix: { en: 'Brix', vi: 'Độ ngọt (Brix)' },
    shelfLife: { en: 'Shelf Life', vi: 'Hạn sử dụng' },
    packaging: { en: 'Packaging', vi: 'Quy cách đóng gói' },
    moq: { en: 'MOQ', vi: 'Số lượng tối thiểu (MOQ)' },
    origin: { en: 'Origin', vi: 'Xuất xứ' },
    storage: { en: 'Storage', vi: 'Hướng dẫn bảo quản' },
    nutrition: { en: 'Nutrition (per 100g)', vi: 'Dinh dưỡng (100g)' },
    tcbsp: { en: 'Product Declaration', vi: 'Số tự công bố (TCBSP)' },
  },
  certReminder: {
    en: 'Supported by ISO 22000:2018 (IAF / BoA), HACCP, and FDA export readiness standards.',
    vi: 'Đạt chứng nhận ISO 22000:2018 (IAF / BoA), HACCP và tiêu chuẩn tuân thủ xuất khẩu FDA.',
  } satisfies LocalizedText,
  guidesSection: {
    eyebrow: {
      en: 'Buyer & Export Resources',
      vi: 'Tài Liệu Tham Khảo B2B',
    } satisfies LocalizedText,
    title: {
      en: 'Related B2B Guides',
      vi: 'Tài Liệu & Kiến Thức B2B Liên Quan',
    } satisfies LocalizedText,
    readGuide: {
      en: 'Read Guide',
      vi: 'Đọc Hướng Dẫn',
    } satisfies LocalizedText,
    catalogLink: {
      en: 'Download B2B Catalog PDF',
      vi: 'Tải Catalog B2B (PDF)',
    } satisfies LocalizedText,
  },
  relatedSection: {
    eyebrow: {
      en: 'More From Our Plant',
      vi: 'Sản Phẩm Liên Quan',
    } satisfies LocalizedText,
    title: {
      en: 'Related Dried Mango Products',
      vi: 'Các Dòng Xoài Sấy Khác Tại Nhà Máy',
    } satisfies LocalizedText,
    viewProduct: {
      en: 'View Specs',
      vi: 'Xem Chi Tiết',
    } satisfies LocalizedText,
  },
};

export function ProductDetailClient({
  product,
  relatedProducts,
  relatedArticles = [],
}: ProductDetailClientProps) {
  const { locale, t } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const galleryImages = product.gallery.length > 0 ? product.gallery : [product.image];
  const currentImage = galleryImages[activeImageIndex] ?? product.image;

  const specificationRows: { key: string; label: LocalizedText; value: LocalizedText }[] = [
    { key: 'ingredients', label: DETAIL_COPY.specRows.ingredients, value: product.specs.ingredients },
    { key: 'moisture', label: DETAIL_COPY.specRows.moisture, value: product.specs.moisture },
    { key: 'brix', label: DETAIL_COPY.specRows.brix, value: product.specs.brix },
    { key: 'shelfLife', label: DETAIL_COPY.specRows.shelfLife, value: product.specs.shelfLife },
    { key: 'packaging', label: DETAIL_COPY.specRows.packaging, value: product.specs.packaging },
    { key: 'moq', label: DETAIL_COPY.specRows.moq, value: product.specs.moq },
    { key: 'origin', label: DETAIL_COPY.specRows.origin, value: product.specs.origin },
    { key: 'storage', label: DETAIL_COPY.specRows.storage, value: product.specs.storage },
    ...(product.nutritionPer100g
      ? [{ key: 'nutrition', label: DETAIL_COPY.specRows.nutrition, value: product.nutritionPer100g }]
      : []),
    ...(product.tcbspCode
      ? [{ key: 'tcbsp', label: DETAIL_COPY.specRows.tcbsp, value: { en: product.tcbspCode, vi: product.tcbspCode } }]
      : []),
  ];

  return (
    <div className="bg-[#FFFFFF]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#DCE3EE] bg-[#F5F7FB]">
        <Container className="py-3.5">
          <nav
            aria-label={locale === 'en' ? 'Breadcrumb' : 'Đường dẫn'}
            className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#475569] sm:text-sm"
          >
            <Link href="/" className="transition-colors hover:text-[#0B214B]">
              {t(DETAIL_COPY.breadcrumbHome)}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#9E7B2F]" aria-hidden="true" />
            <Link href="/products" className="transition-colors hover:text-[#0B214B]">
              {t(DETAIL_COPY.breadcrumbProducts)}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#9E7B2F]" aria-hidden="true" />
            <span className="font-bold text-[#0B214B]">{t(product.name)}</span>
          </nav>
        </Container>
      </div>

      {/* Main Product Hero: Gallery + Summary & Direct Contact */}
      <section className="overflow-x-hidden bg-[#FFFFFF] py-10 lg:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left: Multi-Image Gallery Switcher */}
            <ScrollReveal direction="left" className="lg:col-span-6 space-y-4">
              <div
                key={currentImage}
                className="animate-fade-up relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB]"
              >
                <FramedImage
                  src={currentImage}
                  alt={t(product.imageAlt)}
                  fit={product.imageFit ?? 'contain'}
                  objectPosition={product.imagePosition}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>

              {galleryImages.length > 1 ? (
                <div
                  className="grid grid-cols-4 gap-3"
                  role="group"
                  aria-label={locale === 'en' ? 'Product gallery thumbnails' : 'Thư viện ảnh sản phẩm'}
                >
                  {galleryImages.map((imgSrc, idx) => {
                    const isSelected = idx === activeImageIndex;
                    return (
                      <button
                        key={`${imgSrc}-${idx}`}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`${t(product.name)} — ${locale === 'en' ? 'Photo' : 'Ảnh'} ${idx + 1}`}
                        aria-pressed={isSelected}
                        className={`relative aspect-square overflow-hidden rounded-xl border-2 bg-[#F5F7FB] transition-all duration-200 hover:scale-[1.03] cursor-pointer ${
                          isSelected
                            ? 'border-[#0B214B] ring-2 ring-[#C9A24B]/40'
                            : 'border-[#DCE3EE] opacity-80 hover:border-[#C9A24B] hover:opacity-100'
                        }`}
                      >
                        <FramedImage
                          src={imgSrc}
                          alt={`${t(product.name)} ${idx + 1}`}
                          fit="contain"
                          paddingClassName="p-1"
                          sizes="150px"
                        />
                      </button>
                    );
                  })}
                </div>
              ) : null}

              <div className="pt-2">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
                >
                  <ArrowLeft
                    className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  <span>{t(DETAIL_COPY.backToCatalog)}</span>
                </Link>
              </div>
            </ScrollReveal>

            {/* Right: Info, Highlights, Mango CTA & Direct Contact */}
            <ScrollReveal
              direction="right"
              delay={80}
              className="lg:col-span-6 space-y-6"
            >
              <div>
                <span className="inline-flex items-center rounded-md border border-[#DCE3EE] bg-[#F5F7FB] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#9E7B2F]">
                  {t(product.categoryLabel)}
                </span>

                <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B214B] sm:text-3xl lg:text-4xl">
                  {t(product.name)}
                </h1>

                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  {t(product.fullDescription)}
                </p>
              </div>

              {/* Quick Meta Tags */}
              <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#DCE3EE] bg-[#F5F7FB] p-4 sm:grid-cols-2">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                    {t(DETAIL_COPY.cutStyleLabel)}
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-[#0E1B33]">
                    {t(product.cutStyle)}
                  </p>
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                    {t(DETAIL_COPY.tradeTermsLabel)}
                  </span>
                  <p className="mt-0.5 text-sm font-bold text-[#0E1B33]">
                    {t(product.tradeTerms)}
                  </p>
                </div>
              </div>

              {/* Highlights List */}
              <div>
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0B214B]">
                  {t(DETAIL_COPY.highlightsTitle)}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {product.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0E1B33]">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B214B]"
                        aria-hidden="true"
                      />
                      <span>{t(highlight)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Prominent Mango CTA */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Link
                  href={`/contact?product=${product.slug}#quote-form`}
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#F4AF12] px-6 py-4 text-base font-extrabold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                >
                  <span>{t(DETAIL_COPY.primaryCta)}</span>
                  <ArrowRight
                    className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Direct WhatsApp & Hotline Quick Contact Card */}
              <div className="rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-5">
                <h2 className="text-sm font-extrabold text-[#0B214B]">
                  {t(DETAIL_COPY.directContactTitle)}
                </h2>
                <p className="mt-1 text-xs text-[#475569]">
                  {t(DETAIL_COPY.directContactNote)}
                </p>

                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {COMPANY_INFO.contact.hotlines.map((phone) => (
                    <a
                      key={phone.href}
                      href={phone.href}
                      className="flex items-center gap-2.5 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-bold text-[#0E1B33] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B214B] hover:text-[#0B214B]"
                    >
                      <Phone className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                      <span>
                        {t(phone.label)}: {phone.display}
                      </span>
                    </a>
                  ))}

                  {COMPANY_INFO.contact.whatsapps.map((wa) => (
                    <a
                      key={wa.href}
                      href={wa.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-bold text-[#0E1B33] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B214B] hover:text-[#0B214B]"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                      <span>
                        {t(wa.label)}: {wa.display}
                      </span>
                    </a>
                  ))}

                  {COMPANY_INFO.contact.zalos.map((zalo) => (
                    <a
                      key={zalo.href}
                      href={zalo.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-bold text-[#0E1B33] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B214B] hover:text-[#0B214B]"
                    >
                      <MessageSquare className="h-4 w-4 shrink-0 text-[#0B214B]" aria-hidden="true" />
                      <span>
                        {t(zalo.label)}: {zalo.display}
                      </span>
                    </a>
                  ))}
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs text-[#475569]">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#9E7B2F]" aria-hidden="true" />
                  <a
                    href={`mailto:${COMPANY_INFO.contact.email}`}
                    className="font-semibold text-[#0B214B] hover:underline"
                  >
                    {COMPANY_INFO.contact.email}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      {/* Mandatory Specification Table Section */}
      <section className="border-y border-[#DCE3EE] bg-[#F5F7FB] py-12 lg:py-16">
        <Container>
          <ScrollReveal>
            <SectionHeading
              eyebrow={t(DETAIL_COPY.specSection.eyebrow)}
              title={t(DETAIL_COPY.specSection.title)}
              description={t(DETAIL_COPY.specSection.description)}
            />

            <div className="mt-8 overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF]">
              <table className="w-full border-collapse text-left">
                <tbody className="divide-y divide-[#DCE3EE]">
                  {specificationRows.map((row, idx) => (
                    <tr
                      key={row.key}
                      className={`transition-colors hover:bg-[#F5F7FB] ${
                        idx % 2 === 0 ? 'bg-[#FFFFFF]' : 'bg-[#F5F7FB]/60'
                      }`}
                    >
                      <th
                        scope="row"
                        className="w-1/3 px-5 py-4 align-top text-xs font-extrabold uppercase tracking-wider text-[#0B214B] sm:w-64 sm:px-6 sm:text-sm"
                      >
                        {t(row.label)}
                      </th>
                      <td className="px-5 py-4 text-sm font-medium leading-relaxed text-[#0E1B33] sm:px-6">
                        {t(row.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:px-6">
              <div className="flex items-center gap-2.5 text-xs font-medium text-[#475569] sm:text-sm">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#0B214B]" aria-hidden="true" />
                <span>{t(DETAIL_COPY.certReminder)}</span>
              </div>

              <Link
                href={`/contact?product=${product.slug}#quote-form`}
                className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#F4AF12] px-5 py-2.5 text-xs font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md sm:text-sm"
              >
                <span>{t(DETAIL_COPY.primaryCta)}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Related B2B Guides Section */}
      {relatedArticles.length > 0 ? (
        <section className="border-b border-[#DCE3EE] bg-[#FFFFFF] py-12 lg:py-16">
          <Container>
            <ScrollReveal>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  eyebrow={t(DETAIL_COPY.guidesSection.eyebrow)}
                  title={t(DETAIL_COPY.guidesSection.title)}
                />

                <Link
                  href="/catalog"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#0B214B] bg-[#F5F7FB] px-4 py-2 text-xs font-bold text-[#0B214B] transition-colors hover:bg-[#0B214B] hover:text-white sm:text-sm"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{t(DETAIL_COPY.guidesSection.catalogLink)}</span>
                </Link>
              </div>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((article, idx) => (
                <ScrollReveal key={article.slug} delay={idx * 80}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A24B] hover:bg-[#FFFFFF] hover:shadow-md">
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                        <span className="inline-flex items-center gap-1.5">
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          {t(article.categoryLabel)}
                        </span>
                        <span className="tabular-nums text-[#475569]">
                          {article.readTimeMinutes} min
                        </span>
                      </div>

                      <h3 className="mt-3 text-base font-extrabold leading-snug text-[#0B214B]">
                        <Link
                          href={`/news/${article.slug}`}
                          className="transition-colors hover:text-[#9E7B2F]"
                        >
                          {t(article.title)}
                        </Link>
                      </h3>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {t(article.excerpt)}
                      </p>

                      <div className="mt-auto pt-4">
                        <Link
                          href={`/news/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F] sm:text-sm"
                        >
                          <span>{t(DETAIL_COPY.guidesSection.readGuide)}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* Related Products Section */}
      {relatedProducts.length > 0 ? (
        <section className="bg-[#FFFFFF] py-12 lg:py-16">
          <Container>
            <ScrollReveal>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <SectionHeading
                  eyebrow={t(DETAIL_COPY.relatedSection.eyebrow)}
                  title={t(DETAIL_COPY.relatedSection.title)}
                />

                <Link
                  href="/products"
                  className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
                >
                  <span>{t(DETAIL_COPY.backToCatalog)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </ScrollReveal>

            <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
              {relatedProducts.map((related, idx) => (
                <ScrollReveal key={related.slug} delay={idx * 90}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]">
                    <Link
                      href={`/products/${related.slug}`}
                      className="relative block aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]"
                    >
                      <FramedImage
                        src={related.image}
                        alt={t(related.imageAlt)}
                        fit={related.imageFit ?? 'contain'}
                        objectPosition={related.imagePosition}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col p-5">
                      <span className="inline-flex w-fit items-center rounded-md border border-[#DCE3EE] bg-[#F5F7FB] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(related.categoryLabel)}
                      </span>

                      <h3 className="mt-2.5 text-base font-extrabold text-[#0B214B]">
                        <Link
                          href={`/products/${related.slug}`}
                          className="transition-colors hover:text-[#9E7B2F]"
                        >
                          {t(related.name)}
                        </Link>
                      </h3>

                      <p className="mt-2 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {t(related.shortDescription)}
                      </p>

                      <div className="mt-auto pt-4">
                        <Link
                          href={`/products/${related.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F] sm:text-sm"
                        >
                          <span>{t(DETAIL_COPY.relatedSection.viewProduct)}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </div>
  );
}
