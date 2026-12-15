import type { SanityImageSource } from '@sanity/image-url';
import type { PortableTextBlock } from '@portabletext/react';
import {
  PRODUCTS,
  type ProductCategoryId,
  type ProductItem,
} from '@/data/products';
import {
  NEWS_ARTICLES,
  type NewsArticle,
  type NewsCategoryId,
} from '@/data/news';
import {
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  type GalleryPhotoItem,
  type GalleryVideoItem,
  type PhotoCategoryId,
} from '@/data/gallery';
import {
  POLICIES,
  type PolicyDocument,
  type PolicySlug,
} from '@/data/policies';
import type { HeroSlide } from '@/data/home';
import type { ImageFitMode, LocalizedRichText, LocalizedText } from '@/types/i18n';
import { safeFetch } from './client';
import { extractHotspotPosition, urlForImage } from './image';
import {
  GALLERY_ITEMS_QUERY,
  POLICY_BY_KEY_QUERY,
  POST_BY_SLUG_QUERY,
  POSTS_QUERY,
  PRODUCT_BY_SLUG_QUERY,
  PRODUCTS_QUERY,
  SITE_MEDIA_QUERY,
} from './queries';

interface RawLocalized {
  en?: string | null;
  vi?: string | null;
}

interface RawSanityImage {
  alt?: RawLocalized | string | null;
  asset?: unknown;
  hotspot?: { x?: number; y?: number } | null;
}

interface RawProduct {
  slug?: string;
  categoryId?: ProductCategoryId;
  categoryLabel?: RawLocalized;
  name?: RawLocalized;
  shortDescription?: RawLocalized;
  fullDescription?: RawLocalized;
  mainImage?: RawSanityImage;
  imageFit?: ImageFitMode;
  gallery?: RawSanityImage[] | null;
  highlights?: RawLocalized[] | null;
  specs?: {
    ingredients?: RawLocalized;
    moisture?: RawLocalized;
    brix?: RawLocalized;
    shelfLife?: RawLocalized;
    packaging?: RawLocalized;
    moq?: RawLocalized;
    origin?: RawLocalized;
    storage?: RawLocalized;
  };
  cutStyle?: RawLocalized;
  tradeTerms?: RawLocalized;
  nutritionPer100g?: RawLocalized;
  tcbspCode?: string | null;
}

interface RawPost {
  slug?: string;
  category?: Exclude<NewsCategoryId, 'all'>;
  categoryLabel?: RawLocalized;
  publishedAt?: string;
  readTimeMinutes?: number;
  title?: RawLocalized;
  excerpt?: RawLocalized;
  coverImage?: RawSanityImage;
  imageFit?: ImageFitMode;
  keyTakeaways?: RawLocalized[] | null;
  body?: {
    en?: PortableTextBlock[] | null;
    vi?: PortableTextBlock[] | null;
  } | null;
}

interface RawGalleryItem {
  _id: string;
  mediaType?: 'photo' | 'video';
  title?: RawLocalized;
  photoCategory?: Exclude<PhotoCategoryId, 'all'>;
  image?: SanityImageSource;
  objectPosition?: 'top' | 'center';
  imageFit?: ImageFitMode;
  caption?: RawLocalized;
  youtubeUrl?: string | null;
  videoPoster?: SanityImageSource;
  duration?: string | null;
  videoCategoryLabel?: RawLocalized;
  description?: RawLocalized;
}

interface RawPolicy {
  policyKey?: PolicySlug;
  title?: RawLocalized;
  shortTitle?: RawLocalized;
  subtitle?: RawLocalized;
  lastUpdated?: string;
  body?: {
    en?: PortableTextBlock[] | null;
    vi?: PortableTextBlock[] | null;
  } | null;
}

export interface SiteAboutPhoto {
  src: string;
  alt: LocalizedText;
  imageFit: ImageFitMode;
  imagePosition?: string;
}

export interface SiteFactoryTile {
  id: string;
  image: string;
  imageAlt: LocalizedText;
  caption: LocalizedText;
  imageFit: ImageFitMode;
  imagePosition?: string;
}

export interface SiteMediaData {
  heroSlides?: HeroSlide[];
  aboutPhotos?: SiteAboutPhoto[];
  factoryTiles?: SiteFactoryTile[];
}

interface RawSiteMedia {
  heroSlides?: Array<{
    _key?: string;
    tag?: RawLocalized;
    title?: RawLocalized;
    subtitle?: RawLocalized;
    primaryHref?: string | null;
    primaryLabel?: RawLocalized;
    mainImage?: RawSanityImage;
    secondaryImage?: RawSanityImage;
    imageFit?: ImageFitMode;
  }> | null;
  homeAboutPhotos?: Array<{
    _key?: string;
    image?: RawSanityImage;
    alt?: RawLocalized;
    imageFit?: ImageFitMode;
  }> | null;
  homeFactoryTiles?: Array<{
    _key?: string;
    image?: RawSanityImage;
    caption?: RawLocalized;
    imageFit?: ImageFitMode;
  }> | null;
}

function toLocalized(
  raw?: RawLocalized | null,
  fallback: LocalizedText = { en: '', vi: '' },
): LocalizedText {
  const en = raw?.en?.trim() || raw?.vi?.trim() || fallback.en;
  const vi = raw?.vi?.trim() || raw?.en?.trim() || fallback.vi;
  return { en, vi };
}

function toLocalizedRichText(
  raw?: { en?: PortableTextBlock[] | null; vi?: PortableTextBlock[] | null } | null,
): LocalizedRichText | undefined {
  const enBlocks = Array.isArray(raw?.en) && raw.en.length > 0 ? raw.en : [];
  const viBlocks = Array.isArray(raw?.vi) && raw.vi.length > 0 ? raw.vi : [];
  if (enBlocks.length === 0 && viBlocks.length === 0) {
    return undefined;
  }
  return {
    en: enBlocks.length > 0 ? enBlocks : viBlocks,
    vi: viBlocks.length > 0 ? viBlocks : enBlocks,
  };
}

export function extractYouTubeId(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) return '';
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed);
    const vParam = url.searchParams.get('v');
    if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) return vParam;

    if (url.hostname === 'youtu.be') {
      const id = url.pathname.replace(/^\//, '').split('/')[0];
      if (id) return id;
    }

    const match = url.pathname.match(/\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
    if (match?.[1]) return match[1];
  } catch {
    // Fall back to returning original trimmed string if not a full URL
  }
  return trimmed;
}

function mapRawProduct(raw: RawProduct): ProductItem | null {
  if (!raw.slug) return null;

  const mainUrl =
    urlForImage(raw.mainImage as SanityImageSource, 1200) ||
    '/images/01_Xoai_say_deo_5_duong/site_dried-mango.webp';

  const galleryUrls = (raw.gallery ?? [])
    .map((img) => urlForImage(img as SanityImageSource, 1200))
    .filter((url): url is string => Boolean(url));

  const name = toLocalized(raw.name);
  const shortDescription = toLocalized(raw.shortDescription);
  const fullDescription = toLocalized(raw.fullDescription, shortDescription);
  const rawAlt =
    raw.mainImage && typeof raw.mainImage.alt === 'object'
      ? raw.mainImage.alt
      : undefined;

  return {
    slug: raw.slug,
    categoryId: raw.categoryId || 'soft-dried',
    categoryLabel: toLocalized(raw.categoryLabel, {
      en: 'Dried Mango',
      vi: 'Xoài Sấy Dẻo',
    }),
    name,
    shortDescription,
    fullDescription,
    image: mainUrl,
    imageAlt: toLocalized(rawAlt, name),
    imageFit: raw.imageFit || 'contain',
    imagePosition: extractHotspotPosition(raw.mainImage),
    gallery: galleryUrls.length > 0 ? [mainUrl, ...galleryUrls] : [mainUrl],
    highlights: (raw.highlights ?? [])
      .map((item) => toLocalized(item))
      .filter((item) => Boolean(item.en || item.vi)),
    specs: {
      ingredients: toLocalized(raw.specs?.ingredients, { en: 'Mango', vi: 'Xoài tươi' }),
      moisture: toLocalized(raw.specs?.moisture, { en: '15% – 18%', vi: '15% – 18%' }),
      brix: toLocalized(raw.specs?.brix, { en: 'Natural Brix', vi: 'Ngọt tự nhiên' }),
      shelfLife: toLocalized(raw.specs?.shelfLife, { en: '12 months', vi: '12 tháng' }),
      packaging: toLocalized(raw.specs?.packaging, {
        en: 'Retail Pouch / Bulk Carton 5kg–10kg',
        vi: 'Túi bán lẻ / Thùng sỉ 5kg–10kg',
      }),
      moq: toLocalized(raw.specs?.moq, { en: 'Negotiable', vi: 'Thỏa thuận linh hoạt' }),
      origin: toLocalized(raw.specs?.origin, {
        en: 'An Giang, Vietnam',
        vi: 'An Giang, Việt Nam',
      }),
      storage: toLocalized(raw.specs?.storage, {
        en: 'Store in a cool, dry place away from direct sunlight.',
        vi: 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.',
      }),
    },
    cutStyle: toLocalized(raw.cutStyle, {
      en: 'Whole cheek slices / Strips',
      vi: 'Lát má xoài / Sợi',
    }),
    tradeTerms: toLocalized(raw.tradeTerms, {
      en: 'Domestic Vietnam Delivery / FOB Cat Lai / CIF',
      vi: 'Giao toàn quốc / FOB Cát Lái / CIF',
    }),
    nutritionPer100g:
      raw.nutritionPer100g?.en || raw.nutritionPer100g?.vi
        ? toLocalized(raw.nutritionPer100g)
        : undefined,
    tcbspCode: raw.tcbspCode || undefined,
  };
}

function mapRawPost(raw: RawPost): NewsArticle | null {
  if (!raw.slug) return null;

  const coverUrl =
    urlForImage(raw.coverImage as SanityImageSource, 1200) ||
    '/images/drying-corridor-01.webp';
  const title = toLocalized(raw.title);
  const rawAlt =
    raw.coverImage && typeof raw.coverImage.alt === 'object'
      ? raw.coverImage.alt
      : undefined;

  return {
    slug: raw.slug,
    category: raw.category || 'production',
    categoryLabel: toLocalized(raw.categoryLabel, {
      en: 'Factory Updates',
      vi: 'Tin Nhà Máy',
    }),
    publishedAt: raw.publishedAt
      ? raw.publishedAt.slice(0, 10)
      : new Date().toISOString().slice(0, 10),
    readTimeMinutes: raw.readTimeMinutes || 4,
    title,
    excerpt: toLocalized(raw.excerpt),
    coverImage: coverUrl,
    coverAlt: toLocalized(rawAlt, title),
    imageFit: raw.imageFit || 'contain',
    imagePosition: extractHotspotPosition(raw.coverImage),
    keyTakeaways: (raw.keyTakeaways ?? [])
      .map((item) => toLocalized(item))
      .filter((item) => Boolean(item.en || item.vi)),
    sections: [],
    body: toLocalizedRichText(raw.body),
  };
}

export async function getProducts(): Promise<ProductItem[]> {
  const rawList = await safeFetch<RawProduct[]>(PRODUCTS_QUERY);
  if (!rawList || rawList.length === 0) {
    return PRODUCTS;
  }

  const mapped = rawList
    .map(mapRawProduct)
    .filter((item): item is ProductItem => item !== null);
  return mapped.length > 0 ? mapped : PRODUCTS;
}

export async function getProductBySlugFromCms(
  slug: string,
): Promise<ProductItem | undefined> {
  const raw = await safeFetch<RawProduct | null>(PRODUCT_BY_SLUG_QUERY, { slug });
  if (raw) {
    const mapped = mapRawProduct(raw);
    if (mapped) return mapped;
  }
  return PRODUCTS.find((item) => item.slug === slug);
}

export async function getRelatedProductsFromCms(
  currentSlug: string,
  limit = 3,
): Promise<ProductItem[]> {
  const all = await getProducts();
  return all.filter((item) => item.slug !== currentSlug).slice(0, limit);
}

export async function getNewsArticles(): Promise<NewsArticle[]> {
  const rawList = await safeFetch<RawPost[]>(POSTS_QUERY);
  if (!rawList || rawList.length === 0) {
    return NEWS_ARTICLES;
  }

  const mapped = rawList
    .map(mapRawPost)
    .filter((item): item is NewsArticle => item !== null);
  return mapped.length > 0 ? mapped : NEWS_ARTICLES;
}

export async function getNewsBySlugFromCms(
  slug: string,
): Promise<NewsArticle | undefined> {
  const raw = await safeFetch<RawPost | null>(POST_BY_SLUG_QUERY, { slug });
  if (raw) {
    const mapped = mapRawPost(raw);
    if (mapped) return mapped;
  }
  return NEWS_ARTICLES.find((item) => item.slug === slug);
}

export async function getRelatedNewsFromCms(
  currentSlug: string,
  limit = 3,
): Promise<NewsArticle[]> {
  const all = await getNewsArticles();
  return all.filter((item) => item.slug !== currentSlug).slice(0, limit);
}

export async function getGalleryMedia(): Promise<{
  photos: GalleryPhotoItem[];
  videos: GalleryVideoItem[];
}> {
  const rawItems = await safeFetch<RawGalleryItem[]>(GALLERY_ITEMS_QUERY);
  if (!rawItems || rawItems.length === 0) {
    return { photos: GALLERY_PHOTOS, videos: GALLERY_VIDEOS };
  }

  const photos: GalleryPhotoItem[] = [];
  const videos: GalleryVideoItem[] = [];

  for (const item of rawItems) {
    if (item.mediaType === 'video' && item.youtubeUrl) {
      const youtubeId = extractYouTubeId(item.youtubeUrl);
      if (!youtubeId) continue;

      const title = toLocalized(item.title, {
        en: 'Factory Video',
        vi: 'Video Nhà Máy',
      });
      const posterUrl =
        urlForImage(item.videoPoster, 1280) ||
        `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;

      videos.push({
        id: item._id,
        youtubeId,
        title,
        description: toLocalized(item.description),
        duration: item.duration || '02:00',
        categoryLabel: toLocalized(item.videoCategoryLabel, {
          en: 'Factory Video',
          vi: 'Video Sản Xuất',
        }),
        posterImage: posterUrl,
        posterAlt: title,
      });
    } else if (item.mediaType !== 'video' && item.image) {
      const imageUrl = urlForImage(item.image, 1400);
      if (!imageUrl) continue;

      photos.push({
        id: item._id,
        category: item.photoCategory || 'products',
        src: imageUrl,
        objectPosition: item.objectPosition || 'center',
        imageFit: item.imageFit || 'contain',
        imagePosition: extractHotspotPosition(item.image),
        title: toLocalized(item.title, {
          en: 'Factory Photo',
          vi: 'Hình Ảnh Nhà Máy',
        }),
        caption: toLocalized(item.caption),
      });
    }
  }

  return {
    photos: photos.length > 0 ? photos : GALLERY_PHOTOS,
    videos: videos.length > 0 ? videos : GALLERY_VIDEOS,
  };
}

export async function getPolicyBySlugFromCms(
  slug: PolicySlug,
): Promise<PolicyDocument> {
  const fallback = POLICIES[slug];
  const raw = await safeFetch<RawPolicy | null>(POLICY_BY_KEY_QUERY, {
    slug,
    docId: `policy-${slug}`,
  });

  if (!raw) {
    return fallback;
  }

  const richBody = toLocalizedRichText(raw.body);

  return {
    slug,
    title: toLocalized(raw.title, fallback.title),
    shortTitle: toLocalized(raw.shortTitle, fallback.shortTitle),
    subtitle: toLocalized(raw.subtitle, fallback.subtitle),
    lastUpdated: raw.lastUpdated || fallback.lastUpdated,
    sections: fallback.sections,
    body: richBody,
  };
}

export async function getSiteMedia(): Promise<SiteMediaData> {
  const raw = await safeFetch<RawSiteMedia | null>(SITE_MEDIA_QUERY);
  if (!raw) return {};

  const heroSlides: HeroSlide[] = (raw.heroSlides ?? [])
    .map((slide, idx) => {
      const mainUrl = urlForImage(slide.mainImage as SanityImageSource, 1400);
      if (!mainUrl) return null;

      const secondaryUrl = urlForImage(
        slide.secondaryImage as SanityImageSource,
        1000,
      );
      const title = toLocalized(slide.title, {
        en: 'Phuc Loc An Giang',
        vi: 'Phúc Lộc An Giang',
      });
      const mainAltRaw =
        slide.mainImage && typeof slide.mainImage.alt === 'object'
          ? slide.mainImage.alt
          : undefined;
      const secondaryAltRaw =
        slide.secondaryImage && typeof slide.secondaryImage.alt === 'object'
          ? slide.secondaryImage.alt
          : undefined;

      const mappedSlide: HeroSlide = {
        id: slide._key || `cms-slide-${idx}`,
        image: mainUrl,
        imageAlt: toLocalized(mainAltRaw, title),
        secondaryImage: secondaryUrl ?? undefined,
        secondaryImageAlt: secondaryUrl
          ? toLocalized(secondaryAltRaw, title)
          : undefined,
        imageFit: slide.imageFit || 'contain',
        imagePosition: extractHotspotPosition(slide.mainImage),
        tag: toLocalized(slide.tag, {
          en: 'An Giang • Vietnam',
          vi: 'An Giang • Việt Nam',
        }),
        title,
        subtitle: toLocalized(slide.subtitle),
        primaryHref: slide.primaryHref?.trim() || '/products',
        primaryLabel: toLocalized(slide.primaryLabel, {
          en: 'Explore Products',
          vi: 'Xem Sản Phẩm',
        }),
      };

      return mappedSlide;
    })
    .filter((item): item is HeroSlide => item !== null);

  const aboutPhotos: SiteAboutPhoto[] = (raw.homeAboutPhotos ?? [])
    .map((photo) => {
      const src = urlForImage(photo.image as SanityImageSource, 1200);
      if (!src) return null;
      const item: SiteAboutPhoto = {
        src,
        alt: toLocalized(photo.alt, {
          en: 'Phuc Loc An Giang Dried Fruit Facility',
          vi: 'Cơ sở chế biến trái cây sấy Phúc Lộc An Giang',
        }),
        imageFit: photo.imageFit || 'contain',
        imagePosition: extractHotspotPosition(photo.image),
      };
      return item;
    })
    .filter((item): item is SiteAboutPhoto => item !== null);

  const factoryTiles: SiteFactoryTile[] = (raw.homeFactoryTiles ?? [])
    .map((tile, idx) => {
      const src = urlForImage(tile.image as SanityImageSource, 1200);
      if (!src) return null;
      const caption = toLocalized(tile.caption, {
        en: 'Factory Process',
        vi: 'Quy Trình Nhà Máy',
      });
      const item: SiteFactoryTile = {
        id: tile._key || `cms-factory-${idx}`,
        image: src,
        imageAlt: caption,
        caption,
        imageFit: tile.imageFit || 'contain',
        imagePosition: extractHotspotPosition(tile.image),
      };
      return item;
    })
    .filter((item): item is SiteFactoryTile => item !== null);

  return {
    heroSlides: heroSlides.length > 0 ? heroSlides : undefined,
    aboutPhotos: aboutPhotos.length > 0 ? aboutPhotos : undefined,
    factoryTiles: factoryTiles.length > 0 ? factoryTiles : undefined,
  };
}
