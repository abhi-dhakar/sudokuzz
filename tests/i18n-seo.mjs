/**
 * International SEO checks that do not need a browser: every canonical page is
 * fetched as HTML and its <head>, structured data, hreflang set, sitemap entry
 * and translation status are verified. Run against a production server:
 *
 *   npm run build && npm start
 *   node tests/i18n-seo.mjs
 */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const CANONICAL_ORIGIN = 'https://www.sudokuzz.com';
const LOCALES = ['en', 'de', 'fr', 'es', 'ja'];
const CATEGORIES = ['classic', 'killer', 'diagonal', 'alphabet', 'windoku', 'samurai'];
const LEGAL_PATHS = ['/about', '/privacy', '/terms', '/cookie-policy', '/contact'];

const langOf = (locale) => locale;
const canonicalPath = (locale, path) => (locale === 'en' ? path : path === '/' ? `/${locale}` : `/${locale}${path}`);
const routeOf = (locale, path) => canonicalPath(locale, path);

/** English UI strings that must never survive on a translated page. */
const ENGLISH_MARKERS = [
    '＋ New Game',
    'Grid Size',
    'Puzzle Solved',
    'Keep playing',
    'Leave game',
    'Preparing your puzzle',
    'How to play',
    'Mistakes',
];

function attr(html, re) {
    const match = html.match(re);
    return match ? match[1] : null;
}

function head(html) {
    const lang = attr(html, /<html[^>]*\blang="([^"]+)"/);
    const title = attr(html, /<title>([\s\S]*?)<\/title>/);
    const description = attr(html, /<meta name="description" content="([^"]*)"/);
    const canonical = attr(html, /<link rel="canonical" href="([^"]+)"/);
    const alternates = {};
    for (const m of html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/g)) {
        alternates[m[1]] = m[2];
    }
    const ogLocale = attr(html, /<meta property="og:locale" content="([^"]+)"/);
    const ogUrl = attr(html, /<meta property="og:url" content="([^"]+)"/);
    const twitterCard = attr(html, /<meta name="twitter:card" content="([^"]+)"/);
    const h1s = [...html.matchAll(/<h1[\s>][\s\S]*?<\/h1>/g)].map((m) => m[0]);
    const jsonLd = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    return { lang, title, description, canonical, alternates, ogLocale, ogUrl, twitterCard, h1s, jsonLd };
}

const pages = new Map();
let failures = 0;

function check(label, fn) {
    try {
        fn();
    } catch (error) {
        failures += 1;
        console.error(`FAIL ${label}\n     ${error.message}`);
    }
}

// ---------------------------------------------------------------- fetch pages
for (const locale of LOCALES) {
    for (const path of ['/', ...CATEGORIES.map((c) => `/${c}`)]) {
        const route = routeOf(locale, path);
        const response = await fetch(`${BASE}${route}`, { headers: { 'user-agent': 'sudokuzz-seo-test' } });
        check(`${route} status`, () => assert.equal(response.status, 200));
        const html = await response.text();
        pages.set(`${locale}:${path}`, { route, html, ...head(html) });
    }
}

// ------------------------------------------------------------ per-page checks
const titles = new Map();
const descriptions = new Map();
for (const [key, page] of pages) {
    const [locale, path] = key.split(':');
    check(`${page.route} lang`, () => assert.equal(page.lang, langOf(locale)));
    check(`${page.route} title`, () => assert.ok(page.title && page.title.length > 15));
    check(`${page.route} description`, () => assert.ok(page.description && page.description.length >= 70));
    check(`${page.route} single h1`, () => assert.equal(page.h1s.length, 1));
    check(`${page.route} canonical self-reference`, () => {
        const canonical = new URL(page.canonical, BASE);
        assert.equal(canonical.pathname, page.route);
    });
    check(`${page.route} og/twitter`, () => {
        assert.ok(page.ogLocale, 'og:locale');
        assert.equal(new URL(page.ogUrl, BASE).pathname, page.route);
        assert.equal(page.twitterCard, 'summary');
    });
    check(`${page.route} hreflang set`, () => {
        assert.deepEqual(Object.keys(page.alternates).sort(), [...LOCALES, 'x-default'].sort());
        for (const locale of LOCALES) assert.equal(new URL(page.alternates[locale], BASE).pathname, routeOf(locale, path));
        assert.equal(new URL(page.alternates['x-default'], BASE).pathname, routeOf('en', path));
    });
    check(`${page.route} structured data`, () => {
        assert.ok(page.jsonLd.length >= 1, 'at least one JSON-LD block');
        const blocks = page.jsonLd.map((raw) => JSON.parse(raw));
        const faq = blocks.find((block) => block['@type'] === 'FAQPage');
        assert.ok(faq, 'FAQPage present');
        assert.equal(faq.mainEntity.length, 3);
        for (const item of faq.mainEntity) {
            assert.equal(item['@type'], 'Question');
            assert.ok(item.name.length > 5);
            assert.ok(item.acceptedAnswer.text.length > 20);
        }
        if (path === '/') {
            const site = blocks.find((block) => Array.isArray(block['@graph']));
            assert.ok(site, 'WebSite graph on the homepage');
            const types = site['@graph'].map((node) => node['@type']);
            assert.ok(types.includes('WebSite'));
            assert.ok(types.includes('WebApplication'));
        } else {
            const crumbs = blocks.find((block) => block['@type'] === 'BreadcrumbList');
            assert.ok(crumbs, 'BreadcrumbList present');
            assert.equal(crumbs.itemListElement.length, 2);
        }
    });
    check(`${page.route} indexable`, () => assert.ok(!/name="robots"[^>]*noindex/.test(page.html)));

    // Unique titles/descriptions inside a locale.
    if (!titles.has(locale)) titles.set(locale, new Map());
    if (!descriptions.has(locale)) descriptions.set(locale, new Map());
    check(`${page.route} unique title`, () => {
        const seen = titles.get(locale);
        assert.ok(!seen.has(page.title), `duplicate title: ${page.title}`);
        seen.set(page.title, page.route);
    });
    check(`${page.route} unique description`, () => {
        const seen = descriptions.get(locale);
        assert.ok(!seen.has(page.description), `duplicate description on ${page.route}`);
        seen.set(page.description, page.route);
    });

    if (locale !== 'en') {
        check(`${page.route} fully translated`, () => {
            for (const marker of ENGLISH_MARKERS) {
                assert.ok(!page.html.includes(marker), `untranslated string "${marker}" on ${page.route}`);
            }
        });
    }
}

// ------------------------------------------------------- hreflang reciprocity
for (const [key, page] of pages) {
    const [locale, path] = key.split(':');
    check(`${page.route} reciprocal hreflang`, () => {
        for (const other of LOCALES) {
            const target = pages.get(`${other}:${path}`);
            const canonicalOfTarget = new URL(target.canonical, BASE).pathname;
            assert.equal(new URL(page.alternates[other], BASE).pathname, canonicalOfTarget);
            assert.equal(new URL(target.alternates[locale], BASE).pathname, page.route);
        }
    });
}

// ------------------------------------------------------------- /en aliases
for (const path of ['/', ...CATEGORIES.map((c) => `/${c}`)]) {
    const alias = path === '/' ? '/en' : `/en${path}`;
    const response = await fetch(`${BASE}${alias}`);
    check(`${alias} alias`, () => assert.equal(response.status, 200));
    const aliasHead = head(await response.text());
    check(`${alias} canonicalises to English`, () => {
        assert.equal(new URL(aliasHead.canonical, BASE).pathname, path);
        assert.equal(new URL(aliasHead.alternates['en'], BASE).pathname, path);
    });
}

// ------------------------------------------------------------------ sitemap
const sitemapResponse = await fetch(`${BASE}/sitemap.xml`);
const sitemap = await sitemapResponse.text();
check('sitemap status', () => assert.equal(sitemapResponse.status, 200));
check('sitemap content type', () => assert.match(
    sitemapResponse.headers.get('content-type') || '',
    /^application\/xml;\s*charset=utf-8$/i,
));
check('sitemap XML declaration and protocol namespace', () => {
    assert.match(sitemap, /^<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9" xmlns:xhtml="http:\/\/www\.w3\.org\/1999\/xhtml">/);
});
let sitemapLocs = [];
let sitemapBrowser;
try {
    sitemapBrowser = await chromium.launch({ headless: true });
    const page = await sitemapBrowser.newPage();
    const parsed = await page.evaluate((xml) => {
        const document = new DOMParser().parseFromString(xml, 'application/xml');
        const root = document.documentElement;
        return {
            parserError: document.querySelector('parsererror')?.textContent ?? null,
            rootName: root.localName,
            namespace: root.namespaceURI,
            urls: [...root.children].map((url) => ({
                name: url.localName,
                locName: url.children[0]?.localName,
                loc: url.children[0]?.textContent,
                childCount: url.children.length,
                lastmod: [...url.children].find((child) => child.localName === 'lastmod')?.textContent,
                alternates: [...url.children].filter((child) => child.localName === 'link').map((child) => ({
                    hreflang: child.getAttribute('hreflang'),
                    href: child.getAttribute('href'),
                })),
            })),
        };
    }, sitemap);
    check('sitemap is parseable XML', () => {
        assert.equal(parsed.parserError, null);
        assert.equal(parsed.rootName, 'urlset');
        assert.equal(parsed.namespace, 'http://www.sitemaps.org/schemas/sitemap/0.9');
    });
    check('sitemap URL elements', () => {
        assert.ok(parsed.urls.every((url) => url.name === 'url' && url.locName === 'loc' && url.childCount === 8));
        assert.ok(parsed.urls.every((url) => /^\d{4}-\d{2}-\d{2}$/.test(url.lastmod)));
        assert.ok(parsed.urls.every((url) => url.alternates.length === 6));
    });
    sitemapLocs = parsed.urls.map((url) => url.loc);
} catch (error) {
    check('sitemap is parseable XML', () => { throw error; });
} finally {
    await sitemapBrowser?.close();
}
check('sitemap canonical URLs', () => {
    const expected = new Set();
    for (const locale of LOCALES) {
        for (const path of ['/', ...CATEGORIES.map((category) => `/${category}`), ...LEGAL_PATHS]) {
            expected.add(`${CANONICAL_ORIGIN}${routeOf(locale, path)}`);
        }
    }
    assert.equal(sitemapLocs.length, expected.size);
    assert.equal(new Set(sitemapLocs).size, sitemapLocs.length, 'no duplicate <loc>');
    assert.deepEqual(new Set(sitemapLocs), expected);
    for (const loc of sitemapLocs) {
        const url = new URL(loc);
        assert.equal(url.origin, CANONICAL_ORIGIN, `canonical origin for ${loc}`);
        assert.ok(!/localhost|127\.0\.0\.1|0\.0\.0\.0/i.test(loc), `no localhost URL: ${loc}`);
        assert.ok(!url.pathname.startsWith('/en'), `no English alias URL: ${loc}`);
        assert.ok(expected.has(loc), `indexable page ${url.pathname}`);
    }
});

// ------------------------------------------------------------------- robots
const robotsResponse = await fetch(`${BASE}/robots.txt`);
const robots = await robotsResponse.text();
check('robots status', () => assert.equal(robotsResponse.status, 200));
check('robots allows crawling', () => {
    assert.match(robots, /User-Agent: \*/);
    assert.match(robots, /Allow: \//);
    assert.ok(!/Disallow: \/(?!$)/m.test(robots.replace(/Sitemap:[^\n]*/g, '')), 'no public path disallowed');
});
check('robots sitemap', () => assert.match(robots, new RegExp(`Sitemap: ${CANONICAL_ORIGIN.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\/sitemap\\.xml`)));
check('robots sitemap resolvable', () => {
    const sitemapUrl = new URL(robots.match(/Sitemap: (\S+)/)[1]);
    assert.equal(sitemapUrl.pathname, '/sitemap.xml');
});

// --------------------------------------------------------------- 404 handling
for (const path of ['/nope', '/de/not-a-variant', '/en/nope']) {
    const response = await fetch(`${BASE}${path}`);
    check(`${path} 404`, () => assert.equal(response.status, 404));
}

if (failures) {
    console.error(`\n${failures} international SEO check(s) failed.`);
    process.exit(1);
}
console.log(`PASS: ${pages.size} localized pages, hreflang reciprocity, structured data, sitemap and robots.`);
