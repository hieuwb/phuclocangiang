import type { PortableTextBlock } from '@portabletext/react';

export type Locale = 'en' | 'vi';

export type ImageFitMode = 'contain' | 'cover';

export interface LocalizedText {
  en: string;
  vi: string;
}

export interface LocalizedRichText {
  en: PortableTextBlock[];
  vi: PortableTextBlock[];
}
