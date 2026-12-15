import type { Metadata } from 'next';
import { FactoryPageClient } from '@/components/factory/FactoryPageClient';
import { FACTORY_METADATA } from '@/lib/seo';

export const metadata: Metadata = FACTORY_METADATA;

export default function FactoryPage() {
  return <FactoryPageClient />;
}
