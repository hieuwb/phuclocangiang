import type { SchemaTypeDefinition } from 'sanity';
import {
  blockContentType,
  localizedBlockContentType,
  localizedStringType,
  localizedTextType,
} from './localized';
import { productType } from './product';
import { postType } from './post';
import { galleryItemType } from './galleryItem';
import { policyPageType } from './policyPage';

export const schemaTypes: SchemaTypeDefinition[] = [
  localizedStringType,
  localizedTextType,
  blockContentType,
  localizedBlockContentType,
  productType,
  postType,
  galleryItemType,
  policyPageType,
];
