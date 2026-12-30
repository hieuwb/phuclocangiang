import type { MetadataRoute } from 'next';
import { POLICY_LIST } from '@/data/policies';
import { SITE_URL } from '@/lib/seo';
import { getNewsArticles, getProducts } from '@/sanity/lib/fetchers';

function resolveAbsoluteUrl(src: string): string {
  if (src.startsWith('http://') || src.startsWith('https://')) {
    return src;
  }
  return `${SITE_URL}${src}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date('2026-12-28');
  const [products, articles] = await Promise.all([
    getProducts(),
    getNewsArticles(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/oem-private-label`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/wholesale-export`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/factory`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/products`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/catalog`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/news`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/gallery`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/policies`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.65,
    },
  ];

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/products/${product.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.8,
    images: [resolveAbsoluteUrl(product.image)],
  }));

  const newsRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/news/${article.slug}`,
    lastModified: new Date(article.publishedAt),
    changeFrequency: 'monthly',
    priority: 0.7,
    images: [resolveAbsoluteUrl(article.coverImage)],
  }));

  const policyRoutes: MetadataRoute.Sitemap = POLICY_LIST.map((policy) => ({
    url: `${SITE_URL}/policies/${policy.slug}`,
    lastModified,
    changeFrequency: 'yearly',
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...newsRoutes, ...policyRoutes];
}
