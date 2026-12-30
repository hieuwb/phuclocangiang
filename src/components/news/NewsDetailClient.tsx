'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, Clock } from 'lucide-react';
import { NEWS_PAGE_CONTENT, type NewsArticle } from '@/data/news';
import type { ProductItem } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { RichText } from '@/components/ui/RichText';
import { FramedImage } from '@/components/ui/FramedImage';
import { formatPublishedDate } from '@/lib/format';

interface NewsDetailClientProps {
  article: NewsArticle;
  relatedArticles: NewsArticle[];
  relatedProducts?: ProductItem[];
}

export function NewsDetailClient({
  article,
  relatedArticles,
  relatedProducts = [],
}: NewsDetailClientProps) {
  const { locale, t } = useLanguage();

  const formatDate = (iso: string) => formatPublishedDate(iso, locale, 'long');

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* Article Header */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] pt-8 pb-10 sm:pt-10 sm:pb-12">
        <Container className="max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#475569]"
          >
            <Link href="/" className="hover:text-[#0B214B] hover:underline">
              {t(NEWS_PAGE_CONTENT.breadcrumbHome)}
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/news" className="hover:text-[#0B214B] hover:underline">
              {t(NEWS_PAGE_CONTENT.breadcrumbNews)}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate font-bold text-[#0B214B]">
              {t(article.title)}
            </span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569]">
            <span className="rounded border border-[#C9A24B]/50 bg-[#FFFFFF] px-3 py-1 font-bold uppercase tracking-wider text-[#9E7B2F]">
              {t(article.categoryLabel)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Calendar className="h-3.5 w-3.5 text-[#0B214B]" aria-hidden="true" />
              {formatDate(article.publishedAt)}
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Clock className="h-3.5 w-3.5 text-[#0B214B]" aria-hidden="true" />
              {article.readTimeMinutes} {t(NEWS_PAGE_CONTENT.minReadLabel)}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight text-[#0B214B] sm:text-3xl lg:text-4xl">
            {t(article.title)}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            {t(article.excerpt)}
          </p>
        </Container>
      </section>

      {/* Cover Image + Body */}
      <article className="py-10 lg:py-14">
        <Container className="max-w-4xl space-y-8">
          <ScrollReveal>
            <div className="overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB]">
              <div className="relative aspect-[4/3] w-full bg-[#F5F7FB]">
                <FramedImage
                  src={article.coverImage}
                  alt={t(article.coverAlt)}
                  fit={article.imageFit ?? 'contain'}
                  objectPosition={article.imagePosition}
                  priority
                  sizes="(max-width: 1024px) 100vw, 896px"
                />
              </div>
              <div className="border-t border-[#DCE3EE] bg-[#FFFFFF] px-4 py-2.5 text-xs font-medium text-[#475569]">
                {t(article.coverAlt)}
              </div>
            </div>
          </ScrollReveal>

          {/* Key Takeaways */}
          {article.keyTakeaways.length > 0 ? (
            <ScrollReveal delay={80}>
              <div className="rounded-2xl border border-[#DCE3EE] border-l-4 border-l-[#C9A24B] bg-[#F5F7FB] p-6">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0B214B]">
                  {t(NEWS_PAGE_CONTENT.takeawaysTitle)}
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {article.keyTakeaways.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[#0E1B33]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0B214B]"
                        aria-hidden="true"
                      />
                      <span>{t(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ) : null}

          {/* Sections (Rich-Text from Sanity or Local Structured Sections) */}
          {article.body && article.body[locale]?.length > 0 ? (
            <ScrollReveal>
              <RichText value={article.body[locale]} />
            </ScrollReveal>
          ) : (
            <div className="space-y-8">
              {article.sections.length >= 2 ? (
                <ScrollReveal>
                  <nav
                    aria-label={t({ vi: 'Mục lục bài viết', en: 'Table of contents' })}
                    className="rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-5 sm:p-6"
                  >
                    <h2 className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#0B214B]">
                      {t({ vi: 'Mục Lục Bài Viết', en: 'In This Guide' })}
                    </h2>
                    <ol className="mt-3 space-y-2 text-sm">
                      {article.sections.map((section, idx) => (
                        <li key={idx}>
                          <a
                            href={`#section-${idx}`}
                            className="inline-flex items-baseline gap-2 font-semibold text-[#0B214B] transition-colors hover:text-[#7D5E18] hover:underline"
                          >
                            <span className="text-xs font-bold tabular-nums text-[#7D5E18]">
                              {String(idx + 1).padStart(2, '0')}.
                            </span>
                            <span>{t(section.heading)}</span>
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                </ScrollReveal>
              ) : null}

              {article.sections.map((section, idx) => (
                <ScrollReveal key={idx}>
                  <section id={`section-${idx}`} className="scroll-mt-24 space-y-3">
                    <h2 className="text-xl font-extrabold text-[#0B214B] sm:text-2xl">
                      {t(section.heading)}
                    </h2>
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-base leading-relaxed text-[#475569]"
                      >
                        {t(paragraph)}
                      </p>
                    ))}
                  </section>
                </ScrollReveal>
              ))}
            </div>
          )}

          {/* Related Products Mentioned */}
          {relatedProducts.length > 0 ? (
            <ScrollReveal>
              <section className="rounded-2xl border border-[#DCE3EE] bg-[#F5F7FB] p-6 sm:p-7">
                <h2 className="text-base font-extrabold uppercase tracking-wider text-[#0B214B]">
                  {t(NEWS_PAGE_CONTENT.relatedProductsTitle)}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedProducts.map((product) => (
                    <Link
                      key={product.slug}
                      href={`/products/${product.slug}`}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C9A24B] hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]">
                        <FramedImage
                          src={product.image}
                          alt={t(product.imageAlt)}
                          fit={product.imageFit ?? 'contain'}
                          objectPosition={product.imagePosition}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                            {t(product.categoryLabel)}
                          </div>
                          <h3 className="mt-1 text-sm font-extrabold leading-snug text-[#0B214B] group-hover:underline">
                            {t(product.name)}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                            {t(product.shortDescription)}
                          </p>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#0B214B] group-hover:text-[#9E7B2F]">
                          <span>{t(NEWS_PAGE_CONTENT.viewProductLabel)}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          ) : null}

          {/* Contact Banner */}
          <ScrollReveal>
            <div className="rounded-2xl bg-[#0B214B] p-7 text-white sm:p-8">
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                <div className="max-w-xl">
                  <h2 className="text-lg font-extrabold text-white sm:text-xl">
                    {t(NEWS_PAGE_CONTENT.ctaTitle)}
                  </h2>
                  <p className="mt-1.5 text-sm text-white/85">
                    {t(NEWS_PAGE_CONTENT.ctaDescription)}
                  </p>
                </div>
                <Link
                  href="/contact#quote-form"
                  className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F4AF12] px-5 py-3 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                >
                  <span>{t(NEWS_PAGE_CONTENT.ctaButton)}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-4 text-xs font-semibold text-white/85">
                <Link
                  href="/oem-private-label"
                  className="transition-colors hover:text-[#F4AF12] hover:underline"
                >
                  {t({ vi: 'Gia công OEM & Nhãn riêng →', en: 'OEM & Private Label →' })}
                </Link>
                <Link
                  href="/wholesale-export"
                  className="transition-colors hover:text-[#F4AF12] hover:underline"
                >
                  {t({ vi: 'Sỉ tận xưởng & Xuất khẩu →', en: 'Wholesale & Export →' })}
                </Link>
                <Link
                  href="/catalog"
                  className="transition-colors hover:text-[#F4AF12] hover:underline"
                >
                  {t({ vi: 'Tải Catalog B2B (PDF) →', en: 'Download B2B Catalog PDF →' })}
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div>
            <Link
              href="/news"
              className="group inline-flex items-center gap-2 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>{t(NEWS_PAGE_CONTENT.backToNewsLabel)}</span>
            </Link>
          </div>
        </Container>
      </article>

      {/* Related Articles */}
      {relatedArticles.length > 0 ? (
        <section className="border-t border-[#DCE3EE] bg-[#F5F7FB] py-12 lg:py-16">
          <Container>
            <ScrollReveal>
              <h2 className="text-2xl font-extrabold text-[#0B214B]">
                {t(NEWS_PAGE_CONTENT.relatedTitle)}
              </h2>
            </ScrollReveal>
            <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((item, idx) => (
                <ScrollReveal key={item.slug} delay={idx * 80}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]">
                    <Link
                      href={`/news/${item.slug}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]"
                    >
                      <FramedImage
                        src={item.coverImage}
                        alt={t(item.coverAlt)}
                        fit={item.imageFit ?? 'contain'}
                        objectPosition={item.imagePosition}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                          {t(item.categoryLabel)}
                        </span>
                        <h3 className="mt-2 text-base font-extrabold text-[#0B214B]">
                          <Link href={`/news/${item.slug}`} className="hover:underline">
                            {t(item.title)}
                          </Link>
                        </h3>
                      </div>
                      <Link
                        href={`/news/${item.slug}`}
                        className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
                      >
                        <span>{t(NEWS_PAGE_CONTENT.readMoreLabel)}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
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
