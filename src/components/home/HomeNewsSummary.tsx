'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '@/data/news';
import { useLanguage } from '@/context/LanguageContext';
import { Container } from '@/components/ui/Container';
import { EditorialHeading } from '@/components/ui/EditorialHeading';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FramedImage } from '@/components/ui/FramedImage';

export function HomeNewsSummary({
  articles = NEWS_ARTICLES,
}: {
  articles?: NewsArticle[];
}) {
  const { locale, t } = useLanguage();
  const latestArticles = articles.slice(0, 3);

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
    <section className="border-t border-[#E2EAE3] bg-[#FFFFFF] py-14 lg:py-20">
      <Container>
        <ScrollReveal>
          <EditorialHeading title={t({ en: 'News', vi: 'Tin Tức' })} />
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {latestArticles.map((article, idx) => (
            <ScrollReveal key={article.slug} delay={idx * 90}>
              <Link
                href={`/news/${article.slug}`}
                className="group -m-2 block rounded-2xl border border-transparent p-2 transition-all duration-300 hover:-translate-y-1 hover:border-[#E2EAE3] hover:bg-[#F8FAF7]/70 hover:shadow-[0_12px_28px_-14px_rgba(27,77,46,0.16)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E2EAE3]/60 bg-[#F8FAF7]">
                  <FramedImage
                    src={article.coverImage}
                    alt={t(article.coverAlt)}
                    fit={article.imageFit ?? 'contain'}
                    objectPosition={article.imagePosition}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-3 text-xs font-medium text-[#485C50]">
                  {formatDate(article.publishedAt)}
                </div>

                <h3 className="mt-1.5 line-clamp-2 text-base font-extrabold leading-snug text-[#1B4D2E] transition-colors group-hover:text-[#143A22] sm:text-lg">
                  {t(article.title)}
                </h3>
              </Link>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={120}>
          <div className="mt-9 text-center">
            <Link
              href="/news"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1B4D2E] transition-colors hover:text-[#9E7B2F]"
            >
              <span>
                {t({
                  en: 'View All News',
                  vi: 'Xem tất cả tin tức',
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
