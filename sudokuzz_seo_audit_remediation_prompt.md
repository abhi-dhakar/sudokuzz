# Role & Objective
Act as a Principal Technical SEO Engineer and Full-Stack Web Architect. Perform a comprehensive, codebase-level SEO audit and remediation plan for **Sudokuzz** (`https://www.sudokuzz.com`), a multilingual (`EN`, `DE`, `FR`, `ES`, `JA`) web application featuring 6 Sudoku variants (`Classic`, `Killer`, `Diagonal`, `Alphabet`, `Windoku`, `Samurai`).

Do NOT give generic SEO advice. Inspect the actual repository—routing, layouts, metadata generators, middleware, `robots`/`sitemap` handlers, i18n configuration, and UI components—cite exact file paths and line numbers for every finding, save the full report as a Markdown file (`SEO_AUDIT_REPORT.md`) in the repository root, and implement high-priority technical fixes where safe.

---

## Phase 1: Codebase Discovery & Architecture Mapping
1. Identify the framework, router type (e.g., Next.js App/Pages Router, Remix, Astro, Vite SPA), hosting/edge middleware, and i18n setup.
2. Map all public routes across all 5 locales (`en`, `de`, `fr`, `es`, `ja`), including:
   - Root (`/`, `/de`, `/fr`, `/es`, `/ja`)
   - Variant routes (`/classic`, `/killer`, `/diagonal`, `/alphabet`, `/windoku`, `/samurai` + localized equivalents)
   - Informational/legal routes (`/about`, `/privacy`, `/terms`, `/cookie-policy`, `/contact` + localized equivalents)
3. Check how board state (difficulty, grid size `4x4`–`16x16`, theme, board style) is managed (React state, URL query params, or path segments) and whether any crawlable URLs generate duplicate parameter variations.

---

## Phase 2: Technical SEO & Crawlability Audit
Inspect the codebase and server/middleware configuration for the following:

1. **`robots.txt` & `sitemap.xml` Accessibility (Critical)**
   - Locate `robots.ts`/`robots.txt`, `sitemap.ts`/`sitemap.xml`, and any edge middleware/WAF rules.
   - Verify why automated crawlers receive `403 / PERMISSION_DENIED` on `/robots.txt` and `/sitemap.xml`. Ensure middleware/auth/bot-protection rules explicitly allow public access (`HTTP 200`) to `robots.txt` and `sitemap.xml` for all user-agents.
   - Verify that `sitemap.xml` includes every canonical route across all 5 languages with complete `<xhtml:link rel="alternate" hreflang="..." />` clusters and accurate `<lastmod>` dates.

2. **Canonicalization & Redirects**
   - Check middleware/config for `http` -> `https`, non-`www` (`sudokuzz.com`) -> `www` (`www.sudokuzz.com`), and trailing slash consistency (single 301 hop, no redirect chains).
   - Verify every route outputs a self-referencing `<link rel="canonical" href="https://www.sudokuzz.com/..." />` using the exact canonical domain.

3. **International SEO (`hreflang` & Localization)**
   - Inspect `<head>` metadata generation across all 5 locales (`en`, `de`, `fr`, `es`, `ja`).
   - Verify reciprocal `<link rel="alternate" hreflang="..." />` tags on every page pointing to itself, all 4 other locales, and `x-default` -> English URL.
   - Confirm `<html lang="...">` dynamically matches the active locale (`en`, `de`, `fr`, `es`, `ja`).
   - Check translation files for missing keys, untranslated English fallbacks, or broken strings across `DE`, `FR`, `ES`, and `JA`.

4. **Rendering, Core Web Vitals & Ad Layout Stability**
   - Confirm all educational guides, rules, facts, and FAQs render in initial SSR/SSG HTML (not gated behind client-side hydration).
   - Inspect ad container components (e.g., the ad slot below board controls) and ensure explicit CSS `min-height` / aspect-ratio reservations exist to prevent Cumulative Layout Shift (CLS).
   - Review heavy interactive components (especially the 369-cell Samurai grid and `16x16` boards) for unnecessary re-renders that could degrade Interaction to Next Paint (INP).

---

## Phase 3: On-Page SEO, Content Structure & Bug Checks
Audit templates, metadata, and translation dictionaries for these specific issues:

1. **Homepage (`/`) vs. `/classic` Cannibalization**
   - Compare the rendered content of `/` and `/classic` (and `/[locale]` vs. `/[locale]/classic`).
   - Currently, both routes render nearly identical Classic Sudoku rules, strategies, facts, controls, and FAQs below the board.
   - Refactor the homepage layout so `/` acts as a **Multi-Variant Hub** (variant comparison matrix, learning hub overview, platform-wide FAQs) while `/classic` owns Classic-specific rules, grid-size breakdowns, and Classic solving techniques.

2. **Title Tag & Semantic HTML Audit**
   - Remove the duplicate brand name on the homepage `<title>` (`Sudokuzz: Free Sudoku Online – Play 6 Sudoku Variants | Sudokuzz` -> `Free Sudoku Online – Play 6 Sudoku Variants | Sudokuzz`).
   - Verify every route has exactly one `<h1>`, logical `<h2>`/`<h3>` hierarchy, and unique `<meta name="description">`.
   - Fix the broken 3rd FAQ item on `/diagonal` (and check all other variants/locales) where the answer *"Not necessarily. The extra constraints..."* renders without its question heading.
   - Enrich variant titles/intros/FAQs with high-volume search synonyms where missing:
     - `/windoku`: include **"Hyper Sudoku"**
     - `/alphabet`: include **"Wordoku"**
     - `/killer`: include a structured **Cage Combinations Cheat Sheet** table

3. **De-Duplicate Variant Boilerplate**
   - Identify shared components rendering identical copy across all 6 variant pages (e.g., *"Sudoku strategies that work in every variant"*). Replace generic copy with variant-specific strategy content from localized dictionaries.

4. **Clean Up Non-Game Pages (`/about`, `/privacy`, `/terms`, `/cookie-policy`, `/contact`)**
   - Verify whether the shared layout injects the interactive Classic Sudoku board and variant footer onto legal/company pages. Decouple the game board from non-game informational routes so their content is not buried below the fold.
   - Add a clean link to the public open-source repository on `/about` (and optionally the footer) if referenced in copy.

---

## Phase 4: Structured Data (JSON-LD) Implementation
Check for existing JSON-LD scripts and implement/validate clean, type-safe schema generation:
1. **`WebApplication` + `Game` schema** on `/` and variant pages (`applicationCategory: "GameApplication"`, `operatingSystem: "Any"`, free `Offer`, supported `inLanguage` array).
2. **`FAQPage` schema** dynamically generated from each page's actual localized FAQ array (ensuring 1:1 parity between visible Q&A text and JSON-LD).
3. **`BreadcrumbList` schema** matching the visual breadcrumb trail (`Home / [Variant]`).

---

## Phase 5: Deliverables & Execution Rules
1. **Write `SEO_AUDIT_REPORT.md` to Disk (Mandatory):**
   Create a detailed, well-structured Markdown file at `./SEO_AUDIT_REPORT.md` containing:
   - **Executive Summary & Health Score**
   - **Architecture & Route Inventory** (all routes across all 5 locales)
   - **Prioritized Findings Table** grouped by **Critical**, **High**, **Medium**, and **Low** severity—citing exact file paths, line numbers, current behavior, SEO impact, and concrete remediation steps
   - **Code Changes Applied** (diff summary of all files modified during this run)
   - **Remaining Manual / Content Tasks** (e.g., localized copy expansion, Search Console verification, Cloudflare/CDN WAF checks)
2. **Implement Safe Technical Fixes:**
   Directly apply safe code fixes (`robots.txt`/`sitemap.xml` access, canonicals, `hreflang`, title tag cleanup, broken `/diagonal` FAQ heading, JSON-LD schema components, and decoupling the game board from `/about` & legal pages).
3. **Verification:**
   Run the project's build/typecheck/lint commands (`npm run build`, `tsc`, etc.), verify rendered `<head>` tags and JSON-LD output across sample routes (`/`, `/classic`, `/diagonal`, `/windoku`, `/samurai`, `/about`, `/de`, `/es/diagonal`), and log the verification results in `SEO_AUDIT_REPORT.md`.