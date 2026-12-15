import type { Metadata } from 'next';
import { GalleryPageClient } from '@/components/gallery/GalleryPageClient';
import { GALLERY_METADATA } from '@/lib/seo';
import { getGalleryMedia } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = GALLERY_METADATA;

export default async function GalleryPage() {
  const { photos, videos } = await getGalleryMedia();
  return <GalleryPageClient photos={photos} videos={videos} />;
}
