/**
 * International SEO checks that do not need a browser: every canonical page is
 * fetched as HTML and its <head>, structured data, hreflang set, sitemap entry
 * and translation status are verified. Run against a production server:
 *
 *   npm run build && npm start
 *   node tests/i18n-seo.mjs
 */
import assert from 'node:assert/strict';

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const LOCALES = ['en', 'de', 'fr', 'es', 'ja'];
const CATEGORIES = ['classic', 'killer', 'diagonal', 'alphabet', 'windoku', 'samurai'];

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
check('sitemap content type', () => assert.match(sitemapResponse.headers.get('content-type') || '', /xml/));
check('sitemap urls', () => {
    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
    assert.equal(locs.length, LOCALES.length * 7);
    assert.equal(new Set(locs).size, locs.length, 'no duplicate <loc>');
    for (const [key, page] of pages) {
        assert.ok(locs.includes(key.startsWith('en:') ? page.route : page.route), `missing ${page.route}`);
    }
    const englishPaths = ['/', ...CATEGORIES.map((c) => `/${c}`)];
    for (const loc of locs) {
        const localized = LOCALES.filter((l) => l !== 'en').some((l) => loc === `/${l}` || loc.startsWith(`/${l}/`));
        assert.ok(localized || englishPaths.includes(loc), `unexpected sitemap url ${loc}`);
        assert.ok(loc !== '/en' && !loc.startsWith('/en/'), 'no /en alias in the sitemap');
    }
});
check('sitemap alternates', () => {
    assert.equal((sitemap.match(/<xhtml:link rel="alternate" hreflang="en"/g) || []).length, LOCALES.length * 7);
    assert.equal((sitemap.match(/hreflang="x-default"/g) || []).length, LOCALES.length * 7);
});
check('sitemap matches canonical urls', () => {
    for (const m of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
        const pathname = new URL(m[1]).pathname;
        const match = [...pages.values()].find((page) => new URL(page.canonical, BASE).pathname === pathname);
        assert.ok(match, `sitemap url without canonical page: ${pathname}`);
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
check('robots sitemap', () => assert.match(robots, /Sitemap: https?:\/\/\S+\/sitemap\.xml/));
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
