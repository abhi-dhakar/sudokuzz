/**
 * Single source of truth for the locales, puzzle categories and URL helpers.
 * Everything in this module is dependency-free so it can be imported from
 * server components, client components, route handlers and scripts.
 */

import { IS_SITE_URL_CONFIGURED, SITE_URL } from '../site';

export const LOCALES = ['en', 'de', 'fr', 'es', 'ja'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** Native language names, used by the language selector and footer links. */
export const LOCALE_LABELS: Record<Locale, string> = {
    en: 'English',
    de: 'Deutsch',
    fr: 'Français',
    es: 'Español',
    ja: '日本語',
};

/** Short codes for the compact selector on narrow screens. */
export const LOCALE_SHORT: Record<Locale, string> = {
    en: 'EN',
    de: 'DE',
    fr: 'FR',
    es: 'ES',
    ja: 'JA',
};

/** `lang` attribute value. A single tag per locale is intentional: the copy is
 * written in neutral/standard variants (e.g. neutral Spanish for ES + LatAm). */
export const HTML_LANG: Record<Locale, string> = {
    en: 'en',
    de: 'de',
    fr: 'fr',
    es: 'es',
    ja: 'ja',
};

/** Open Graph locale values (these are region based by spec). */
export const OG_LOCALE: Record<Locale, string> = {
    en: 'en_US',
    de: 'de_DE',
    fr: 'fr_FR',
    es: 'es_ES',
    ja: 'ja_JP',
};

export const CATEGORIES = ['classic', 'killer', 'diagonal', 'alphabet', 'windoku', 'samurai'] as const;
export type Category = (typeof CATEGORIES)[number];

export function isLocale(value: unknown): value is Locale {
    return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

export function isCategory(value: unknown): value is Category {
    return typeof value === 'string' && (CATEGORIES as readonly string[]).includes(value);
}

/**
 * English is served from the unprefixed URLs that already exist and are
 * indexed (`/`, `/classic`, ...). Every other locale is prefixed.
 * English also answers on `/en` and `/en/classic`; those pages canonicalise
 * to the unprefixed URL so there is exactly one indexable English URL.
 */
export function localePath(locale: Locale, path: string = '/'): string {
    const clean = path.startsWith('/') ? path : `/${path}`;
    if (locale === DEFAULT_LOCALE) return clean;
    return clean === '/' ? `/${locale}` : `/${locale}${clean}`;
}

/** Homepage path for a locale. */
export function homePath(locale: Locale): string {
    return localePath(locale, '/');
}

/** Canonical (unprefixed, English-first) path of a category page. */
export function categoryPath(category: Category): string {
    return `/${category}`;
}

export type ParsedPath = {
    /** Locale implied by the URL prefix (defaults to English). */
    locale: Locale;
    /** Path with any locale prefix removed, e.g. `/de/killer` -> `/killer`. */
    path: string;
    /** True when the URL carries an explicit locale prefix. */
    prefixed: boolean;
};

/** Split a pathname into its locale prefix and the canonical English path. */
export function parsePath(pathname: string): ParsedPath {
    const segments = pathname.split('/').filter(Boolean);
    const first = segments[0];
    if (first && isLocale(first)) {
        const rest = segments.slice(1);
        return { locale: first, path: rest.length ? `/${rest.join('/')}` : '/', prefixed: true };
    }
    return { locale: DEFAULT_LOCALE, path: pathname || '/', prefixed: false };
}

/** Category implied by a canonical path (homepage = classic). */
export function categoryFromPath(path: string): Category | null {
    const segments = path.split('/').filter(Boolean);
    if (segments.length === 0) return 'classic';
    if (segments.length === 1 && isCategory(segments[0])) return segments[0];
    return null;
}

/**
 * Production site origin, re-exported from the single `SITE_URL` declaration
 * in `lib/site.ts`. When no origin is configured this returns an empty string,
 * so canonical/hreflang URLs are emitted as root-relative paths and the
 * sitemap/robots routes fall back to the origin of the incoming request.
 */
export function getSiteUrl(): string {
    return IS_SITE_URL_CONFIGURED ? SITE_URL : '';
}

/** Absolute URL when the production origin is configured, otherwise the path. */
export function absoluteUrl(path: string): string {
    const base = getSiteUrl();
    const clean = path.startsWith('/') ? path : `/${path}`;
    return base ? `${base}${clean}` : clean;
}

/** Resolve the origin of an incoming request (used by sitemap.xml/robots.txt). */
export function requestOrigin(request: Request): string {
    if (IS_SITE_URL_CONFIGURED) return SITE_URL;
    const forwardedHost = request.headers.get('x-forwarded-host');
    const host = forwardedHost || request.headers.get('host') || new URL(request.url).host;
    const forwardedProto = request.headers.get('x-forwarded-proto');
    const proto = forwardedProto || (host.startsWith('localhost') || /^(127\.|0\.0\.0\.0|\[)/.test(host) ? 'http' : 'https');
    return `${proto}://${host}`;
}

/** All indexable paths of the site, in navigation order. */
export const PUBLIC_PATHS: string[] = ['/', ...CATEGORIES.map((category) => `/${category}`)];

/**
 * hreflang map for a canonical path: every locale plus x-default.
 * `x-default` points at the English page, which is the language-neutral entry.
 */
export function languageAlternates(path: string): Record<string, string> {
    const result: Record<string, string> = {};
    for (const locale of LOCALES) result[locale] = absoluteUrl(localePath(locale, path));
    result['x-default'] = absoluteUrl(localePath(DEFAULT_LOCALE, path));
    return result;
}
