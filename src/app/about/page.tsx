import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about/AboutPageClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { ABOUT_METADATA, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = ABOUT_METADATA;

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Về chúng tôi', path: '/about' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AboutPageClient />
    </>
  );
}
