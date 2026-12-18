import type { Metadata } from 'next';
import { ProductsListClient } from '@/components/products/ProductsListClient';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  PRODUCTS_METADATA,
  buildBreadcrumbJsonLd,
  buildProductListJsonLd,
} from '@/lib/seo';
import { getProducts } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = PRODUCTS_METADATA;

export default async function ProductsPage() {
  const products = await getProducts();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Sản phẩm', path: '/products' },
  ]);
  const productListJsonLd = buildProductListJsonLd(products);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={productListJsonLd} />
      <ProductsListClient products={products} />
    </>
  );
}
