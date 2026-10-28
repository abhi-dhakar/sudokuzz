import { LOCALES, PUBLIC_PATHS, localePath } from '@/lib/i18n/config';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

function escapeXml(value: string): string {
    return value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

/**
 * XML sitemap for every canonical, indexable page in all five languages.
 * The URL set is built from the routes that exist and are indexable: the
 * English canonical paths and each supported localized equivalent. English
 * `/en` aliases are intentionally omitted because they canonicalize elsewhere.
 * Every location uses the centralized canonical origin from lib/site.ts.
 */
export function GET() {
    const urls = PUBLIC_PATHS.flatMap((path) =>
        LOCALES.map((locale) => `${SITE_URL}${localePath(locale, path)}`),
    );
    const entries = urls.map((url) => `    <url><loc>${escapeXml(url)}</loc></url>`);

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`;

    return new Response(xml, {
        headers: {
            'content-type': 'application/xml; charset=utf-8',
            'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
