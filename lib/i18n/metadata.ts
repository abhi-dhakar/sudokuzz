import type { Metadata, Viewport } from 'next';
import { IS_SITE_URL_CONFIGURED, SITE_URL } from '@/lib/site';
import {
    LOCALES,
    OG_LOCALE,
    absoluteUrl,
    languageAlternates,
    localePath,
    LEGAL_PAGE_PATHS,
    type Category,
    type LegalPage,
    type Locale,
} from './config';
import { getDictionary, getLegalContent } from './index';

const ICONS: Metadata['icons'] = {
    icon: [
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon.ico', sizes: 'any' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
};

/** Shared viewport/theme settings for every locale root layout. */
export const ROOT_VIEWPORT: Viewport = {
    width: 'device-width',
    initialScale: 1,
    viewportFit: 'cover',
    // Keep browser/status-bar chrome light even when the puzzle uses Dark.
    themeColor: '#f6f7fb',
};

/** Document-level metadata shared by all pages of a locale. */
export function buildRootMetadata(locale: Locale): Metadata {
    const dict = getDictionary(locale);
    return {
        ...(IS_SITE_URL_CONFIGURED ? { metadataBase: new URL(SITE_URL) } : {}),
        applicationName: 'Sudokuzz',
        description: dict.meta.siteDescription,
        icons: ICONS,
        manifest: '/site.webmanifest',
        appleWebApp: {
            capable: true,
            title: 'Sudokuzz',
            statusBarStyle: 'default',
        },
        formatDetection: { telephone: false },
    };
}

type PageMetaInput = {
    locale: Locale;
    /** Canonical (unprefixed) path of the page, e.g. `/` or `/killer`. */
    path: string;
    title: string;
    description: string;
    /**
     * True for the `/en/...` aliases: they canonicalise to the unprefixed
     * English URL, so only one English URL stays indexable.
     */
    alias?: boolean;
};

function pageMetadata({ locale, path, title, description, alias = false }: PageMetaInput): Metadata {
    const dict = getDictionary(locale);
    const canonical = absoluteUrl(alias ? path : localePath(locale, path));
    const languages = languageAlternates(path);
    // Social images need an absolute URL. Only emit them once the production
    // origin is configured (`SITE_URL` in lib/site.ts), so the localhost
    // development fallback can never ship as an image URL.
    const image = IS_SITE_URL_CONFIGURED
        ? { url: absoluteUrl('/logo.png'), width: 1254, height: 1254, alt: dict.meta.ogImageAlt }
        : null;

    return {
        title,
        description,
        alternates: { canonical, languages },
        openGraph: {
            type: 'website',
            siteName: 'Sudokuzz',
            title,
            description,
            url: canonical,
            locale: OG_LOCALE[locale],
            alternateLocale: LOCALES.filter((item) => item !== locale).map((item) => OG_LOCALE[item]),
            ...(image ? { images: [image] } : {}),
        },
        twitter: {
            card: 'summary',
            title,
            description,
            ...(image ? { images: [image] } : {}),
        },
        robots: { index: true, follow: true },
    };
}

export function buildHomeMetadata(locale: Locale, options: { alias?: boolean } = {}): Metadata {
    const dict = getDictionary(locale);
    return pageMetadata({
        locale,
        path: '/',
        title: dict.meta.home.title,
        description: dict.meta.home.description,
        alias: options.alias,
    });
}

export function buildCategoryMetadata(
    locale: Locale,
    category: Category,
    options: { alias?: boolean } = {}
): Metadata {
    const dict = getDictionary(locale);
    const copy = dict.meta.categories[category];
    return pageMetadata({
        locale,
        path: `/${category}`,
        title: copy.title,
        description: copy.description,
        alias: options.alias,
    });
}

export function buildLegalMetadata(
    locale: Locale,
    page: LegalPage,
    options: { alias?: boolean } = {}
): Metadata {
    const copy = getLegalContent(locale).pages[page];
    return pageMetadata({
        locale,
        path: LEGAL_PAGE_PATHS[page],
        title: copy.title,
        description: copy.description,
        alias: options.alias,
    });
}
