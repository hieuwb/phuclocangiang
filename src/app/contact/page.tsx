import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact/ContactPageClient';
import { JsonLd } from '@/components/seo/JsonLd';
import { CONTACT_METADATA, buildBreadcrumbJsonLd } from '@/lib/seo';

export const metadata: Metadata = CONTACT_METADATA;

export default function ContactPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Liên hệ & Báo giá', path: '/contact' },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ContactPageClient />
    </>
  );
}
