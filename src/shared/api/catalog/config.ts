import { GROZZE_API_URL } from '../grozze/config';

/**
 * Catalog (movies, cinemas and showtimes) through the Grozze API, which
 * relays api-grozze.vibezz.com with its own cache (24 h for movies and
 * cinemas, 1 h for showtimes). Same paths as the catalog, minus `/api`.
 */
export const CATALOG_API_URL = `${GROZZE_API_URL}/catalog`;

/**
 * How long the site reuses a catalog response before asking the Grozze API
 * again (cheap: the API answers from its cache).
 */
export const CATALOG_CACHE_SECONDS = 300;

/** Where the image files named by the catalog API (`vibezz_123.png`) live. */
export const CATALOG_IMAGE_URL = (
  process.env.NEXT_PUBLIC_CATALOG_IMAGE_URL || 'https://assets.cine3.com.br'
).replace(/\/+$/, '');
