import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

/**
 * Everything a player can open is crawlable, including the CSS/JS bundles
 * Next.js needs to render the game, so nothing public is disallowed. The
 * sitemap is advertised with an absolute URL derived from the canonical
 * origin in lib/site.ts.
 */
export function GET() {
    const body = [
        'User-Agent: *',
        'Allow: /',
        '',
        `Sitemap: ${SITE_URL}/sitemap.xml`,
        '',
    ].join('\n');

    return new Response(body, {
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
