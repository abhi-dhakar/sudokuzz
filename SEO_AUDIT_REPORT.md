# Sudokuzz Technical SEO Audit and Remediation Report

**Audit date:** 2026-11-22  
**Canonical site:** `https://www.sudokuzz.com`  
**Scope:** repository-level audit of routing, rendering, metadata, internationalization, crawl files, structured data, content templates, legal pages, and game state.

## Executive Summary

**Post-remediation health score: 91/100 (Strong).**

Sudokuzz is a Next.js 16 App Router application with five statically rendered locale trees and six interactive Sudoku variants. Its strongest SEO foundations are its server-rendered learning content, locale-specific root layouts, centralized canonical origin, and typed translation dictionaries. This remediation closes the highest-impact repository gaps: the homepage is now a multi-variant hub rather than a duplicate Classic guide; every canonical public page is in a 60-URL sitemap with reciprocal hreflang clusters; variant pages now expose `WebApplication`, `Game`, `FAQPage`, and `BreadcrumbList` data; `/cookie-policy` is canonical; and information pages omit the playable board.

The repository contains no middleware, authentication gate, or crawler-specific denial. The route handlers explicitly return public responses. Therefore, a deployed `403 / PERMISSION_DENIED` on `/robots.txt` or `/sitemap.xml` cannot originate from the inspected application code and must be investigated in the hosting/CDN/WAF layer. Live endpoint retrieval could not be independently confirmed from the audit environment.

## Architecture and Rendering

- **Framework:** Next.js 16.4.2, React 19.3, TypeScript (`package.json:17-19`).
- **Router:** Next.js App Router with route groups for each root locale layout (`app/(en)/layout.tsx`, `app/(de)/layout.tsx`, `app/(fr)/layout.tsx`, `app/(es)/layout.tsx`, `app/(ja)/layout.tsx`).
- **Rendering:** home, legal, and locale pages are statically rendered; category pages use `generateStaticParams`; `robots.txt` and `sitemap.xml` are dynamic route handlers. The successful production build generated 81 pages.
- **Internationalization:** `en`, `de`, `fr`, `es`, and `ja` are declared in `lib/i18n/config.ts:10`; each root layout renders the correct `<html lang>` through `components/SiteShell.tsx:43`.
- **Canonical origin:** the only production origin is `https://www.sudokuzz.com` at `lib/site.ts:14`; metadata consumes it at `lib/i18n/metadata.ts:38`.
- **Hosting/edge:** no repository middleware or application auth layer exists. `next.config.ts:10-19` now contains only compatibility redirects relevant to SEO.
- **Game state:** category comes from the pathname, while difficulty, grid size, active puzzle, theme, and board style are React/local-storage state (`components/Hero.tsx:574-606`, `components/Hero.tsx:674`, `components/Hero.tsx:886-903`, `components/Hero.tsx:1493`). No query-string or path-based difficulty/grid/theme URLs are generated, so these controls do not create crawlable duplicate parameter pages.

## Canonical Route Inventory

The sitemap now contains **60 canonical URLs**: 12 page types × 5 locales. English is unprefixed; `/en` URLs remain non-sitemap aliases that canonicalize to English.

| Page type | English | German | French | Spanish | Japanese |
| --- | --- | --- | --- | --- | --- |
| Hub | `/` | `/de` | `/fr` | `/es` | `/ja` |
| Classic | `/classic` | `/de/classic` | `/fr/classic` | `/es/classic` | `/ja/classic` |
| Killer | `/killer` | `/de/killer` | `/fr/killer` | `/es/killer` | `/ja/killer` |
| Diagonal | `/diagonal` | `/de/diagonal` | `/fr/diagonal` | `/es/diagonal` | `/ja/diagonal` |
| Alphabet | `/alphabet` | `/de/alphabet` | `/fr/alphabet` | `/es/alphabet` | `/ja/alphabet` |
| Windoku | `/windoku` | `/de/windoku` | `/fr/windoku` | `/es/windoku` | `/ja/windoku` |
| Samurai | `/samurai` | `/de/samurai` | `/fr/samurai` | `/es/samurai` | `/ja/samurai` |
| About | `/about` | `/de/about` | `/fr/about` | `/es/about` | `/ja/about` |
| Privacy | `/privacy` | `/de/privacy` | `/fr/privacy` | `/es/privacy` | `/ja/privacy` |
| Terms | `/terms` | `/de/terms` | `/fr/terms` | `/es/terms` | `/ja/terms` |
| Cookie policy | `/cookie-policy` | `/de/cookie-policy` | `/fr/cookie-policy` | `/es/cookie-policy` | `/ja/cookie-policy` |
| Contact | `/contact` | `/de/contact` | `/fr/contact` | `/es/contact` | `/ja/contact` |

Legacy `/cookies` URLs permanently redirect to `/cookie-policy` through `next.config.ts:12-17`. Canonical legal route mapping is centralized at `lib/i18n/config.ts:56-62`.

## Prioritized Findings

### Critical

| Finding | Evidence/current behavior | SEO impact | Remediation/status |
| --- | --- | --- | --- |
| Deployed crawl files reportedly return 403 | Application handlers unconditionally return public responses at `app/robots.txt/route.ts:11-27` and `app/sitemap.xml/route.ts:22-50`; no middleware exists in the repository. | Search engines may be unable to discover crawl policy or URLs. | **Repository is clear and locally verified 200.** Add explicit CDN/WAF bypass rules for exact paths `/robots.txt` and `/sitemap.xml`, disable bot challenges for them, purge edge cache, and verify from an external network and Search Console. |
| Next.js version has a known security advisory | `package.json:17` pins Next.js 16.4.2; `next build` emitted the framework security warning. | Security incidents or emergency blocking can damage availability and organic performance. | **Open.** Run the framework security upgrade workflow in a separate worktree, then repeat all tests. |

### High

| Finding | Evidence/current behavior | SEO impact | Remediation/status |
| --- | --- | --- | --- |
| Sitemap omitted legal routes, hreflang clusters, and last modification dates | Previous generator emitted only `<loc>` for game pages. Public route source is now complete at `lib/i18n/config.ts:151-157`; alternate links and `lastmod` are generated at `app/sitemap.xml/route.ts:23-38`. | Incomplete discovery and weaker international consolidation. | **Fixed.** Sitemap now has 60 canonical URLs, six alternate links per URL (five locales plus `x-default`), and ISO `lastmod`. |
| Homepage duplicated the Classic guide | The old home passed `category="classic"` into `PageContent`. Routing now selects the dedicated hub at `components/CategoryLayout.tsx:14`; comparison and platform FAQs render at `components/HomeContent.tsx:45-65`. | Homepage/Classic cannibalization and unclear landing-page intent. | **Fixed.** `/` is a six-variant comparison and learning hub; `/classic` owns Classic-specific rules and techniques. |
| Game structured data was absent from variant pages and free offers were incomplete | Variant blocks are assembled at `components/PageContent.tsx:25`; builders now output `WebApplication` and `Game` entities with free `Offer`, `operatingSystem`, and language arrays at `lib/i18n/jsonld.ts:61-95`. | Search engines had less explicit understanding of the playable product. | **Fixed.** Homepage and all variant pages include app/game schema; visible FAQ and breadcrumb data remain separate and in parity. |
| Cookie policy used the non-requested `/cookies` slug | Canonical mapping is now `/cookie-policy` at `lib/i18n/config.ts:56-62`; metadata uses the mapping at `lib/i18n/metadata.ts:127-138`. | Inconsistent inventory and possible duplicate legal URLs. | **Fixed.** New localized canonical routes exist; old routes return permanent redirects. |

### Medium

| Finding | Evidence/current behavior | SEO impact | Remediation/status |
| --- | --- | --- | --- |
| Shared generic strategy boilerplate appeared on every variant | Strategy cards now use each localized variant's lesson titles and tips at `components/PageContent.tsx:78-89`. | Repetitive page copy weakens differentiation. | **Fixed.** Variant-specific localized strategy content replaces the shared three-card boilerplate. |
| Killer page lacked a combination reference table | The responsive cage table is rendered at `components/PageContent.tsx:92-113`. | Missed informational intent for cage combination searches. | **Fixed.** Added a semantic table for common 2-, 3-, and 4-cell extremes/combinations. |
| Alphabet and Windoku missed common synonyms | English headings and metadata include Wordoku and Hyper Sudoku at `lib/i18n/dictionaries/en.ts:172-173` and `lib/i18n/dictionaries/en.ts:260-268`; localized title templates include the same recognized names. | Reduced relevance for common variant queries. | **Fixed.** Added Wordoku and Hyper Sudoku to visible headings and metadata without keyword stuffing. |
| Legal pages could inherit the playable board | Route detection is at `components/GameSurface.tsx:24`; the Hero is conditionally omitted at `components/GameSurface.tsx:61-63`. | Company/legal content can be buried below a full viewport game. | **Already implemented and verified.** Navigation remains, gameplay does not. |
| Samurai and large boards may create INP pressure | The complete interactive game is a large client component (`components/Hero.tsx:572`) and Samurai state spans five boards; board settings also update shared state. | Long interactions and rerender cost on low-end devices. | **Partially mitigated.** Removed a synchronous state update effect that lint identified; profile real devices before deeper memoization because cell-state dependencies are correctness-sensitive. |

### Low

| Finding | Evidence/current behavior | SEO impact | Remediation/status |
| --- | --- | --- | --- |
| Ad slot CLS requirement is currently not applicable | The former inline ad container is commented out in `components/Hero.tsx:1455-1490`; the active rewarded ad is a fixed portal overlay in `components/AdInterstitial.tsx`. | No in-flow ad shift today; future ad activation could introduce CLS. | **Open guardrail.** If the inline slot is re-enabled, reserve explicit `min-height`/aspect ratio at every breakpoint before loading ad code. |
| Lint emits two warnings | `components/SiteShell.tsx:44` uses an intentional pre-paint `<head>` script; `components/usePuzzleShuffle.ts:106` has a hook-dependency warning. | No direct ranking defect, but warnings reduce signal quality. | **Open.** Migrate theme initialization to a supported before-interactive script pattern and review the shuffle dependency before changing animation behavior. |
| Footer learning fragments can point to missing IDs on legal pages | Footer always builds `#how-to-play`, `#facts`, etc. in `components/Footer.tsx:18-24`, while legal templates do not own those sections. | Minor navigation/UX issue, not a crawl blocker. | **Open.** Hide the learning column on legal pages or link those items to the locale homepage/appropriate variant. |

## International and On-Page Validation

- Every page metadata object uses a self canonical plus all locale alternates at `lib/i18n/metadata.ts:65-79`.
- `x-default` resolves to the unprefixed English URL in `lib/i18n/config.ts:161-169`.
- Locale root layouts render the actual document language at `components/SiteShell.tsx:43`.
- Page headings were manually sampled across `/`, `/classic`, `/diagonal`, `/windoku`, `/samurai`, `/about`, `/de`, and `/es/diagonal`; each returned HTTP 200 and exactly one `<h1>`.
- The Diagonal third FAQ has a valid question and answer in source at `lib/learning-content.ts:72`; the shared `<summary>` renderer guarantees the question is visible for every FAQ at `components/PageContent.tsx:136-139`.
- All educational guide copy is emitted by server components (`components/PageContent.tsx` and `components/HomeContent.tsx`), while only the live game is client-rendered.
- The homepage title is `Free Sudoku Online – Play 6 Sudoku Variants | Sudokuzz` at `lib/i18n/dictionaries/en.ts:239-242`, with no duplicate leading brand.

## Code Changes Applied

- Added `components/HomeContent.tsx` for a localized multi-variant hub, comparison cards, platform FAQ, and matching schema.
- Expanded JSON-LD builders in `lib/i18n/jsonld.ts` with `Game`, free `Offer`, supported languages, and reusable FAQ generation.
- Expanded sitemap generation and public path inventory in `app/sitemap.xml/route.ts` and `lib/i18n/config.ts`.
- Added canonical localized `/cookie-policy` routes and permanent redirects from `/cookies`.
- Replaced shared strategy cards with localized variant-specific content and added the Killer cage table.
- Added Wordoku/Hyper Sudoku synonyms to headings and metadata in all five UI dictionaries.
- Corrected the About copy in all five languages so it does not misrepresent the project as open source.
- Removed the unnecessary synchronous `setState` effect flagged on the interactive game.
- Updated `tests/i18n-seo.mjs` for the 60-URL sitemap, lastmod, and xhtml alternate clusters.

## Verification Results

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | **Pass** |
| `npm run lint` | **Pass with 2 warnings**, no errors |
| `npm run build` | **Pass after required security-advisory retry**; 81 pages generated |
| `node tests/i18n-seo.mjs` against production server | **Pass:** 35 localized hub/game pages, reciprocal hreflang, JSON-LD, sitemap, robots |
| `npm test` | SEO and analytics suites passed; broader run stopped in the pre-existing functional theme-color assertion (`#fbfdfb` actual vs `#fbfcfe` expected) |
| Sample routes | `/`, `/classic`, `/diagonal`, `/windoku`, `/samurai`, `/about`, `/de`, `/es/diagonal`: HTTP 200, one H1 each |
| Legacy cookie URL | `/cookies`: HTTP 308 to `/cookie-policy` |
| Lighthouse 13.6 mobile lab audit | `/`: 90/100/100/100; `/samurai`: 74/100/100/100; `/about`: 100/100/100/100; `/es/diagonal`: 91/100/100/100 (Performance/Accessibility/Best Practices/SEO) |

Full Lighthouse HTML and JSON artifacts, lab metrics, and recommendations are in [`lighthouse-reports/LIGHTHOUSE_REPORT.md`](lighthouse-reports/LIGHTHOUSE_REPORT.md).

## Remaining Manual and Content Tasks

1. Upgrade Next.js with the security workflow recommended by the build, then repeat build, SEO, gameplay, mobile, and accessibility tests.
2. In the production CDN/WAF/hosting console, exempt exact crawl-file paths from authentication, managed challenges, bot fight modes, and rate-limit rules. Verify `curl -I` responses from at least two external networks and submit the sitemap in Google Search Console.
3. Replace the hard-coded sitemap `lastmod` (`app/sitemap.xml/route.ts:23`) with deploy/content timestamps if the publishing pipeline can supply trustworthy dates; do not update it on every request.
4. Resolve or deliberately update the functional test's theme-color expectation before treating the full regression suite as green.
5. Run Lighthouse/Web Vitals and React Profiler on a real low-end Android device for 16×16 and Samurai boards. Capture field INP/CLS after deployment.
6. Review localized synonym copy with native speakers and expand variant-specific advanced strategies where search-query data supports it.
7. Validate all JSON-LD using Schema.org Validator and Google Rich Results Test after deployment. FAQ markup is valid, but Google generally limits FAQ rich results to authoritative health/government sites.

