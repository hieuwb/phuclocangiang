export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2026-01-01';

export const dataset =
  process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';

const rawProjectId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || '').trim();

export const isSanityConfigured =
  /^[a-z0-9-]+$/.test(rawProjectId) &&
  rawProjectId !== 'your-project-id' &&
  rawProjectId !== 'not-configured';

export const projectId = isSanityConfigured ? rawProjectId : 'not-configured';

export const readToken = process.env.SANITY_API_READ_TOKEN?.trim() || undefined;
