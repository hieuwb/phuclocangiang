import type { Metadata } from 'next';
import { Be_Vietnam_Pro } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { SiteShell } from '@/components/layout/SiteShell';
import { COMPANY_INFO } from '@/data/company';
import { HOME_METADATA, buildOrganizationJsonLd } from '@/lib/seo';

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ['latin', 'latin-ext', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-be-vietnam-pro',
  display: 'swap',
});

export const metadata: Metadata = {
  ...HOME_METADATA,
  title: {
    default: `${COMPANY_INFO.brandFull.en} | Direct Cold-Dried Mango Manufacturer & Exporter`,
    template: `%s | ${COMPANY_INFO.brandName.en}`,
  },
  icons: {
    icon: COMPANY_INFO.assets.logo,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en" className={beVietnamPro.variable}>
      <body
        className={`${beVietnamPro.className} font-sans min-h-screen flex flex-col bg-[#FFFFFF] text-[#0E1B33] antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c'),
          }}
        />
        <LanguageProvider>
          <SiteShell>{children}</SiteShell>
        </LanguageProvider>
      </body>
    </html>
  );
}
