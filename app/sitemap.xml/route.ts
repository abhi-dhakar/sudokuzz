import { LOCALES, PUBLIC_PATHS, localePath, requestOrigin } from '@/lib/i18n/config';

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
 * Each URL lists all of its translations (including itself) plus x-default,
 * mirroring the hreflang annotations in the page <head>.
 *
 * The origin comes from `SITE_URL` (lib/site.ts, configured through
 * NEXT_PUBLIC_SITE_URL), falling back to the incoming request host so
 * local/preview deployments stay valid without hard-coding a domain.
 */
export function GET(request: Request) {
    const origin = requestOrigin(request);
    const urls = PUBLIC_PATHS.flatMap((path) => {
        const alternates = [
            ...LOCALES.map((locale) => ({ hreflang: locale, href: `${origin}${localePath(locale, path)}` })),
            { hreflang: 'x-default', href: `${origin}${localePath('en', path)}` },
        ];
        return LOCALES.map((locale) => {
            const loc = `${origin}${localePath(locale, path)}`;
            const links = alternates
                .map((alternate) => `        <xhtml:link rel="alternate" hreflang="${alternate.hreflang}" href="${escapeXml(alternate.href)}" />`)
                .join('\n');
            return `    <url>\n        <loc>${escapeXml(loc)}</loc>\n${links}\n    </url>`;
        });
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;

    return new Response(xml, {
        headers: {
            'content-type': 'application/xml; charset=utf-8',
            'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
