import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/products/ProductDetailClient';
import {
  buildBreadcrumbJsonLd,
  buildProductJsonLd,
  buildProductMetadata,
} from '@/lib/seo';
import {
  getNewsArticles,
  getProductBySlugFromCms,
  getProducts,
  getRelatedProductsFromCms,
} from '@/sanity/lib/fetchers';

export const revalidate = 60;

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlugFromCms(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  return buildProductMetadata(product);
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlugFromCms(slug);

  if (!product) {
    notFound();
  }

  const [relatedProducts, allArticles] = await Promise.all([
    getRelatedProductsFromCms(slug, 3),
    getNewsArticles(),
  ]);
  const matchedArticles = allArticles.filter((article) =>
    article.relatedProductSlugs?.includes(product.slug),
  );
  const remainingArticles = allArticles.filter(
    (article) => !article.relatedProductSlugs?.includes(product.slug),
  );
  const relatedArticles = [...matchedArticles, ...remainingArticles].slice(0, 3);
  const productJsonLd = buildProductJsonLd(product);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Sản phẩm', path: '/products' },
    { name: product.name.vi, path: `/products/${product.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        relatedArticles={relatedArticles}
      />
    </>
  );
}
