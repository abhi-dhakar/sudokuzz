# Internationalization & SEO implementation report

Branch: `arena/d0d8d5b8-sudokuzz` · Stack unchanged: Next.js 16.4.2 (App Router), React 19.3.0, TypeScript strict, Tailwind v4 (`tw:` prefix), no new runtime dependencies.

This report describes what was implemented, what was actually executed, and what remains manual. Nothing about rankings, indexation or search volume is claimed — no data for those claims exists.

---

## 1. Audit findings that drove the design

- The site was English-only and single-locale: one route group (`app/layout.tsx`, `app/page.tsx`, `app/[category]/page.tsx`), all copy inlined in `components/*` and `lib/learning-content.ts`, one static `metadata` export, no sitemap, no robots.txt, no hreflang.
- Gameplay lives in `components/Hero.tsx` (engine + UI), `GameSurface.tsx` (routing/state shell), `Cell.tsx`, `SettingsModal.tsx`, `GameGuard.tsx`, `AdInterstitial.tsx`, `LoadingBoard.tsx`. Puzzle generation, validation, scoring, timer and localStorage persistence are untouched — only presentation strings and the routing glue changed.
- Existing routes were `/`, `/classic`, `/killer`, `/diagonal`, `/alphabet`, `/windoku`, `/samurai`. These remain the English canonical URLs, so no indexed URL changed.

## 2. URL architecture

| Locale | Home | Variant page (example) | `<html lang>` |
| --- | --- | --- | --- |
| English (`x-default`) | `/` | `/killer` | `en` |
| German | `/de` | `/de/killer` | `de` |
| French | `/fr` | `/fr/killer` | `fr` |
| Spanish | `/es` | `/es/killer` | `es` |
| Japanese | `/ja` | `/ja/killer` | `ja` |

- 7 canonical paths (home + 6 variants) × 5 locales = **35 indexable URLs**, exactly matching the routes that render real content.
- `/en` and `/en/<category>` exist as **aliases only**: they render the English page and self-canonicalise to the unprefixed URL, and are excluded from the sitemap. The English site therefore keeps its original root entry point while `/en` still works for users who guess it.
- No redirect is performed from `/` to `/en`, and no language-based redirect or IP sniffing exists. Category slugs stay untranslated identifiers (`/de/killer`, not `/de/killer-sudoku`), which avoids inventing keyword-targeted slugs and keeps the routes 1:1 with the game code.
- 404s are real 404s (`/nope`, `/de/not-a-variant`, `/en/nope` all return 404).

Implementation: five route groups (`app/(en)`, `app/(de)`, `app/(fr)`, `app/(es)`, `app/(ja)`), each with `layout.tsx` (metadata + `<html lang>`) and the `page.tsx` / `[category]/page.tsx` pair. Route helpers live in `lib/i18n/config.ts` (`LOCALES`, `localePath`, `parsePath`, `categoryFromPath`, `requestOrigin`, `PUBLIC_PATHS`).

## 3. Translation coverage

All user-facing copy is centralized and typed; no translated string is hardcoded in a component.

| Layer | File(s) | Coverage |
| --- | --- | --- |
| UI/chrome dictionary | `lib/i18n/dictionaries/{en,de,fr,es,ja}.ts` (typed by `lib/i18n/types.ts` as `Dictionary`) | 195 strings per locale, identical key sets (structural parity enforced by TypeScript, since every locale must satisfy the same `Dictionary` type) |
| Learning/SEO content | `lib/i18n/content/{de,fr,es,ja}.ts` + English source `lib/learning-content.ts` | 6 categories per locale; each includes name, H1, intro, meta title/description, rules, step-by-step lessons, strategy, facts, FAQ (3 Q&A), internal links |

Covered surfaces: page titles/descriptions, nav, footer, hero, timer/mistake/undo/notes controls, new-game/grid-size/difficulty labels, settings modal, game-guard dialog, ad interstitial, loading board, cell `aria-label`s (row/column/value), breadcrumb label, language switcher, 404 copy, and every long-form guide block. Sudoku cell values, category slugs, difficulty/grid-size keys, puzzle data and solutions are deliberately not translated.

Rules honoured: brand name "Sudokuzz" untouched; Japanese/German/French/Spanish wording written natively per locale (not machine-transliterated English); English is the fallback for any missing key because the dictionary is a single typed object per locale.

## 4. Technical SEO

- **Titles & descriptions**: unique per page *and* per locale (asserted programmatically, see §8); every description ≥ 70 characters; built by `lib/i18n/metadata.ts`.
- **Canonicals**: every page emits a self-referencing `<link rel="canonical">`. With `NEXT_PUBLIC_SITE_URL` set they are absolute; without it they stay root-relative rather than pointing at a fake domain. The origin is declared once as `SITE_URL` in `lib/site.ts` and every canonical/OG/hreflang/JSON-LD/sitemap/robots URL is derived from it.
- **hreflang**: each page lists all five locales plus `x-default` (→ English), fully reciprocal. `/en/*` aliases canonicalise to the unprefixed URL instead of adding a sixth variant.
- **Sitemap** `app/sitemap.xml/route.ts`: 35 `<loc>` entries, each with 5 `xhtml:link` alternates + `x-default`, no aliases, no `noindex` pages. Origin from `SITE_URL` (`lib/site.ts`) with request-host fallback.
- **robots.txt** `app/robots.txt/route.ts`: `User-Agent: *`, `Allow: /` and an absolute `Sitemap:` line. Nothing is disallowed — CSS, JS and game routes stay crawlable. robots.txt is not used as a duplicate-content control; canonicals do that job.
- **JSON-LD** (`lib/i18n/jsonld.ts`), only facts true of this site:
  - Home per locale: `WebSite` (name, url, `inLanguage`, `publisher` → `Organization` "Sudokuzz") + `WebApplication` (`GameApplication`, `isAccessibleForFree: true`, `Requires JavaScript`).
  - Every page: `FAQPage` mirroring the visible FAQ.
  - Variant pages: `BreadcrumbList` matching the visible breadcrumb (2 items).
  - No `aggregateRating`, reviews, awards, prices, addresses or other invented data.
- **Open Graph / Twitter**: `og:locale`, `og:url`, `og:title`, `og:description`, `twitter:card`. Social images are emitted only when a real site URL is configured, which also removed the earlier `metadataBase`/localhost warning.
- **Indexability**: nothing is `noindex`; `/en` aliases are reachable but canonicalised away.

## 5. Localized content

Each locale has a real guide per variant: H1, intro, rules, three-step lessons with diagrams, strategy section, facts and a 3-question FAQ, plus internal links between variants and back to the game. This targets genuine Sudoku intent (rules, how to solve, variant differences) instead of thin or duplicated pages; there are no location pages and no doorway pages.

## 6. Performance, mobile and accessibility

- Fonts: the base stack stays Latin-only; `html[lang="ja"] body` adds an OS Japanese fallback chain so `ja` pages do not fall back to tofu or download a heavy CJK webfont. No new font payload was added for any locale.
- Layout: nav labels tighten in the 721–1180 px band for non-English locales; the language switcher hides its short code below 360 px and the logo truncates instead of wrapping, so long German/Japanese labels do not overflow.
- Language switcher: native `<details>/<summary>` (keyboard- and screen-reader-operable), labelled in the current language, options carry `hreflang`/`lang`, active locale marked with `aria-current`, menu closes on selection, `focus-visible` outlines.
- `<html lang>` is correct on every route (verified for `en`, `de`, `fr`, `es`, `ja`).
- Language switching preserves the active puzzle: the switcher requests a snapshot only when the target locale actually differs; `Hero` writes the full game state (grid, givens, notes, timer, mistakes, difficulty, size, category) to `sessionStorage`/storage, and the next document restores it only if `isRestorable()` validates the payload — otherwise a fresh puzzle is generated. `GameGuard` still intercepts navigation when the player has unsaved entries.
- Cell `aria-label`s are localized (row/column/value), so the grid is described in the page language.

## 7. Search Console / analytics readiness

No token, property or measurement ID was invented. The site is ready to be verified: every URL is canonicalised, hreflang is reciprocal, `/sitemap.xml` and `/robots.txt` are served, and `NEXT_PUBLIC_SITE_URL`, read as `SITE_URL` in `lib/site.ts`, is the single place to declare the production origin (documented in `.env.example`). Existing ad/monetization and any analytics hooks were left in place.

## 8. What was actually executed

All commands run from the repository root in this workspace.

| Command | Result |
| --- | --- |
| `npm run build` | **exit 0** — compiled in 247 ms, TypeScript check 1.6 s, 45/45 static pages generated |
| `npx tsc --noEmit` | **exit 0** |
| `npx eslint .` | **exit 0**, 0 errors, 3 pre-existing warnings (`<img>` in `Footer.tsx`/`Navbar.tsx`, `<head>` in `SiteShell.tsx`) |
| `node tests/i18n-seo.mjs` (`npm run test:i18n`) | **PASS** — 35 localized pages, hreflang reciprocity, structured data, sitemap and robots |
| HTTP spot checks (`curl`) | `/`, 6 variants, `/de`, `/de/samurai`, `/fr/killer`, `/es/windoku`, `/ja/diagonal`, `/en`, `/en/classic`, `/sitemap.xml`, `/robots.txt` → 200; `/nope` → 404 |
| Production-origin build (`NEXT_PUBLIC_SITE_URL=https://www.example.com`) | absolute canonicals, `og:url`, `og:image`, sitemap `<loc>`s and robots `Sitemap:` all resolved to the configured origin |

`tests/i18n-seo.mjs` (new, dependency-free, uses `fetch`) asserts, for each of 35 pages: HTTP 200, correct `<html lang>`, non-empty title, description ≥ 70 chars, exactly one `<h1>`, self-referencing canonical, `og:locale`/`og:url`, `twitter:card`, the exact hreflang set `{en,de,fr,es,ja,x-default}`, expected JSON-LD types, absence of `noindex`, unique titles/descriptions per locale, and no English leakage markers on translated pages. It also checks hreflang reciprocity, `/en` alias canonicalisation, sitemap counts/alternates/canonical agreement, robots.txt, and 404s.

### Not run

- `tests/functional.mjs`, `tests/game-guard.mjs`, `tests/learning-content.mjs`, `tests/mobile.mjs`, `tests/smoke.mjs` require a Playwright browser. No Chromium is available in this sandbox and `npx playwright install chromium` fails (`Download failure, code=1`). **These Playwright suites were not executed and are not claimed as passing.** `npm test` will fail at `tests/functional.mjs` for that reason; `npm run test:i18n` does pass.
- No real browser was available, so computed-style/visual checks (e.g. the exact rendered padding and font metrics) and the actual language-switch interaction were reviewed in code and in server-rendered HTML, not exercised interactively.

## 9. Manual steps before/after deploying

1. Set the production origin: `NEXT_PUBLIC_SITE_URL=https://<your-domain>` in the deployment environment (see `.env.example`). Without it the build still works, but canonicals/hreflang/sitemap stay host-relative and social images are omitted.
2. Redeploy, then confirm `<link rel="canonical">`, `hreflang` and `/sitemap.xml` show the production domain.
3. In Google Search Console, add/verify the property and submit `https://<your-domain>/sitemap.xml`; use the "International targeting"/hreflang report to confirm all five locales are read reciprocally. Same for Bing Webmaster Tools if desired.
4. Keep `/`, `/classic`, … as the English canonical URLs; if redirects are ever added for `/en/*`, use 301 to the unprefixed URLs.
5. If an analytics or verification token is later required, add it as an env var and read it in `lib/i18n/metadata.ts` — no placeholder was committed.

## 10. Files changed

**New**
- `lib/i18n/{config,types,index,format,metadata,jsonld}.ts`, `lib/i18n/dictionaries/{en,de,fr,es,ja}.ts`, `lib/i18n/content/{en,de,fr,es,ja}.ts`
- `app/(en)/{layout.tsx,page.tsx,[category]/page.tsx,en/page.tsx,en/[category]/page.tsx}`
- `app/(de|fr|es|ja)/{layout.tsx,page.tsx,[category]/page.tsx}` (12 route files)
- `app/sitemap.xml/route.ts`, `app/robots.txt/route.ts`
- `components/{I18nProvider,SiteShell,LocaleSwitcher}.tsx`, `lib/gameSnapshot.ts`, `tests/i18n-seo.mjs`, `.env.example`, this report

**Modified**
- `components/{Hero,GameSurface,PageContent,CategoryLayout,Navbar,Footer,Cell,SettingsModal,GameGuard,AdInterstitial,LoadingBoard,ThemeToggle}.tsx` — dictionary-driven, locale-aware routing, no game-logic changes
- `app/globals.css` — Japanese font fallback, non-English nav tightening, switcher/label overflow rules
- `package.json` — `test` starts with `tests/i18n-seo.mjs`; new `test:i18n`
- `tests/learning-content.mjs` — JSON-LD assertion now selects the `FAQPage` block among several
- `README.md` — new "Internationalization and SEO" section (URL policy, translation layout, crawl files, production/GSC steps, verification commands, limitations), updated route list
- `.gitignore` — keeps `!.env.example`

**Removed**
- `app/layout.tsx`, `app/page.tsx`, `app/[category]/page.tsx` — replaced by the five locale route groups (URLs preserved)

## 11. Known limitations

- Playwright suites unverified here (see §8).
- Translations are professionally written but not reviewed by native speakers; a human proofread of German/French/Spanish/Japanese before launch is recommended.
- hreflang `x-default` points at the English site; if a locale-picker page is ever added, it should be revisited.
- Sitemap and robots are `force-dynamic` so they follow the request host when no production URL is configured; once `NEXT_PUBLIC_SITE_URL` is set they could be cached statically as an optional optimisation.
- No claims are made about ranking, indexation or traffic impact — none of that can be measured from this sandbox.
