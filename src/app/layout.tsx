import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { SiteShell } from '@/components/layout/SiteShell';
import { AnalyticsScripts } from '@/components/analytics/AnalyticsScripts';
import { JsonLd } from '@/components/seo/JsonLd';
import { COMPANY_INFO } from '@/data/company';
import {
  HOME_METADATA,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from '@/lib/seo';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
});

const googleSiteVerification = (
  process.env.GOOGLE_SITE_VERIFICATION || ''
).trim();
const bingSiteVerification = (process.env.BING_SITE_VERIFICATION || '').trim();
const siteVerification: Metadata['verification'] | undefined =
  googleSiteVerification || bingSiteVerification
    ? {
        ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
        ...(bingSiteVerification
          ? { other: { 'msvalidate.01': bingSiteVerification } }
          : {}),
      }
    : undefined;

export const metadata: Metadata = {
  ...HOME_METADATA,
  title: {
    default: 'Phúc Lộc An Giang | Nhà máy sản xuất trái cây sấy - Xoài sấy dẻo',
    template: `%s | ${COMPANY_INFO.brandName.vi}`,
  },
  alternates: {
    ...HOME_METADATA.alternates,
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  icons: {
    icon: COMPANY_INFO.assets.logo,
  },
  ...(siteVerification ? { verification: siteVerification } : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();
  const localBusinessJsonLd = buildLocalBusinessJsonLd();
  const webSiteJsonLd = buildWebSiteJsonLd();
  const gaMeasurementId = (
    process.env.GA_MEASUREMENT_ID ||
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ||
    process.env.NEXT_GA_MEASUREMENT_ID ||
    ''
  ).trim();
  const clarityProjectId = (
    process.env.CLARITY_PROJECT_ID ||
    process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ||
    process.env.NEXT_CLARITY_PROJECT_ID ||
    ''
  ).trim();

  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body
        className={`${beVietnamPro.className} font-sans min-h-screen flex flex-col bg-[#FFFFFF] text-[#0E1B33] antialiased`}
      >
        <JsonLd data={organizationJsonLd} />
        <JsonLd data={localBusinessJsonLd} />
        <JsonLd data={webSiteJsonLd} />
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
        <AnalyticsScripts gaId={gaMeasurementId} clarityId={clarityProjectId} />
      </body>
    </html>
  );
}
