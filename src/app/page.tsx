import { HeroSection } from '@/components/home/HeroSection';
import { HomeAboutSummary } from '@/components/home/HomeAboutSummary';
import { HomeProductsSummary } from '@/components/home/HomeProductsSummary';
import { HomeFactorySummary } from '@/components/home/HomeFactorySummary';
import { HomeCertificationsStrip } from '@/components/home/HomeCertificationsStrip';
import { HomeNewsSummary } from '@/components/home/HomeNewsSummary';
import { HomeContactBanner } from '@/components/home/HomeContactBanner';
import { getNewsArticles, getProducts } from '@/sanity/lib/fetchers';

export const revalidate = 60;

export default async function HomePage() {
  const [products, articles] = await Promise.all([
    getProducts(),
    getNewsArticles(),
  ]);

  return (
    <>
      <HeroSection />
      <HomeAboutSummary />
      <HomeProductsSummary products={products} />
      <HomeFactorySummary />
      <HomeCertificationsStrip />
      <HomeNewsSummary articles={articles} />
      <HomeContactBanner />
    </>
  );
}
