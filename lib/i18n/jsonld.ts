import { HTML_LANG, LOCALES, absoluteUrl, localePath, type Category, type Locale } from './config';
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
    const languages = LOCALES.map((item) => HTML_LANG[item]);
    const offer = { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' };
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
                inLanguage: languages,
                offers: offer,
                description: dict.meta.siteDescription,
            },
            {
                '@type': 'Game',
                '@id': `${home}#game`,
                name: 'Sudokuzz',
                url: home,
                gamePlatform: 'Web browser',
                isAccessibleForFree: true,
                inLanguage: languages,
                offers: offer,
                description: dict.meta.siteDescription,
            },
        ],
    };
}

/** Web application and game entities for an individual variant landing page. */
export function gameJsonLd(locale: Locale, category: Category) {
    const content = getLearningContent(locale)[category];
    const url = absoluteUrl(localePath(locale, `/${category}`));
    const languages = LOCALES.map((item) => HTML_LANG[item]);
    const offer = { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' };
    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebApplication',
                '@id': `${url}#app`,
                name: `${content.name} Sudoku`,
                url,
                applicationCategory: 'GameApplication',
                operatingSystem: 'Any',
                browserRequirements: 'Requires JavaScript',
                isAccessibleForFree: true,
                inLanguage: languages,
                offers: offer,
                description: content.description,
            },
            {
                '@type': 'Game',
                '@id': `${url}#game`,
                name: `${content.name} Sudoku`,
                url,
                gamePlatform: 'Web browser',
                isAccessibleForFree: true,
                inLanguage: languages,
                offers: offer,
                description: content.description,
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

export function faqItemsJsonLd(faqs: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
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
