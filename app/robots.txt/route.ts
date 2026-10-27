import { requestOrigin } from '@/lib/i18n/config';

export const dynamic = 'force-dynamic';

/**
 * Everything a player can open is crawlable, including the CSS/JS bundles
 * Next.js needs to render the game, so nothing public is disallowed. The
 * sitemap is advertised with an absolute URL derived from the deployment
 * origin (`SITE_URL` in lib/site.ts, or the request host as a fallback).
 */
export function GET(request: Request) {
    const origin = requestOrigin(request);
    const body = [
        'User-Agent: *',
        'Allow: /',
        '',
        `Sitemap: ${origin}/sitemap.xml`,
        '',
    ].join('\n');

    return new Response(body, {
        headers: {
            'content-type': 'text/plain; charset=utf-8',
            'cache-control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
        },
    });
}
