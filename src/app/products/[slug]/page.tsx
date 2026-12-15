import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetailClient } from '@/components/products/ProductDetailClient';
import { buildProductMetadata } from '@/lib/seo';
import {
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

  const relatedProducts = await getRelatedProductsFromCms(slug, 3);

  return (
    <ProductDetailClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}
