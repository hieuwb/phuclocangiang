'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import {
  NEWS_ARTICLES,
  NEWS_CATEGORIES,
  NEWS_PAGE_CONTENT,
  type NewsArticle,
  type NewsCategoryId,
} from '@/data/news';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';

export function NewsListClient({
  articles = NEWS_ARTICLES,
}: {
  articles?: NewsArticle[];
}) {
  const { locale, t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<NewsCategoryId>('all');

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') return articles;
    return articles.filter((article) => article.category === activeCategory);
  }, [activeCategory, articles]);

  const featuredArticle = filteredArticles[0];
  const remainingArticles = filteredArticles.slice(1);

  const formatDate = (iso: string) => {
    try {
      return new Intl.DateTimeFormat(locale === 'vi' ? 'vi-VN' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(iso));
    } catch {
      return iso;
    }
  };

  return (
    <div className="bg-[#FFFFFF] text-[#0E1B33]">
      {/* Page Header & Category Filter */}
      <section className="border-b border-[#DCE3EE] bg-[#F5F7FB] pt-8 pb-12 sm:pt-10 sm:pb-14">
        <Container>
          <ScrollReveal>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex items-center gap-2 text-xs font-semibold text-[#475569]"
            >
              <Link href="/" className="hover:text-[#0B214B] hover:underline">
                {t(NEWS_PAGE_CONTENT.breadcrumbHome)}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-bold text-[#0B214B]">
                {t(NEWS_PAGE_CONTENT.breadcrumbNews)}
              </span>
            </nav>

            <SectionHeading
              eyebrow={t(NEWS_PAGE_CONTENT.eyebrow)}
              title={t(NEWS_PAGE_CONTENT.title)}
              description={t(NEWS_PAGE_CONTENT.subtitle)}
            />

            <div
              className="mt-8 flex flex-wrap gap-2.5"
              role="tablist"
              aria-label="News categories"
            >
              {NEWS_CATEGORIES.map((category) => {
                const active = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category.id)}
                    className={`rounded-lg border px-4 py-2 text-xs font-bold tracking-wide transition-all duration-200 sm:text-sm cursor-pointer ${
                      active
                        ? 'border-[#0B214B] bg-[#0B214B] text-white shadow-sm'
                        : 'border-[#DCE3EE] bg-[#FFFFFF] text-[#475569] hover:border-[#C9A24B] hover:text-[#0B214B]'
                    }`}
                  >
                    {t(category.label)}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </Container>
      </section>

      {/* Featured + Article Cards */}
      <section className="bg-[#FFFFFF] py-12 lg:py-16">
        <Container key={activeCategory} className="animate-fade-up space-y-10">
          {featuredArticle ? (
            <ScrollReveal>
              <article className="group grid grid-cols-1 overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)] lg:grid-cols-12">
                <Link
                  href={`/news/${featuredArticle.slug}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB] lg:col-span-6 lg:aspect-auto lg:min-h-[340px]"
                >
                  <FramedImage
                    src={featuredArticle.coverImage}
                    alt={t(featuredArticle.coverAlt)}
                    fit={featuredArticle.imageFit ?? 'contain'}
                    objectPosition={featuredArticle.imagePosition}
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 rounded-md bg-[#0B214B] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#F4AF12]">
                    {t(NEWS_PAGE_CONTENT.featuredLabel)}
                  </span>
                </Link>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#475569]">
                      <span className="rounded border border-[#DCE3EE] bg-[#F5F7FB] px-2.5 py-1 font-bold uppercase tracking-wider text-[#9E7B2F]">
                        {t(featuredArticle.categoryLabel)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#0B214B]" aria-hidden="true" />
                        {formatDate(featuredArticle.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#0B214B]" aria-hidden="true" />
                        {featuredArticle.readTimeMinutes} {t(NEWS_PAGE_CONTENT.minReadLabel)}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl font-extrabold leading-snug text-[#0B214B]">
                      <Link
                        href={`/news/${featuredArticle.slug}`}
                        className="hover:underline"
                      >
                        {t(featuredArticle.title)}
                      </Link>
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                      {t(featuredArticle.excerpt)}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#DCE3EE]">
                    <Link
                      href={`/news/${featuredArticle.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#F4AF12] px-5 py-2.5 text-sm font-bold text-[#0B214B] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D9990C] hover:shadow-md"
                    >
                      <span>{t(NEWS_PAGE_CONTENT.readMoreLabel)}</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ) : null}

          {remainingArticles.length > 0 ? (
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
              {remainingArticles.map((article, idx) => (
                <ScrollReveal key={article.slug} delay={idx * 80}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE3EE] bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#C9A24B] hover:shadow-[0_14px_34px_-12px_rgba(11,33,75,0.16)]">
                    <Link
                      href={`/news/${article.slug}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F7FB]"
                    >
                      <FramedImage
                        src={article.coverImage}
                        alt={t(article.coverAlt)}
                        fit={article.imageFit ?? 'contain'}
                        objectPosition={article.imagePosition}
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#475569]">
                          <span className="rounded border border-[#DCE3EE] bg-[#F5F7FB] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#9E7B2F]">
                            {t(article.categoryLabel)}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[#0B214B]" aria-hidden="true" />
                            {formatDate(article.publishedAt)}
                          </span>
                        </div>

                        <h3 className="mt-3 text-lg font-extrabold leading-snug text-[#0B214B]">
                          <Link
                            href={`/news/${article.slug}`}
                            className="hover:underline"
                          >
                            {t(article.title)}
                          </Link>
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {t(article.excerpt)}
                        </p>
                      </div>

                      <div className="mt-5 border-t border-[#DCE3EE] pt-4">
                        <Link
                          href={`/news/${article.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B214B] transition-colors hover:text-[#9E7B2F]"
                        >
                          <span>{t(NEWS_PAGE_CONTENT.readMoreLabel)}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          ) : null}
        </Container>
      </section>
    </div>
  );
}
