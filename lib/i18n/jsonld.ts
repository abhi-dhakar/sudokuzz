import { HTML_LANG, absoluteUrl, localePath, type Category, type Locale } from './config';
import { getDictionary, getLearningContent } from './index';
import type { LearningContent } from './types';

/** Quote JSON-LD safely for inline <script> usage. */
export function serializeJsonLd(data: unknown): string {
    return JSON.stringify(data).replace(/</g, '\\u003c').replace(/>/g, '\\u003e').replace(/&/g, '\\u0026');
}

/**
 * Site + application markup for the homepage of each locale.
 * Only facts that are true of this website are asserted: it is a free,
 * browser-based Sudoku game with no account requirement.
 */
export function websiteJsonLd(locale: Locale) {
    const dict = getDictionary(locale);
    const home = absoluteUrl(localePath(locale, '/'));
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': `${home}#website`,
                name: 'Sudokuzz',
                url: home,
                inLanguage: HTML_LANG[locale],
                description: dict.meta.siteDescription,
                publisher: { '@type': 'Organization', name: 'Sudokuzz', url: absoluteUrl('/') },
            },
            {
                '@type': 'WebApplication',
                '@id': `${home}#app`,
                name: 'Sudokuzz',
                url: home,
                applicationCategory: 'GameApplication',
                operatingSystem: 'Any',
                browserRequirements: 'Requires JavaScript',
                isAccessibleForFree: true,
                inLanguage: [HTML_LANG[locale]],
                description: dict.meta.siteDescription,
            },
        ],
    };
}

/** FAQ markup mirrored from the visible guide on the page. */
export function faqJsonLd(content: LearningContent) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: content.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    };
}

/** Breadcrumb markup for the visible breadcrumb trail. */
export function breadcrumbJsonLd(locale: Locale, category: Category) {
    const dict = getDictionary(locale);
    const content = getLearningContent(locale)[category];
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: dict.guide.breadcrumbHome,
                item: absoluteUrl(localePath(locale, '/')),
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: content.name,
                item: absoluteUrl(localePath(locale, `/${category}`)),
            },
        ],
    };
}
