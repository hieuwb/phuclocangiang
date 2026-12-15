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
import { siteMediaType } from './siteMedia';

export const schemaTypes: SchemaTypeDefinition[] = [
  localizedStringType,
  localizedTextType,
  blockContentType,
  localizedBlockContentType,
  siteMediaType,
  productType,
  postType,
  galleryItemType,
  policyPageType,
];
