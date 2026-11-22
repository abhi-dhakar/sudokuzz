# Sudokuzz Lighthouse Report

**Test date:** 2026-11-22  
**Lighthouse:** 13.6.0  
**Target:** local Next.js production build (`next build` + `next start`)  
**Mode:** Lighthouse default simulated-mobile throttling, headless Chromium

Lighthouse scores can vary between runs and local measurements are not field Core Web Vitals. These results are a controlled comparison of representative templates.

## Scores

| Route | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| Homepage `/` | 90 | 100 | 100 | 100 |
| Samurai `/samurai` | 74 | 100 | 100 | 100 |
| About `/about` | 100 | 100 | 100 | 100 |
| Spanish Diagonal `/es/diagonal` | 91 | 100 | 100 | 100 |

## Lab Metrics

| Route | FCP | LCP | Total Blocking Time | CLS | Speed Index |
| --- | ---: | ---: | ---: | ---: | ---: |
| Homepage `/` | 0.9 s | 3.0 s | 260 ms | 0.001 | 1.7 s |
| Samurai `/samurai` | 1.1 s | 3.4 s | 650 ms | 0 | 3.4 s |
| About `/about` | 0.9 s | 0.9 s | 40 ms | 0 | 0.9 s |
| Spanish Diagonal `/es/diagonal` | 0.9 s | 3.1 s | 170 ms | 0.001 | 3.1 s |

## Findings

1. **All sampled pages pass Lighthouse's SEO, accessibility, and best-practices categories at 100.** The canonical, language, metadata, crawlability, heading, link, and structured page fundamentals tested by Lighthouse are present.
2. **Samurai is the performance priority.** Lighthouse measured 3.9 s of main-thread work: approximately 1.22 s Style & Layout, 1.03 s script evaluation, 1.13 s other work, and 293 ms rendering. Six tasks exceeded 50 ms, producing 650 ms Total Blocking Time.
3. **LCP is primarily render delay, not server response.** Samurai had approximately 35 ms TTFB but 1.64 s element render delay. Spanish Diagonal had approximately 35 ms TTFB and 1.54 s render delay. The homepage LCP was a puzzle-shuffle glyph and included about 589 ms render delay. This points to client rendering/animation work rather than origin latency.
4. **Layout stability is excellent.** CLS was 0 on About and Samurai and 0.001 on the homepage and localized variant.
5. **JavaScript trimming is a secondary opportunity.** Lighthouse estimated 26 KiB unused JavaScript on Samurai/Diagonal and 46 KiB on the homepage. It also estimated 14 KiB of legacy JavaScript on sampled pages.
6. **Legal-page decoupling materially helps.** About scored 100 performance with 0.9 s LCP and only 40 ms TBT, validating the decision not to mount the interactive board on informational pages.

## Recommended Performance Follow-up

1. Profile `components/Hero.tsx` and Samurai cell rendering with React Profiler on a low-end Android device. Prioritize reducing shared-state rerenders across the five overlapping boards.
2. Prevent shuffle glyphs from becoming LCP candidates, or shorten/defer the initial shuffle for first-load mobile sessions. Re-test visual behavior and reduced-motion handling before changing it.
3. Split or defer game-only client code that the homepage hub does not need before interaction. Validate that navigation persistence and in-progress game guards still work.
4. Record field data after deployment. Use Search Console Core Web Vitals and a real-user monitoring source for LCP, CLS, and INP; Lighthouse TBT is only a lab proxy for responsiveness.

## Full Reports

- [Homepage HTML](./home.report.html) · [JSON](./home.report.json)
- [Samurai HTML](./samurai.report.html) · [JSON](./samurai.report.json)
- [About HTML](./about.report.html) · [JSON](./about.report.json)
- [Spanish Diagonal HTML](./es-diagonal.report.html) · [JSON](./es-diagonal.report.json)

