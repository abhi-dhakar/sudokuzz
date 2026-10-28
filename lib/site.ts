/**
 * Single source of truth for the website domain.
 *
 * `SITE_URL` is the only origin declaration in the project: every canonical
 * URL, hreflang alternate, Open Graph/Twitter image, JSON-LD `url`,
 * sitemap `<loc>` and robots `Sitemap:` line is derived from `SITE_URL` below.
 *
 * The canonical production origin is fixed here so requests and stale local
 * environment variables cannot change the public URL host.
 */
export const IS_SITE_URL_CONFIGURED = true;

/** Absolute origin of the website, without a trailing slash. */
export const SITE_URL = "https://www.sudokuzz.com";
