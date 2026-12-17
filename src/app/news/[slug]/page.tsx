import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { NewsDetailClient } from '@/components/news/NewsDetailClient';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildNewsMetadata,
} from '@/lib/seo';
import {
  getNewsArticles,
  getNewsBySlugFromCms,
  getProducts,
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

  const [relatedArticles, allProducts] = await Promise.all([
    getRelatedNewsFromCms(slug, 3),
    getProducts(),
  ]);
  const productBySlug = new Map(allProducts.map((item) => [item.slug, item]));
  const relatedProducts = (article.relatedProductSlugs ?? [])
    .map((productSlug) => productBySlug.get(productSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const articleJsonLd = buildArticleJsonLd(article);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Tin tức', path: '/news' },
    { name: article.title.vi, path: `/news/${article.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <NewsDetailClient
        article={article}
        relatedArticles={relatedArticles}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
