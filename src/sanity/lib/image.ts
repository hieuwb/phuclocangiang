import {
  createImageUrlBuilder,
  type SanityImageSource,
} from '@sanity/image-url';
import { dataset, isSanityConfigured, projectId } from '../env';

const builder = createImageUrlBuilder({ projectId, dataset });

export function urlForImage(
  source: SanityImageSource | null | undefined,
  width?: number,
): string | null {
  if (!isSanityConfigured || !source) {
    return null;
  }

  try {
    const img = builder.image(source).auto('format').fit('max');
    return width ? img.width(width).url() : img.url();
  } catch {
    return null;
  }
}
