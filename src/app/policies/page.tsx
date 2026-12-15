import type { Metadata } from 'next';
import { PoliciesHubClient } from '@/components/policies/PoliciesHubClient';
import { buildPageMetadata } from '@/lib/seo';
import { getPolicyBySlugFromCms } from '@/sanity/lib/fetchers';

export const revalidate = 60;

export const metadata: Metadata = buildPageMetadata({
  path: '/policies',
  title: 'Customer Care & Policies | Chăm Sóc Khách Hàng',
  description:
    'Terms of use, privacy policy, quality return guarantee, and domestic/international payment & shipping policies of Phuc Loc An Giang (Chăm sóc khách hàng & Chính sách).',
  keywords: [
    'Customer Care',
    'Chăm sóc khách hàng',
    'Chính sách đổi trả',
    'Thanh toán vận chuyển',
  ],
});

export default async function PoliciesHubPage() {
  const policies = await Promise.all([
    getPolicyBySlugFromCms('terms'),
    getPolicyBySlugFromCms('privacy'),
    getPolicyBySlugFromCms('returns'),
    getPolicyBySlugFromCms('payment-shipping'),
  ]);

  return <PoliciesHubClient policies={policies} />;
}
