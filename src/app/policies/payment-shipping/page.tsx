import type { Metadata } from 'next';
import { PolicyPageClient } from '@/components/policies/PolicyPageClient';
import { buildPolicyMetadata } from '@/lib/seo';
import { getPolicyBySlugFromCms } from '@/sanity/lib/fetchers';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const policy = await getPolicyBySlugFromCms('payment-shipping');
  return buildPolicyMetadata(policy);
}

export default async function PaymentShippingPolicyPage() {
  const policy = await getPolicyBySlugFromCms('payment-shipping');
  return <PolicyPageClient policy={policy} />;
}
