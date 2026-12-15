import type { Metadata } from 'next';
import { NewsListClient } from '@/components/news/NewsListClient';
import { NEWS_METADATA } from '@/lib/seo';
import { getNewsArticles } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = NEWS_METADATA;

export default async function NewsPage() {
  const articles = await getNewsArticles();
  return <NewsListClient articles={articles} />;
}
