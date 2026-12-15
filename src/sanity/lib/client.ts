import { createClient } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId, readToken } from '../env';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: !readToken,
  token: readToken,
  perspective: 'published',
});

export async function safeFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T | null> {
  if (!isSanityConfigured) {
    return null;
  }

  try {
    return await sanityClient.fetch<T>(query, params, {
      next: { revalidate: 60 },
    });
  } catch (error) {
    console.error('[Sanity fetch error]', error);
    return null;
  }
}
