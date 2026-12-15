import { HeroSection } from '@/components/home/HeroSection';
import { HomeAboutSummary } from '@/components/home/HomeAboutSummary';
import { HomeProductsSummary } from '@/components/home/HomeProductsSummary';
import { HomeFactorySummary } from '@/components/home/HomeFactorySummary';
import { HomeCertificationsStrip } from '@/components/home/HomeCertificationsStrip';
import { HomeNewsSummary } from '@/components/home/HomeNewsSummary';
import { HomeContactBanner } from '@/components/home/HomeContactBanner';
import { getNewsArticles, getProducts, getSiteMedia } from '@/sanity/lib/fetchers';

export const revalidate = 60;

export default async function HomePage() {
  const [products, articles, siteMedia] = await Promise.all([
    getProducts(),
    getNewsArticles(),
    getSiteMedia(),
  ]);

  return (
    <>
      <HeroSection slides={siteMedia.heroSlides} />
      <HomeAboutSummary photos={siteMedia.aboutPhotos} />
      <HomeProductsSummary products={products} />
      <HomeFactorySummary tiles={siteMedia.factoryTiles} />
      <HomeCertificationsStrip />
      <HomeNewsSummary articles={articles} />
      <HomeContactBanner />
    </>
  );
}
