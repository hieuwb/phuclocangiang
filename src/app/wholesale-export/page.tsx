import type { Metadata } from 'next';
import { B2BLandingClient } from '@/components/landing/B2BLandingClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { WHOLESALE_LANDING_DATA } from '@/data/landingPages';
import {
  WHOLESALE_METADATA,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from '@/lib/seo';
import { getProducts } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = WHOLESALE_METADATA;

export default async function WholesaleExportPage() {
  const products = await getProducts();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Sỉ tận xưởng & Xuất khẩu', path: '/wholesale-export' },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: 'Cung ứng xoài sấy dẻo giá sỉ tận xưởng & Xuất khẩu',
    alternateName: 'Wholesale Bulk & Export Soft-Dried Mango Supply',
    description: WHOLESALE_LANDING_DATA.hero.subtitle.vi,
    path: '/wholesale-export',
    serviceType: 'Wholesale & Export Dried Fruit Supply',
    areaServed: ['VN', 'US', 'EU', 'JP', 'KR', 'Worldwide'],
    image: WHOLESALE_LANDING_DATA.hero.image,
  });

  const faqJsonLd = buildFaqJsonLd(WHOLESALE_LANDING_DATA.faqs);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <B2BLandingClient data={WHOLESALE_LANDING_DATA} products={products} />
    </>
  );
}
