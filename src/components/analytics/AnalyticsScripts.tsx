'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import {
  type ClickLocation,
  trackContactClick,
  trackMapsClick,
} from '@/lib/analytics';

const FALLBACK_PUBLIC_GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ?? '';
const FALLBACK_PUBLIC_CLARITY_ID =
  process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim() ?? '';

interface AnalyticsScriptsProps {
  gaId?: string;
  clarityId?: string;
}

function resolveClickLocation(
  anchor: HTMLAnchorElement,
  pathname: string,
): ClickLocation {
  if (anchor.closest('#floating-contact-popover')) {
    return 'floating_cta';
  }
  if (anchor.closest('header')) {
    return 'header';
  }
  if (anchor.closest('footer')) {
    return 'footer';
  }
  if (pathname === '/contact') {
    return 'contact_page';
  }
  return 'page_content';
}

function extractUrlTarget(rawHref: string): string {
  try {
    const parsed = new URL(rawHref);
    const segments = parsed.pathname.split('/').filter(Boolean);
    return segments[segments.length - 1] ?? `${parsed.hostname}${parsed.pathname}`;
  } catch {
    return rawHref;
  }
}

export function AnalyticsScripts({ gaId, clarityId }: AnalyticsScriptsProps) {
  const rawGaId = (gaId || FALLBACK_PUBLIC_GA_ID).trim();
  const rawClarityId = (clarityId || FALLBACK_PUBLIC_CLARITY_ID).trim();
  const validGaId = /^G-[A-Z0-9]+$/i.test(rawGaId) ? rawGaId : '';
  const validClarityId = /^[a-z0-9]+$/i.test(rawClarityId) ? rawClarityId : '';

  const pathname = usePathname() ?? '/';
  const isExcludedRoute =
    pathname.startsWith('/studio') || pathname.startsWith('/image-editor');

  useEffect(() => {
    if (isExcludedRoute || (!validGaId && !validClarityId)) {
      return;
    }

    const handleDocumentClick = (event: MouseEvent) => {
      const targetEl = event.target;
      if (!(targetEl instanceof Element)) return;

      const anchor = targetEl.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;

      const rawHref = anchor.getAttribute('href')?.trim() ?? '';
      if (!rawHref) return;

      const lowerHref = rawHref.toLowerCase();
      const location = resolveClickLocation(anchor, pathname);

      if (lowerHref.startsWith('tel:')) {
        trackContactClick({
          channel: 'phone',
          target: rawHref.slice(4).trim(),
          location,
          pagePath: pathname,
        });
        return;
      }

      if (lowerHref.startsWith('mailto:')) {
        trackContactClick({
          channel: 'email',
          target: rawHref.slice(7).split('?')[0]?.trim() ?? '',
          location,
          pagePath: pathname,
        });
        return;
      }

      if (lowerHref.includes('zalo.me/')) {
        trackContactClick({
          channel: 'zalo',
          target: extractUrlTarget(rawHref),
          location,
          pagePath: pathname,
        });
        return;
      }

      if (
        lowerHref.includes('wa.me/') ||
        lowerHref.includes('api.whatsapp.com')
      ) {
        trackContactClick({
          channel: 'whatsapp',
          target: extractUrlTarget(rawHref),
          location,
          pagePath: pathname,
        });
        return;
      }

      if (
        lowerHref.includes('google.com/maps') ||
        lowerHref.includes('maps.google.com')
      ) {
        trackMapsClick({
          location,
          pagePath: pathname,
        });
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [isExcludedRoute, pathname, validGaId, validClarityId]);

  if (isExcludedRoute || (!validGaId && !validClarityId)) {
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
              window.gtag = function gtag(){window.dataLayer.push(arguments);};
              window.gtag('js', new Date());
              window.gtag('config', '${validGaId}');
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
