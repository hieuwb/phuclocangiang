import type { Metadata } from 'next';
import { ContactPageClient } from '@/components/contact/ContactPageClient';
import { CONTACT_METADATA } from '@/lib/seo';

export const metadata: Metadata = CONTACT_METADATA;

export default function ContactPage() {
  return <ContactPageClient />;
}
