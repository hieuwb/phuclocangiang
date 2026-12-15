export const PRODUCTS_QUERY = `
  *[_type == "product" && defined(slug.current)] | order(coalesce(orderRank, 999) asc, _createdAt asc) {
    "slug": slug.current,
    categoryId,
    categoryLabel,
    name,
    shortDescription,
    fullDescription,
    mainImage,
    imageFit,
    gallery,
    highlights,
    specs,
    cutStyle,
    tradeTerms,
    nutritionPer100g,
    tcbspCode
  }
`;

export const PRODUCT_BY_SLUG_QUERY = `
  *[_type == "product" && slug.current == $slug][0] {
    "slug": slug.current,
    categoryId,
    categoryLabel,
    name,
    shortDescription,
    fullDescription,
    mainImage,
    imageFit,
    gallery,
    highlights,
    specs,
    cutStyle,
    tradeTerms,
    nutritionPer100g,
    tcbspCode
  }
`;

export const POSTS_QUERY = `
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc, _createdAt desc) {
    "slug": slug.current,
    category,
    categoryLabel,
    publishedAt,
    readTimeMinutes,
    title,
    excerpt,
    coverImage,
    imageFit,
    keyTakeaways,
    body
  }
`;

export const POST_BY_SLUG_QUERY = `
  *[_type == "post" && slug.current == $slug][0] {
    "slug": slug.current,
    category,
    categoryLabel,
    publishedAt,
    readTimeMinutes,
    title,
    excerpt,
    coverImage,
    imageFit,
    keyTakeaways,
    body
  }
`;

export const GALLERY_ITEMS_QUERY = `
  *[_type == "galleryItem"] | order(coalesce(orderRank, 999) asc, _createdAt asc) {
    _id,
    mediaType,
    title,
    photoCategory,
    image,
    objectPosition,
    imageFit,
    caption,
    youtubeUrl,
    videoPoster,
    duration,
    videoCategoryLabel,
    description
  }
`;

export const POLICY_BY_KEY_QUERY = `
  *[_type == "policyPage" && (policyKey == $slug || _id == $docId)][0] {
    policyKey,
    title,
    shortTitle,
    subtitle,
    lastUpdated,
    body
  }
`;

export const SITE_MEDIA_QUERY = `
  *[_type == "siteMedia" && _id == "site-media"][0] {
    heroSlides,
    homeAboutPhotos,
    homeFactoryTiles
  }
`;
