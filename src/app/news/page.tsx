import type { Metadata } from 'next';
import { NewsListClient } from '@/components/news/NewsListClient';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  NEWS_METADATA,
  buildArticleListJsonLd,
  buildBreadcrumbJsonLd,
} from '@/lib/seo';
import { getNewsArticles } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = NEWS_METADATA;

export default async function NewsPage() {
  const articles = await getNewsArticles();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Tin tức', path: '/news' },
  ]);
  const articleListJsonLd = buildArticleListJsonLd(articles);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={articleListJsonLd} />
      <NewsListClient articles={articles} />
    </>
  );
}
