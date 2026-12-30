import type { Metadata } from 'next';
import { B2BLandingClient } from '@/components/landing/B2BLandingClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { OEM_LANDING_DATA } from '@/data/landingPages';
import {
  OEM_METADATA,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
} from '@/lib/seo';
import { getProducts } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = OEM_METADATA;

export default async function OemPrivateLabelPage() {
  const products = await getProducts();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Gia công OEM & Nhãn riêng', path: '/oem-private-label' },
  ]);

  const serviceJsonLd = buildServiceJsonLd({
    name: 'Gia công xoài sấy dẻo OEM & Nhãn riêng',
    alternateName: 'OEM & Private Label Soft-Dried Mango Manufacturing',
    description: OEM_LANDING_DATA.hero.subtitle.vi,
    path: '/oem-private-label',
    serviceType: 'OEM & Private Label Dried Fruit Manufacturing',
    areaServed: ['VN', 'US', 'EU', 'JP', 'KR', 'Worldwide'],
    image: OEM_LANDING_DATA.hero.image,
  });

  const faqJsonLd = buildFaqJsonLd(OEM_LANDING_DATA.faqs);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={faqJsonLd} />
      <B2BLandingClient data={OEM_LANDING_DATA} products={products} />
    </>
  );
}
