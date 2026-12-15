import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsDetailClient } from '@/components/news/NewsDetailClient';
import { buildNewsMetadata } from '@/lib/seo';
import {
  getNewsArticles,
  getNewsBySlugFromCms,
  getRelatedNewsFromCms,
} from '@/sanity/lib/fetchers';

export const revalidate = 60;

interface NewsArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const articles = await getNewsArticles();
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: NewsArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlugFromCms(slug);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  return buildNewsMetadata(article);
}

export default async function NewsArticlePage({ params }: NewsArticlePageProps) {
  const { slug } = await params;
  const article = await getNewsBySlugFromCms(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = await getRelatedNewsFromCms(slug, 3);

  return (
    <NewsDetailClient article={article} relatedArticles={relatedArticles} />
  );
}
