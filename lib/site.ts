/**
 * Single source of truth for the website domain.
 *
 * `NEXT_PUBLIC_SITE_URL` is the only origin declaration in the project: every
 * canonical URL, hreflang alternate, Open Graph/Twitter image, JSON-LD `url`,
 * sitemap `<loc>` and robots `Sitemap:` line is derived from `SITE_URL` below.
 *
 * When the deployment origin is not configured, the local development origin
 * is used so client-side absolute URLs still work. `IS_SITE_URL_CONFIGURED`
 * lets the SEO builders keep their tags root-relative in that case instead of
 * publishing the localhost fallback.
 */
const configuredSiteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "").trim().replace(/\/+$/, "");

/** True when a deployment origin was explicitly configured. */
export const IS_SITE_URL_CONFIGURED = configuredSiteUrl.length > 0;

/** Absolute origin of the website, without a trailing slash. */
export const SITE_URL = configuredSiteUrl || "http://localhost:3000";
