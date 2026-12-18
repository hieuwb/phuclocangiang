export type ContactChannel = 'zalo' | 'whatsapp' | 'phone' | 'email';

export type ClickLocation =
  | 'floating_cta'
  | 'header'
  | 'footer'
  | 'contact_page'
  | 'page_content';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
  }
}

function sendGaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') {
    return;
  }
  try {
    window.gtag('event', eventName, params ?? {});
  } catch {
    // Ignore analytics transport errors
  }
}

function sendClarityEvent(eventName: string): void {
  if (typeof window === 'undefined' || typeof window.clarity !== 'function') {
    return;
  }
  try {
    window.clarity('event', eventName);
  } catch {
    // Ignore analytics transport errors
  }
}

function setClarityTag(key: string, value: string): void {
  if (typeof window === 'undefined' || typeof window.clarity !== 'function') {
    return;
  }
  try {
    window.clarity('set', key, value);
  } catch {
    // Ignore analytics transport errors
  }
}

export function trackContactClick({
  channel,
  target,
  location,
  pagePath,
}: {
  channel: ContactChannel;
  target: string;
  location: ClickLocation;
  pagePath: string;
}): void {
  sendGaEvent('contact_click', {
    contact_channel: channel,
    contact_target: target,
    click_location: location,
    page_path: pagePath,
  });
  sendClarityEvent(`contact_click_${channel}`);
  setClarityTag('last_contact_channel', channel);
}

export function trackMapsClick({
  location,
  pagePath,
}: {
  location: ClickLocation;
  pagePath: string;
}): void {
  sendGaEvent('maps_click', {
    click_location: location,
    page_path: pagePath,
  });
  sendClarityEvent('maps_click');
}

export function trackLeadSubmission({
  product,
  locale,
  pagePath = '/contact',
}: {
  product: string;
  locale: string;
  pagePath?: string;
}): void {
  sendGaEvent('generate_lead', {
    lead_source: 'quote_form',
    product_interest: product,
    site_locale: locale,
    page_path: pagePath,
  });
  sendClarityEvent('quote_form_submitted');
  setClarityTag('lead_product', product);
}

export function trackCatalogDownload(source: string): void {
  sendGaEvent('catalog_download', {
    file_name: 'Phuc-Loc-An-Giang-Company-Profile-Catalog-2026.pdf',
    click_location: source,
  });
  sendClarityEvent('catalog_pdf_downloaded');
  setClarityTag('catalog_download_source', source);
}
