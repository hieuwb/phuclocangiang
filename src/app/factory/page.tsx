import type { Metadata } from 'next';
import { FactoryPageClient } from '@/components/factory/FactoryPageClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { FACTORY_METADATA, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = FACTORY_METADATA;

export default function FactoryPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Nhà xưởng & Quy trình', path: '/factory' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <FactoryPageClient />
    </>
  );
}
