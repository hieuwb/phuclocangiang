'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';

const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? '';
const rawClarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() ?? '';

const validGaId = /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : '';
const validClarityId = /^[a-z0-9]+$/i.test(rawClarityId) ? rawClarityId : '';

export function AnalyticsScripts() {
  const pathname = usePathname();

  if (pathname?.startsWith('/studio') || pathname?.startsWith('/image-editor')) {
    return null;
  }

  if (!validGaId && !validClarityId) {
    return null;
  }

  return (
    <>
      {validGaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${validGaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${validGaId}');
            `}
          </Script>
        </>
      ) : null}

      {validClarityId ? (
        <Script id="ms-clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${validClarityId}");
          `}
        </Script>
      ) : null}
    </>
  );
}
