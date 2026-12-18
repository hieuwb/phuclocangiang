import type { Metadata } from 'next';
import { GalleryPageClient } from '@/components/gallery/GalleryPageClient';
import { JsonLd } from '@/components/seo/JsonLd';
import {
  GALLERY_METADATA,
  buildBreadcrumbJsonLd,
  buildVideoListJsonLd,
} from '@/lib/seo';
import { getGalleryMedia } from '@/sanity/lib/fetchers';

export const revalidate = 60;
export const metadata: Metadata = GALLERY_METADATA;

export default async function GalleryPage() {
  const { photos, videos } = await getGalleryMedia();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Trang chủ', path: '/' },
    { name: 'Thư viện', path: '/gallery' },
  ]);
  const videoSchemas = videos.length > 0 ? buildVideoListJsonLd(videos) : [];

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      {videoSchemas.map((videoSchema, idx) => (
        <JsonLd key={idx} data={videoSchema} />
      ))}
      <GalleryPageClient photos={photos} videos={videos} />
    </>
  );
}
