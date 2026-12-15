import type { Metadata } from 'next';
import { ProductsListClient } from '@/components/products/ProductsListClient';
import { PRODUCTS_METADATA } from '@/lib/seo';
import { getProducts } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = PRODUCTS_METADATA;

export default async function ProductsPage() {
  const products = await getProducts();
  return <ProductsListClient products={products} />;
}
