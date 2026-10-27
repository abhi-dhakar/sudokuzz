# Sudokuzz — Next.js Sudoku Website

A Next.js App Router + TypeScript conversion of the supplied HTML, CSS, and JavaScript. Uses the original gameplay CSS plus locally compiled Tailwind CSS v4 for the SEO guides, React state, inline SVG controls, and system fonts; no external images, fonts, or CDN assets are required.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

Production:

```bash
npm run build
npm start
```

## Pages

English (default, unprefixed URLs):

- `/` — Classic selected by default, with home content
- `/classic`
- `/killer`
- `/diagonal`
- `/alphabet`
- `/windoku`
- `/samurai`

Localized (same seven pages in each language):

- `/de`, `/de/classic`, `/de/killer`, … (German)
- `/fr`, `/fr/classic`, … (French)
- `/es`, `/es/classic`, … (Spanish)
- `/ja`, `/ja/classic`, … (Japanese)

`/en` and `/en/<variant>` also answer, but they canonicalise to the unprefixed English URLs so exactly one English URL stays indexable. Invalid category paths return Next.js's 404 page. Every page is statically generated with its own metadata.

See [Internationalization and SEO](#internationalization-and-seo) for the URL policy, hreflang rules and production setup.

## Structure

- `app/(en)/layout.tsx`, `app/(de)/layout.tsx`, … — one root layout per locale (App Router route groups); each renders the shared shell with the correct `<html lang>`
- `app/(en)/page.tsx`, `app/(en)/[category]/page.tsx` — English home and category routes
- `app/(de)/de/…`, `app/(fr)/fr/…`, `app/(es)/es/…`, `app/(ja)/ja/…` — localized home and category routes
- `app/(en)/en/…` — `/en` aliases that canonicalise to the unprefixed English URLs
- `app/sitemap.xml/route.ts`, `app/robots.txt/route.ts` — sitemap with hreflang alternates and robots file
- `components/SiteShell.tsx` — shared `<html>`/`<body>` shell, providers and the persistent game surface
- `components/I18nProvider.tsx` — locale + typed dictionary context for client components
- `components/LocaleSwitcher.tsx` — accessible language menu in the navbar (real links, works without JS)
- `lib/site.ts` — the only place the website origin is declared (`SITE_URL`, from `NEXT_PUBLIC_SITE_URL`)
- `lib/i18n/config.ts` — locales, categories, URL helpers, hreflang and site-origin resolution (derived from `SITE_URL`)
- `lib/i18n/dictionaries/*.ts` — typed UI dictionary per language (English is the source of truth)
- `lib/i18n/content/*.ts` — translated ruler/lesson/fact/FAQ copy per variant
- `lib/i18n/metadata.ts`, `lib/i18n/jsonld.ts` — metadata, canonical/hreflang and JSON-LD builders
- `lib/gameSnapshot.ts` — hands an untouched puzzle over when the language changes
- `app/globals.css` — Tailwind v4 imports, a minimal base reset, design-token variables for the three themes, game-shell/fullscreen scope rules, and keyframes
- `postcss.config.mjs` — Tailwind v4 PostCSS compilation
- `components/CategoryLayout.tsx` — server-rendered page composition (learning content + footer; the game lives in the root layout)
- `components/GameSurface.tsx` — themed client-side navbar and gameplay surface; reads the category from the pathname, so switching categories only regenerates the board in the already-mounted hero
- `components/Navbar.tsx` — localized category links, language menu, fullscreen, settings, theme
- `components/Hero.tsx` — shared dynamic Sudoku gameplay and puzzle engine
- `components/Cell.tsx` — reusable cell
- `components/boardStyles.ts` — Tailwind class builders for board styles and every cell state/variant
- `components/uiClasses.ts` — shared Tailwind utility strings (focus ring, gradients)
- `components/SettingsModal.tsx` — theme and board-style settings
- `components/PageContent.tsx` — server-rendered localized guides, strategies, facts, FAQs and structured data
- `components/TeachingBoard.tsx` — static, accessible rule illustrations with highlighted cells and regions
- `lib/learning-content.ts` — original English instructional copy (imported by `lib/i18n/content/en.ts`)
- `components/Footer.tsx` — shared footer
- `lib/variant-solutions.json` — validated diagonal and Windoku solution seeds

## Themes and layout

Dark is the initial default; Light is the other available theme (the similar Mono theme has been removed; older Forest/Sunset themes were already gone). Dark mode is strictly black & white — every token, including accents, errors, selection ring and killer-cage sums, is a shade of black/white/gray with no blue or other hues; Light keeps the blue accent. The chosen theme and board style are saved in localStorage when browser storage is available; a previously saved removed theme ('mono'/'midnight') safely falls back to Dark. A pre-paint script in the root layout applies the saved/default theme to `<html data-theme>` so nothing flashes in the wrong palette.

Theme variables are defined on `:root` per `<html data-theme>`: **all three themes apply to the full website** — navbar, gameplay hero, learning content, teaching boards and footer. (`.game-shell.theme-*` is retained as a styling/test hook.) The game shell always fills at least the first viewport (`min-height: 100dvh`) and the puzzle-loading placeholder keeps the full game-screen height, so content below never flashes into the game screen while switching categories.

The gameplay area fills the first viewport. The board is sized using both viewport width and height. On mobile, the sidebars reorganize into a compact toolbar and controls below the board; all categories remain accessible in the navbar. Scroll to reach page content and footer, not to reveal the board.

Fullscreen targets the whole navbar + gameplay shell, not just the navbar. An expanded in-page fallback is used if browser fullscreen is unavailable or denied by an embedding environment.

## Styling pipeline

All component styling uses **Tailwind CSS v4**, compiled through `@tailwindcss/postcss`. Every utility class carries the `tw:` prefix (for example `tw:flex`, `tw:max-[720px]:hidden`), including variants, arbitrary values, and CSS-variable utilities such as `tw:bg-(--cell-bg)`. There are no hand-rolled component styles: navbar, game board, sidebars, keypad, modals, ads, footer, and the learning guides are all styled with Tailwind utilities. Component source directories are explicitly included in Tailwind's scan. No Tailwind CDN is used.

`app/globals.css` is limited to Tailwind imports, a small `@layer base` reset (Tailwind's full Preflight is deliberately omitted), the design-token variables that define the Dark and Light themes on `:root[data-theme]`, fullscreen/expanded shell rules, mobile layout-variable overrides, and the `@keyframes` used by `tw:animate-[...]` utilities. Semantic marker classes (for example `cell`, `nav-cat`, `rbar`) remain purely as test and JavaScript hooks and carry no styling themselves.

Development and production output are isolated at `.next/development` and `.next/production` to avoid a production verification build overwriting a running preview's asset files. Both directories are generated, excluded from the source ZIP, and rebuilt by the normal scripts.

## Illustrated guides and SEO content

The homepage and all six category pages include three distinct illustrated lessons. Desktop layouts alternate text-left/board-right, then board-left/text-right. Mobile layouts stack the explanation above its diagram. Instructional boards are separate from the live puzzle and never alter player progress.

- Classic: highlighted row, column, and 3×3 box
- Killer: cage totals, combinations, and crossing Sudoku constraints
- Diagonal: each arm of the X and their shared center
- Alphabet: letter rows, columns, boxes, and size-dependent symbol sets
- Windoku: all windows, a single window, and intersecting groups
- Samurai: five-grid layout, shared boxes, and local solving

Each page also includes three mathematical/structural facts, keyboard guidance, three variant-specific FAQs, and internal links to every variant. Each has a single H1, semantic sections, unique title/description and Open Graph metadata, and FAQPage JSON-LD reflecting its visible questions and answers. Text and diagrams are rendered on the server and remain readable with JavaScript disabled.

No production domain is assumed. Configure the real site URL for canonical URLs and a sitemap before a public launch. Structured data does not guarantee search result enhancements or rankings.

## Protecting games in progress

After a player enters a number/letter, makes a note, or uses a hint, changing category, grid size, difficulty, or starting a new puzzle asks for confirmation:

> **Leave your current game?**
> You’ve already started this puzzle. If you leave now, your progress will be lost.

**Keep playing** (the default focused action) cancels without changing the puzzle. **Leave game** discards progress and performs the requested action. Escape and clicking the backdrop also cancel. The timer pauses while the popup is open and board keyboard input is blocked. Safe changes such as theme and board style do not prompt, and clicking the already-selected category/size/difficulty does not restart the puzzle.

In-app Back/Forward history is restored before displaying the same custom confirmation. The modal also works in fullscreen and traps keyboard focus. Untouched and solved games can be left without a warning. Erasing or undoing an entry does not remove protection from a game that has already been started.

Refreshing, closing the tab, changing the address, or leaving to a different document uses the browser’s native `beforeunload` warning. Browsers control its wording and may suppress it when there has been no user interaction or in restricted embedding/mobile environments; custom popup text cannot be forced for those cases. Internal confirmations never claim that progress was saved.

## Puzzle shuffle animation

Every initial puzzle load, New Game, category change, grid-size change, and difficulty change triggers a 900 ms visual symbol scramble with a staggered reveal. Numeric puzzles shuffle their numbers; Alphabet puzzles shuffle their letters. All five Samurai grids animate. Puzzle values, clues, notes, and undo history are never altered by the animation. The timer starts after the reveal. Board or keyboard interaction skips the effect immediately, and reduced-motion preferences disable it.

## Gameplay

- Grid sizes from 4×4 through 16×16 where supported by the category
- Easy, Medium, Hard, and Expert clue-density presets
- Timer, empty-cell count, mistake counter, three hints
- Keyboard navigation, notes, erase, undo, redo
- Board styles: Classic, Rounded, Minimal, Bold, Paper
- Classic, Killer cages, diagonal constraints, alphabet symbols, Windoku windows, and five overlapping Samurai grids
- Diagonal/Windoku solutions satisfy the extra groups; Samurai shared cells synchronize
- Clue removal checks uniqueness using a bounded search. The generator may keep additional clues to preserve a unique puzzle and remain responsive, so difficulty labels are presets rather than human-technique ratings.

Keyboard: arrows move; symbols fill; Delete/Backspace erase; N toggles notes; H gives a hint; Ctrl/Cmd+Z undoes; Ctrl/Cmd+Y or Shift+Ctrl/Cmd+Z redoes. For Alphabet grids where H/N are valid letters, use the toolbar buttons for hints/notes. Tab cycles Samurai grids.

The original `/5` mistake display is retained as a counter, not an automatic game-over limit.

The original premium promotion is a **visual placeholder only**. No subscriptions, billing, ads integration, accounts, or paid features are implemented.

## Verification

```bash
npm run lint
npm run build
```

Browser integration tests (start the dev server on port 3000 first):

```bash
npx playwright install --with-deps chromium
npm test
```

Tests cover theme scope/persistence, keyboard/notes, history, grid sizes, retaining settings on New Game, puzzle completion, Samurai overlap consistency, fullscreen, responsive board fit, and variant solution constraints.

## Mobile / production verification

The UI uses a bundled, variable Inter Latin font (`app/fonts`, SIL Open Font
License included). `next/font/local` preloads and self-hosts it: production builds
and visitors do not need Google Fonts or another font CDN. Non-Latin characters
and emoji use the device's fallback fonts.

Mobile and desktop both start with each variant's default grid (usually 9×9).
Larger grids remain available in the grid selector. The default theme remains
Dark; choose Light in Settings on mobile. The game and native-control color scheme follow the selected theme. Browser
chrome and the canvas behind notch/safe-area padding stay light in both themes
so dark battery and notification icons remain readable. iOS installed apps use
the default status-bar style rather than a black/translucent overlay. Browser/OS
support determines whether theme-color is honored; icon colors cannot be forced
by a website. Installed-app splash backgrounds retain the Dark default.

Before deployment:

```sh
npm ci
npm run lint
npx tsc --noEmit
npm run build
npm run start -- --hostname 0.0.0.0
# In another terminal (first install browsers on your workstation/CI):
npx playwright install --with-deps chromium webkit
npm test
npm run test:mobile
```

`test:mobile` covers Android Chromium and iPhone WebKit emulation: all variants,
local-font loading, readable digit sizing, horizontal overflow, saved light theme,
browser chrome metadata, and rotation. Set `BASE_URL` to test a deployed preview.
Also check real iOS Safari / Android Chrome, including landscape, opening game
selectors, scrolling with the address bar collapsed, and relaunching an installed
app. Browser emulation cannot fully verify device browser chrome or safe areas.

## Internationalization and SEO

### Languages and URL policy

| Language | URL prefix | Canonical example |
| --- | --- | --- |
| English (default) | none | `/classic` |
| German | `/de` | `/de/classic` |
| French | `/fr` | `/fr/classic` |
| Spanish | `/es` | `/es/classic` |
| Japanese | `/ja` | `/ja/classic` |

- English keeps the unprefixed URLs that already existed, so indexed URLs and inbound links do not change.
- `/en` and `/en/<variant>` are aliases: they render in English and point their canonical tag at the unprefixed URL. They are excluded from the sitemap and from hreflang so there is one English URL per page.
- Every localized page declares a self-referencing canonical, and every equivalent page links to the other four languages plus `x-default` (the English page).
- Each locale lives in its own App Router route group, which is what makes the server-rendered `<html lang>` correct for crawlers and screen readers.
- URL translation is intentionally not localised (no `/de/killer-sudoku`): one stable, language-independent path per puzzle keeps redirects and canonical handling simple.

### Translations

- UI strings live in `lib/i18n/dictionaries/{en,de,fr,es,ja}.ts` and are typed by `lib/i18n/types.ts`; a missing key is a TypeScript error.
- Guide copy (intro, rule, three illustrated lessons, three facts, three FAQs per variant) lives in `lib/i18n/content/*.ts`.
- Components never hard-code user-facing text. Client components read the dictionary through `useI18n()`; server components call `getDictionary(locale)`.
- Brand names (`Sudokuzz`, `SwipePost`), puzzle symbols/digits, grid values and internal identifiers are not translated.
- English remains the fallback if a locale is ever missing from the registry, and `format()` leaves unknown `{tokens}` untouched.

### Metadata, structured data and crawl files

- Unique title, meta description, canonical, Open Graph (`og:locale`, `og:url`, alternates) and Twitter `summary` card per page and language.
- `WebSite` + `WebApplication` JSON-LD on the homepages; `FAQPage` on every guide (mirrors the visible FAQ); `BreadcrumbList` on variant pages (mirrors the visible breadcrumb).
- `/sitemap.xml` lists the 35 canonical URLs (7 pages × 5 languages) with `xhtml:link` alternates and `x-default`, and matches the `<head>` annotations exactly.
- `/robots.txt` allows crawling of every public path (including the JS/CSS needed to render the game) and advertises the sitemap.
- Pages are server-rendered, so headings, lessons, facts and FAQs are crawlable without JavaScript.

### Production setup (required)

1. Set `NEXT_PUBLIC_SITE_URL` to the production origin, e.g. `NEXT_PUBLIC_SITE_URL=https://www.example.com` (see `.env.example`). It is read once in `lib/site.ts` and exported as `SITE_URL`; nothing else hard-codes a domain.
   - Canonical and hreflang URLs become fully qualified.
   - Open Graph/Twitter image URLs (and `metadataBase`) are emitted.
   - `/sitemap.xml` and `/robots.txt` use this origin instead of the request host.
2. `npm run build && npm start`, then confirm `/robots.txt`, `/sitemap.xml`, `/`, `/de`, `/fr`, `/es`, `/ja` and `/en` all return 200.
3. In Google Search Console, add the domain property (or the URL-prefix property for the exact origin), verify it with the provider's own verification method, then submit `https://<origin>/sitemap.xml`.
4. Use the "International targeting" / hreflang report after Google has crawled the pages to confirm the reciprocal annotations. Search Console needs a few days of data before country/language impressions appear.
5. No verification token, analytics ID or property is invented in this repository: verification and any analytics property must be created by the site owner. When analytics is added, keep the existing event names (`sudokuzz:*` custom events, `sudokuzz:theme-change`) and add locale/landing-page parameters so impressions, clicks, queries, country, landing page, language, puzzle starts and puzzle completions can be compared per market.

### Verification

```bash
npm run build && npm start     # production build + server
node tests/i18n-seo.mjs        # 35 localized pages: lang, title/description, canonical,
                               # hreflang reciprocity, JSON-LD, sitemap, robots, 404s
npx tsc --noEmit               # type check
npx eslint .                   # lint
npm test                       # SEO checks + the Playwright gameplay suites
```

`npm test` (and `npm run test:mobile`) need the Playwright browser binaries (`npx playwright install`). The SEO/i18n suite uses plain `fetch` and needs only the running server.

### Known limitations

- No production domain exists in the repository, so absolute URLs require `NEXT_PUBLIC_SITE_URL` (read as `SITE_URL` in `lib/site.ts`) as described above.
- A language switch between locales is a document navigation (each locale has its own root layout). An untouched puzzle is handed over through `sessionStorage`; a puzzle that already has entries triggers the existing "Leave your current game?" guard first.
- Google's FAQ rich results are limited to authoritative government/health sites; the FAQPage markup is still valid and useful for understanding the page, but no rich result is promised.
