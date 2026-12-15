import type { Metadata } from 'next';
import { AboutPageClient } from '@/components/about/AboutPageClient';
import { ABOUT_METADATA } from '@/lib/seo';

export const metadata: Metadata = ABOUT_METADATA;

export default function AboutPage() {
  return <AboutPageClient />;
}
