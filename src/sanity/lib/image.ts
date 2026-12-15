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

export function extractHotspotPosition(source: unknown): string | undefined {
  if (!source || typeof source !== 'object') {
    return undefined;
  }

  const record = source as {
    hotspot?: { x?: unknown; y?: unknown } | null;
  };
  const x = record.hotspot?.x;
  const y = record.hotspot?.y;

  if (typeof x !== 'number' || typeof y !== 'number') {
    return undefined;
  }

  const xPct = Math.min(100, Math.max(0, Math.round(x * 100)));
  const yPct = Math.min(100, Math.max(0, Math.round(y * 100)));
  return `${xPct}% ${yPct}%`;
}
