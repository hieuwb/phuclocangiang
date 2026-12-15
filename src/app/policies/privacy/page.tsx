import type { Metadata } from 'next';
import { PolicyPageClient } from '@/components/policies/PolicyPageClient';
import { buildPolicyMetadata } from '@/lib/seo';
import { getPolicyBySlugFromCms } from '@/sanity/lib/fetchers';

export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const policy = await getPolicyBySlugFromCms('privacy');
  return buildPolicyMetadata(policy);
}

export default async function PrivacyPolicyPage() {
  const policy = await getPolicyBySlugFromCms('privacy');
  return <PolicyPageClient policy={policy} />;
}
