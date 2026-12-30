import type { Metadata } from 'next';
import { COMPANY_INFO } from '@/data/company';
import type { FaqItem } from '@/data/faq';
import type { GalleryVideoItem } from '@/data/gallery';
import type { NewsArticle } from '@/data/news';
import type { PolicyDocument } from '@/data/policies';
import type { ProductItem } from '@/data/products';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || COMPANY_INFO.contact.website
).replace(/\/$/, '');

export const DEFAULT_OG_IMAGE = '/images/01_Xoai_say_deo_5_duong/fx03_01-hero-golden-mango.webp';

const BASE_KEYWORDS = [
  'Phuc Loc An Giang',
  'Phúc Lộc An Giang',
  'soft-dried mango Vietnam',
  'xoài sấy dẻo An Giang',
  'An Giang dried fruits',
  'trái cây sấy dẻo',
  'cold-dried mango manufacturer',
  'nhà máy sấy lạnh trái cây',
  'dried mango export Vietnam',
  'xoài sấy dẻo xuất khẩu',
  'wholesale dried mango',
  'trái cây sấy giá sỉ',
  'OEM private label dried fruit',
  'gia công OEM trái cây sấy',
  'Mekong Delta dried fruit',
  'HACCP ISO 22000 dried mango',
];

export interface PageMetadataOptions {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  absoluteTitle?: boolean;
  noIndex?: boolean;
}

function toAbsoluteUrl(pathOrUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }
  if (!pathOrUrl || pathOrUrl === '/') {
    return SITE_URL;
  }
  const normalizedPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${SITE_URL}${normalizedPath}`;
}

function mergeKeywords(extra: string[] = []): string[] {
  return Array.from(new Set([...extra, ...BASE_KEYWORDS]));
}

export function buildPageMetadata(options: PageMetadataOptions): Metadata {
  const pageUrl = toAbsoluteUrl(options.path ?? '/');
  const imageUrl = toAbsoluteUrl(options.image ?? DEFAULT_OG_IMAGE);
  const imageAlt =
    options.imageAlt ??
    `${COMPANY_INFO.brandFull.en} — ${COMPANY_INFO.brandFull.vi}`;
  const socialTitle = options.absoluteTitle
    ? options.title
    : `${options.title} | ${COMPANY_INFO.brandName.vi}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: options.absoluteTitle ? { absolute: options.title } : options.title,
    description: options.description,
    keywords: mergeKeywords(options.keywords),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: socialTitle,
      description: options.description,
      url: pageUrl,
      siteName: 'Phúc Lộc An Giang | Nhà máy sản xuất trái cây sấy - Xoài sấy dẻo',
      locale: 'vi_VN',
      alternateLocale: ['en_US'],
      type: options.type ?? 'website',
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description: options.description,
      images: [imageUrl],
    },
    ...(options.noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}

function truncateAtWord(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) {
    return normalized;
  }
  const sliced = normalized.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const cut = lastSpace > Math.floor(maxLength * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${cut.replace(/[,;:\-–—\s]+$/, '')}…`;
}

function estimateArticleWordCount(article: NewsArticle): number {
  const parts: string[] = [
    article.title.vi,
    article.excerpt.vi,
    ...article.keyTakeaways.map((item) => item.vi),
  ];

  for (const section of article.sections) {
    parts.push(section.heading.vi, ...section.paragraphs.map((p) => p.vi));
  }

  if (article.sections.length === 0 && Array.isArray(article.body?.vi)) {
    for (const block of article.body.vi) {
      if (
        block &&
        typeof block === 'object' &&
        'children' in block &&
        Array.isArray(block.children)
      ) {
        for (const child of block.children) {
          if (child && typeof child === 'object' && 'text' in child && typeof child.text === 'string') {
            parts.push(child.text);
          }
        }
      }
    }
  }

  const counted = parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return counted > 0 ? counted : Math.max(article.readTimeMinutes * 180, 180);
}

export const HOME_METADATA: Metadata = buildPageMetadata({
  title: 'Phúc Lộc An Giang | Nhà máy sản xuất trái cây sấy - Xoài sấy dẻo',
  absoluteTitle: true,
  description:
    'Nhà máy xoài sấy dẻo Phúc Lộc An Giang: 8+ buồng sấy lạnh ISO 22000 & HACCP. Chuyên giá sỉ thùng 5kg–10kg, túi bán lẻ, gia công OEM nội địa & xuất khẩu.',
  path: '/',
  keywords: [
    'soft-dried mango supplier',
    'An Giang mango factory',
    'xoài sấy dẻo Phúc Lộc An Giang',
    'nhà máy xoài sấy dẻo',
  ],
  image: DEFAULT_OG_IMAGE,
  imageAlt: 'Xoài sấy dẻo vàng tự nhiên sản xuất trực tiếp tại nhà máy Phúc Lộc An Giang',
});

export const ABOUT_METADATA: Metadata = buildPageMetadata({
  title: 'Về chúng tôi & Năng lực sản xuất',
  description:
    'CÔNG TY TNHH MTV Phúc Lộc An Giang (MST 1702360950): nhà máy sấy lạnh khép kín 8+ buồng đạt ISO 22000 & HACCP, chuyên giá sỉ, OEM và xuất khẩu xoài sấy dẻo.',
  path: '/about',
  keywords: [
    'An Giang dried fruit factory',
    'cold-drying mango processing plant',
    'HACCP ISO 22000 Vietnam fruit',
    'nhà máy chế biến xoài sấy dẻo An Giang',
    'quy trình sấy lạnh trái cây',
  ],
  image: '/images/factory-entrance.webp',
  imageAlt:
    'Phuc Loc An Giang dried fruit processing plant entrance in An Giang Province, Vietnam',
});

export const PRODUCTS_METADATA: Metadata = buildPageMetadata({
  title: 'Sản phẩm Trái Cây Sấy & Xoài Sấy Dẻo',
  description:
    'Danh mục xoài sấy dẻo giá sỉ: ít đường 5%, 100% không đường, muối ớt, hạt lựu F&B, túi OEM và thùng sỉ 5kg–10kg. Đạt chuẩn ISO 22000, sẵn sàng xuất khẩu.',
  path: '/products',
  keywords: [
    'low sugar soft-dried mango',
    'no added sugar dried mango',
    'chili salt dried mango',
    'bulk dried mango 10kg carton',
    'xoài sấy dẻo ít đường',
    'xoài sấy dẻo không đường',
    'xoài sấy dẻo muối ớt',
  ],
  image: '/images/dried-mango-sorting.webp',
  imageAlt:
    'Golden soft-dried mango slices graded for domestic distribution and international export',
});

export const FACTORY_METADATA: Metadata = buildPageMetadata({
  title: 'Nhà xưởng Sấy Lạnh & Quy trình Sản xuất',
  description:
    'Khám phá nhà máy sấy lạnh khép kín 8+ buồng, dây chuyền inox 304 đạt chuẩn ISO 22000:2018 & HACCP tại Rạch Giá, An Giang. Nhận giá sỉ, OEM & xuất khẩu.',
  path: '/factory',
  keywords: [
    'cold-drying mango factory Vietnam',
    'An Giang fruit processing line',
    'nhà máy sấy lạnh xoài An Giang',
    'quy trình sản xuất trái cây sấy dẻo',
  ],
  image: '/images/drying-corridor-01.webp',
  imageAlt:
    'Closed-loop stainless cold-drying chambers corridor at Phuc Loc An Giang factory',
});

export const NEWS_METADATA: Metadata = buildPageMetadata({
  title: 'Tin tức & Kiến thức Ngành Trái Cây Sấy',
  description:
    'Kiến thức ngành trái cây sấy: công nghệ sấy lạnh, giá sỉ xoài sấy dẻo, gia công OEM, tiêu chuẩn ISO 22000 & hướng dẫn xuất khẩu từ Phúc Lộc An Giang.',
  path: '/news',
  keywords: [
    'dried mango manufacturing news',
    'cold-drying fruit technology',
    'tin tức Phúc Lộc An Giang',
    'công nghệ sấy lạnh xoài',
  ],
  image: '/images/dried-mango-sorting.webp',
  imageAlt:
    'Golden soft-dried mango sorting line at Phuc Loc An Giang processing plant',
});

export const GALLERY_METADATA: Metadata = buildPageMetadata({
  title: 'Thư viện Hình ảnh & Video Nhà máy',
  description:
    'Xem hình ảnh thực tế và video dây chuyền sấy lạnh, phân loại inox 304, đóng gói thùng sỉ 5kg–10kg và gia công OEM tại nhà máy Phúc Lộc An Giang.',
  path: '/gallery',
  keywords: [
    'Phuc Loc An Giang factory photos',
    'dried mango plant video tour',
    'thư viện ảnh nhà máy xoài sấy',
    'video dây chuyền sấy lạnh',
  ],
  image: '/images/factory-entrance.webp',
  imageAlt:
    'Phuc Loc An Giang processing plant photo and video gallery preview',
});

export const CONTACT_METADATA: Metadata = buildPageMetadata({
  title: 'Liên hệ & Nhận Báo giá Trực tiếp',
  description:
    'Liên hệ Phúc Lộc An Giang nhận báo giá sỉ xoài sấy dẻo, gia công OEM nhãn riêng và mẫu thử miễn phí trong 24h. Hỗ trợ xuất khẩu đạt ISO 22000 & HACCP.',
  path: '/contact',
  keywords: [
    'dried mango quote Vietnam',
    'An Giang dried fruit supplier contact',
    'sample request dried mango',
    'báo giá xoài sấy dẻo tận xưởng',
    'liên hệ nhà máy Phúc Lộc An Giang',
  ],
  image: DEFAULT_OG_IMAGE,
  imageAlt:
    'Contact Phuc Loc An Giang dried fruit factory for domestic and export quotations',
});

export const CATALOG_METADATA: Metadata = buildPageMetadata({
  title: 'Hồ sơ năng lực & Catalog Sản phẩm B2B (PDF)',
  description:
    'Tải Hồ sơ năng lực & Catalog B2B Phúc Lộc An Giang (PDF): thông số xoài sấy dẻo giá sỉ 5kg–10kg, gia công OEM, chứng nhận ISO 22000:2018 & xuất khẩu.',
  path: '/catalog',
  keywords: [
    'Phuc Loc An Giang company profile PDF',
    'dried mango B2B catalog Vietnam',
    'hồ sơ năng lực Phúc Lộc An Giang',
    'catalog xoài sấy dẻo PDF',
    'báo giá sỉ xoài sấy dẻo An Giang',
  ],
  image: DEFAULT_OG_IMAGE,
  imageAlt:
    'Phuc Loc An Giang Company Profile and B2B Soft-Dried Mango Catalog 2026',
});

export const OEM_METADATA: Metadata = buildPageMetadata({
  title: 'Gia công OEM & Nhãn riêng Xoài sấy dẻo',
  description:
    'Xưởng gia công OEM & nhãn riêng xoài sấy dẻo Phúc Lộc An Giang: MOQ 500 túi decal / 5.000 túi in riêng, ISO 22000 & HACCP, gửi mẫu thử 24h, xuất khẩu.',
  path: '/oem-private-label',
  keywords: [
    'gia công OEM xoài sấy dẻo',
    'nhận gia công trái cây sấy nhãn riêng',
    'OEM dried mango manufacturer Vietnam',
    'private label soft-dried mango',
    'đóng gói túi zipper trái cây sấy OEM',
  ],
  image: '/images/retail-mango-rose-jar.webp',
  imageAlt:
    'Đóng gói bán lẻ và gia công OEM nhãn riêng xoài sấy dẻo tại nhà máy Phúc Lộc An Giang',
});

export const WHOLESALE_METADATA: Metadata = buildPageMetadata({
  title: 'Xoài sấy dẻo Giá sỉ tận xưởng & Xuất khẩu',
  description:
    'Nguồn xoài sấy dẻo giá sỉ tận xưởng Phúc Lộc An Giang: thùng 5kg–10kg lót PE, MOQ từ 100kg nội địa / 500kg xuất khẩu, EXW, FOB Cát Lái, CIF, ISO 22000.',
  path: '/wholesale-export',
  keywords: [
    'giá sỉ xoài sấy dẻo tận xưởng',
    'xoài sấy dẻo thùng 5kg 10kg',
    'bulk dried mango carton export Vietnam',
    'wholesale soft-dried mango supplier',
    'xuất khẩu xoài sấy dẻo An Giang',
  ],
  image: '/images/bulk-carton-mango-stacked-01.webp',
  imageAlt:
    'Thùng sỉ xoài sấy dẻo 5kg và 10kg lót túi PE chuẩn xuất khẩu tại Phúc Lộc An Giang',
});

export function buildProductMetadata(product: ProductItem): Metadata {
  const title = truncateAtWord(product.name.vi, 60);
  const rawDescription = product.shortDescription.vi.trim();
  const paddedDescription =
    rawDescription.length < 128 && rawDescription.length + 31 <= 160
      ? `${rawDescription.replace(/\.$/, '')} — Sỉ & OEM Phúc Lộc An Giang.`
      : rawDescription;
  const description = truncateAtWord(paddedDescription, 160);

  return buildPageMetadata({
    title,
    description,
    path: `/products/${product.slug}`,
    keywords: [
      product.name.en,
      product.name.vi,
      product.categoryLabel.en,
      product.categoryLabel.vi,
      product.specs.origin.en,
      product.specs.origin.vi,
      'dried mango Vietnam',
      'xoài sấy dẻo An Giang',
    ],
    image: product.image || DEFAULT_OG_IMAGE,
    imageAlt: `${product.imageAlt.en} — ${product.imageAlt.vi}`,
  });
}

export function buildNewsMetadata(article: NewsArticle): Metadata {
  const title = article.title.vi.trim();
  const description = truncateAtWord(article.excerpt.vi, 160);

  return buildPageMetadata({
    title,
    description,
    path: `/news/${article.slug}`,
    type: 'article',
    keywords: [
      ...(article.seoKeywords ?? []),
      article.categoryLabel.en,
      article.categoryLabel.vi,
      'Phuc Loc An Giang news',
      'xoài sấy dẻo An Giang',
    ],
    image: article.coverImage || DEFAULT_OG_IMAGE,
    imageAlt: `${article.coverAlt.en} — ${article.coverAlt.vi}`,
  });
}

export function buildPolicyMetadata(policy: PolicyDocument): Metadata {
  const title = policy.title.vi.trim();
  const description = truncateAtWord(policy.subtitle.vi, 160);

  return buildPageMetadata({
    title,
    description,
    path: `/policies/${policy.slug}`,
    keywords: [
      policy.title.en,
      policy.title.vi,
      COMPANY_INFO.brandName.en,
      COMPANY_INFO.brandName.vi,
    ],
  });
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: COMPANY_INFO.legalName.en,
    legalName: COMPANY_INFO.legalName.en,
    alternateName: [
      COMPANY_INFO.legalName.vi,
      COMPANY_INFO.brandName.en,
      COMPANY_INFO.brandName.vi,
    ],
    url: SITE_URL,
    logo: toAbsoluteUrl(COMPANY_INFO.assets.logo),
    image: toAbsoluteUrl(DEFAULT_OG_IMAGE),
    description:
      'Direct manufacturer and supplier of cold-dried soft mango and tropical dried fruits in An Giang Province, Vietnam, serving domestic Vietnam distribution, retail, OEM private label, and international export.',
    taxID: COMPANY_INFO.taxCode,
    hasMap: COMPANY_INFO.factoryMapUrl,
    email: COMPANY_INFO.contact.email,
    telephone: COMPANY_INFO.contact.hotlines.map((hotline) => hotline.display),
    areaServed: ['VN', 'Worldwide'],
    knowsAbout: [
      'Soft-dried mango manufacturing',
      'Cold-drying fruit dehydration',
      'OEM & Private Label dried fruit packaging',
      'ISO 22000:2018 food safety compliance',
      'Xoài sấy dẻo An Giang',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Số 443 ấp Phước Lợi, Xã Thạnh Lộc',
      addressLocality: 'Thạnh Lộc',
      addressRegion: 'An Giang',
      addressCountry: 'VN',
    },
    location: {
      '@type': 'Place',
      name: `${COMPANY_INFO.brandName.vi} Factory`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: '397 170, Rạch Giá',
        addressLocality: 'Rạch Giá',
        addressRegion: 'An Giang',
        addressCountry: 'VN',
      },
      hasMap: COMPANY_INFO.factoryMapUrl,
      geo: {
        '@type': 'GeoCoordinates',
        latitude: COMPANY_INFO.factoryGeo.latitude,
        longitude: COMPANY_INFO.factoryGeo.longitude,
      },
    },
    contactPoint: COMPANY_INFO.contact.hotlines.map((hotline, index) => ({
      '@type': 'ContactPoint',
      telephone: hotline.display,
      contactType: 'sales',
      email: COMPANY_INFO.contact.email,
      areaServed: ['VN', 'Worldwide'],
      availableLanguage: ['English', 'Vietnamese'],
      name: `${hotline.label.en} / ${hotline.label.vi}${
        COMPANY_INFO.contact.whatsapps[index]
          ? ` (WhatsApp: ${COMPANY_INFO.contact.whatsapps[index].display})`
          : ''
      }`,
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}

export function buildProductJsonLd(product: ProductItem) {
  const images = Array.from(
    new Set(
      [product.image, ...(product.gallery ?? [])]
        .filter((img): img is string => Boolean(img))
        .map((img) => toAbsoluteUrl(img)),
    ),
  );

  const specProperties: Array<{ name: string; value: string }> = [
    { name: 'Ingredients / Thành phần', value: product.specs.ingredients.vi },
    { name: 'Moisture / Độ ẩm', value: product.specs.moisture.vi },
    { name: 'Brix / Độ Brix', value: product.specs.brix.vi },
    { name: 'Shelf Life / Hạn sử dụng', value: product.specs.shelfLife.vi },
    { name: 'Packaging / Quy cách đóng gói', value: product.specs.packaging.vi },
    { name: 'MOQ / Số lượng tối thiểu', value: product.specs.moq.vi },
    { name: 'Origin / Xuất xứ', value: product.specs.origin.vi },
    { name: 'Storage / Bảo quản', value: product.specs.storage.vi },
    { name: 'Cut Style / Quy cách cắt', value: product.cutStyle.vi },
    { name: 'Trade Terms / Điều kiện giao hàng', value: product.tradeTerms.vi },
  ];

  if (product.tcbspCode) {
    specProperties.push({
      name: 'TCBSP / Công bố sản phẩm',
      value: product.tcbspCode,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: `${product.name.vi} (${product.name.en})`,
    description: `${product.shortDescription.vi} ${product.shortDescription.en}`,
    sku: product.slug,
    mpn: product.slug,
    category: `${product.categoryLabel.vi} / ${product.categoryLabel.en}`,
    image: images.length > 0 ? images : [toAbsoluteUrl(DEFAULT_OG_IMAGE)],
    url: toAbsoluteUrl(`/products/${product.slug}`),
    audience: {
      '@type': 'BusinessAudience',
      audienceType: 'Wholesalers, Supermarkets, OEM Brands, Food Exporters',
    },
    brand: {
      '@type': 'Brand',
      name: COMPANY_INFO.brandName.vi,
    },
    manufacturer: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName.en,
      url: SITE_URL,
    },
    countryOfOrigin: {
      '@type': 'Country',
      name: 'Vietnam',
    },
    additionalProperty: specProperties
      .filter((prop) => prop.value.trim().length > 0)
      .map((prop) => ({
        '@type': 'PropertyValue',
        name: prop.name,
        value: prop.value,
      })),
  };
}

export function buildArticleJsonLd(article: NewsArticle) {
  const articleUrl = toAbsoluteUrl(`/news/${article.slug}`);
  const coverImage = toAbsoluteUrl(article.coverImage || DEFAULT_OG_IMAGE);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title.vi,
    alternativeHeadline: article.title.en,
    description: article.excerpt.vi,
    image: [coverImage],
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    keywords: (article.seoKeywords ?? []).join(', '),
    wordCount: estimateArticleWordCount(article),
    inLanguage: ['vi', 'en'],
    articleSection: article.categoryLabel.vi,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl,
    },
    author: {
      '@type': 'Organization',
      name: COMPANY_INFO.brandName.vi,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName.en,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(COMPANY_INFO.assets.logo),
      },
    },
  };
}

export interface ServiceJsonLdOptions {
  name: string;
  alternateName?: string;
  description: string;
  path: string;
  serviceType: string;
  areaServed?: string[];
  image?: string;
}

export function buildServiceJsonLd(
  options: ServiceJsonLdOptions,
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: options.name,
    ...(options.alternateName ? { alternateName: options.alternateName } : {}),
    description: options.description,
    serviceType: options.serviceType,
    url: toAbsoluteUrl(options.path),
    ...(options.image ? { image: toAbsoluteUrl(options.image) } : {}),
    areaServed: options.areaServed ?? ['VN', 'Worldwide'],
    provider: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName.en,
      legalName: COMPANY_INFO.legalName.en,
      url: SITE_URL,
      telephone: COMPANY_INFO.contact.hotlines.map((hotline) => hotline.display),
      email: COMPANY_INFO.contact.email,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: COMPANY_INFO.legalName.vi,
    alternateName: [COMPANY_INFO.legalName.en, COMPANY_INFO.brandName.vi],
    description:
      'Nhà máy sản xuất xoài sấy dẻo và trái cây sấy lạnh khép kín đạt chuẩn ISO 22000:2018 & HACCP tại Rạch Giá, tỉnh An Giang. Chuyên sỉ thùng 5kg–10kg, túi bán lẻ và gia công OEM.',
    url: SITE_URL,
    image: [
      toAbsoluteUrl('/images/factory-entrance.webp'),
      toAbsoluteUrl(DEFAULT_OG_IMAGE),
    ],
    logo: toAbsoluteUrl(COMPANY_INFO.assets.logo),
    telephone: COMPANY_INFO.contact.hotlines.map((h) => h.display),
    email: COMPANY_INFO.contact.email,
    priceRange: '$$',
    hasMap: COMPANY_INFO.factoryMapUrl,
    areaServed: ['VN', 'Worldwide'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '397 170, Rạch Giá',
      addressLocality: 'Rạch Giá',
      addressRegion: 'An Giang',
      addressCountry: 'VN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: COMPANY_INFO.factoryGeo.latitude,
      longitude: COMPANY_INFO.factoryGeo.longitude,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '07:30',
        closes: '17:00',
      },
    ],
    parentOrganization: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName.en,
      url: SITE_URL,
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: COMPANY_INFO.brandFull.vi,
    alternateName: [COMPANY_INFO.brandFull.en, COMPANY_INFO.brandName.vi],
    url: SITE_URL,
    inLanguage: ['vi', 'en'],
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName.en,
      url: SITE_URL,
    },
  };
}

export function buildFaqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question.vi,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer.vi,
      },
    })),
  };
}

export function buildProductListJsonLd(products: ProductItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Danh mục sản phẩm xoài sấy dẻo Phúc Lộc An Giang',
    numberOfItems: products.length,
    itemListElement: products.map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: `${product.name.vi} (${product.name.en})`,
      url: toAbsoluteUrl(`/products/${product.slug}`),
      image: toAbsoluteUrl(product.image || DEFAULT_OG_IMAGE),
    })),
  };
}

export function buildArticleListJsonLd(articles: NewsArticle[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Tin tức & Kiến thức ngành trái cây sấy Phúc Lộc An Giang',
    numberOfItems: articles.length,
    itemListElement: articles.map((article, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: article.title.vi,
      url: toAbsoluteUrl(`/news/${article.slug}`),
      image: toAbsoluteUrl(article.coverImage || DEFAULT_OG_IMAGE),
    })),
  };
}

function toIsoDuration(mmss: string): string {
  const parts = mmss
    .trim()
    .split(':')
    .map((p) => Number.parseInt(p, 10));
  if (parts.length === 2 && parts.every((n) => !Number.isNaN(n) && n >= 0)) {
    return `PT${parts[0]}M${parts[1]}S`;
  }
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n) && n >= 0)) {
    return `PT${parts[0]}H${parts[1]}M${parts[2]}S`;
  }
  return 'PT2M55S';
}

export function buildVideoListJsonLd(videos: GalleryVideoItem[]) {
  return videos.map((video) => ({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: video.title.vi,
    alternateName: video.title.en,
    description: video.description.vi || video.description.en,
    thumbnailUrl: [toAbsoluteUrl(video.posterImage || DEFAULT_OG_IMAGE)],
    uploadDate: '2026-12-16',
    duration: toIsoDuration(video.duration),
    embedUrl: `https://www.youtube.com/embed/${video.youtubeId}`,
    contentUrl: `https://www.youtube.com/watch?v=${video.youtubeId}`,
    publisher: {
      '@type': 'Organization',
      name: COMPANY_INFO.legalName.en,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(COMPANY_INFO.assets.logo),
      },
    },
  }));
}
