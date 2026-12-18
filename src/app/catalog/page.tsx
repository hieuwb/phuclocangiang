import type { Metadata } from 'next';
import { CatalogProfileClient } from '@/components/catalog/CatalogProfileClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { CATALOG_METADATA, buildBreadcrumbJsonLd } from '@/lib/seo';
import { getProducts } from '@/sanity/lib/fetchers';

export const metadata: Metadata = CATALOG_METADATA;
export const revalidate = 60;

export default async function CatalogPage() {
  const products = await getProducts();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Hồ sơ năng lực & Catalog B2B', path: '/catalog' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <CatalogProfileClient products={products} />
    </>
  );
}
