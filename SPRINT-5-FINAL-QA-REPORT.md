# Sprint 5 – Performance Optimisation and Final QA

**Audit date:** 2026-11-27  
**Project:** Next.js 16.4.6 portfolio  
**Scope:** Performance improvements and production-build QA only. No deployment, commit, or push was performed.

## 1. Executive Summary

The hero portrait was converted from a 2.53 MB PNG to a visually faithful WebP, with responsive image sizing and intrinsic dimensions corrected. The unused Space Grotesk font configuration was removed; Inter remains self-hosted through `next/font`. Existing Framer Motion animations, reduced-motion support, navigation, contact links, and project links were preserved.

All requested project checks passed, including `npm audit` with **0 vulnerabilities**. The production server loaded successfully. Native Edge QA found no horizontal overflow, broken images, invalid internal anchors, console errors, or failed requests at any requested viewport.

This is not a complete launch sign-off: the Vercel production domain is still unassigned, so domain-dependent canonical metadata and sitemap entries remain pending. Lighthouse was unavailable in the local environment, so no Lighthouse scores are claimed.

**Files changed:** `app/layout.tsx`, `app/globals.css`, and `components/sections/hero-section.tsx`; added `public/img/portfolio-hero.webp` and this report; removed `public/img/portfolio-hero.png` after confirming no application/component references. No dependency manifests or lockfiles changed. Unrelated pre-existing untracked files were left untouched.

## 2. Image Optimisation Results

| Asset | Before | After / result |
|---|---:|---:|
| Hero source | `portfolio-hero.png`, 2,526,849 bytes, 1086×1448 | `portfolio-hero.webp`, 429,490 bytes, 1086×1448 |
| Hero source reduction | — | **83.0% smaller** |
| Social-sharing image | 103,735 bytes, 1200×630 | Unchanged; reserved for social metadata once the production domain is configured; not rendered in the page |

The WebP was generated from the existing portrait at quality 95. It preserves the same dimensions, crop source, and composition; the measured source-image PSNR was **41.46 dB**. This is an objective compression comparison, not a claim that the image is pixel-identical.

The Next.js production image optimizer served WebP variants. Direct local production-server measurements:

| Requested variant | Response size |
|---|---:|
| 384w | 32,244 bytes |
| 640w | 70,816 bytes |
| 750w | 88,740 bytes |
| 1080w | 138,262 bytes |

The 384w and 750w responses were respectively 98.7% and 96.5% smaller than the original PNG file. This compares optimized delivered variants against the original source file; the old page’s actual optimized network response was not captured as a baseline.

Changes in `components/sections/hero-section.tsx`:

- Added responsive `sizes` values for the existing mobile, tablet, and desktop layout breakpoints.
- Replaced the deprecated Next.js 16 `priority` prop with `preload`, appropriate for this prominent hero image. Production HTML contains a responsive image preload.
- Updated intrinsic `width` and `height` from the inaccurate 900×1100 values to the verified 1086×1448 asset dimensions.
- Switched the image source to the converted WebP.

The original PNG was removed only after confirming it had no remaining application/component references. The only rendered raster image is the hero portrait; there are no below-the-fold raster images requiring lazy-load configuration. The social card is reserved for metadata only. Small default SVGs in `public/` remain; they are not referenced by application components and do not generate page requests.

## 3. Font and Animation Improvements

- `Inter` is the active body font and remains loaded with `next/font`; the browser loaded one local WOFF2 resource (48,432 decoded bytes) and made no external font requests.
- `Space_Grotesk` was configured but unused outside its own CSS variable. Its import, preload-producing configuration, and unused `--font-display` theme variable were removed.
- Existing Framer Motion behavior and reduced-motion support were retained. Section animations remain viewport-triggered and one-time; no animation redesign or interaction removal was made.
- A local `PerformanceObserver` run measured **CLS 0** at each tested width. This is a local single-run observation, not a field metric or Lighthouse result.

## 4. Next.js Performance Findings

- The route remains predominantly server-rendered. Client components are limited to the hero animation, the mobile menu, and the shared animated-section wrapper.
- The production browser loaded six Next.js JavaScript chunks: **638,096 decoded bytes / 195,132 gzip bytes** in the measured request set. This is a local production-server measurement; no bundle analyzer was installed, and the exact contribution of each dependency was not isolated.
- The image preload and `sizes` generated responsive `srcset` candidates; the image loaded successfully at all tested widths.
- No external resources were requested by the rendered page during the browser run.
- `next.config.ts` still permits `images.unsplash.com`, but no current page image uses it. This is harmless unused configuration, not an observed external request.
- No dependency or lockfile changes were made.

## 5. Production Build Results

Commands executed against the final source:

| Command | Result |
|---|---|
| `npm run lint` | Passed |
| `npx tsc --noEmit` | Passed |
| `npm audit` | Passed — found 0 vulnerabilities |
| `npm run build` | Passed — Next.js 16.4.6 / Turbopack; static routes generated |
| `npm run start -- --hostname 127.0.0.1` | Passed — production server started and served the site |

The build generated `/`, `/_not-found`, `/robots.txt`, and `/sitemap.xml`. The original `package.json` and lockfile were not changed.

## 6. Browser Compatibility Results

- **Microsoft Edge:** Native headless Edge **158.0.4370.33**. Production page loaded at all five requested viewport widths. No console warnings/errors, failed requests, or HTTP error responses occurred in fresh per-viewport loads.
- **VS Code integrated browser:** Chromium/Electron, reporting Chrome **150**. Production page loaded; no page errors, failed requests, or bad responses were recorded.
- **Standalone Google Chrome:** Not found on `PATH` or in the standard installation locations checked. The integrated browser is Chromium-based but is not a standalone Chrome installation.

One non-fatal responsive-image preload warning appeared in the integrated-browser session after repeatedly changing viewport width on an already-open page. It did not reproduce in fresh per-viewport Edge loads or a fresh integrated-browser load at a stable width; it is recorded as a test-session observation, not a confirmed production defect.

External destinations were not opened during this performance run. No link destinations were changed; internal anchors resolved, and the Email, LinkedIn, GitHub, and project destinations had been verified in Sprint 2. This run does not re-confirm third-party availability.

## 7. Responsive Testing Results

Checks were performed against the production server at the requested widths. At each width, `documentElement.scrollWidth` equaled `clientWidth`; every section had no horizontal overflow, headings had no horizontal text overflow, the portrait loaded, and internal anchors resolved.

| Viewport | Client width | Document scroll width | Hero request | Result |
|---:|---:|---:|---|---|
| 375px | 360px | 360px | 384w WebP | Pass |
| 430px | 415px | 415px | 384w WebP | Pass |
| 768px | 753px | 753px | 750w WebP | Pass |
| 1366px | 1351px | 1351px | 750w WebP | Pass |
| 1920px | 1905px | 1905px | 750w WebP | Pass |

The 15px difference between viewport and client widths is the browser’s vertical scrollbar; it did not create horizontal scrolling. All eight main sections (hero, About, Skills, Experience, Projects, Certifications, GitHub, and Contact) reported no section overflow. Header and footer bounds matched the document width. Automated checks found no section-order or grid-card overlap at any requested width.

## 8. Accessibility Regression Results

- At 375px, keyboard Tab reached the brand link and mobile-menu button with visible focus outlines. Enter opened the menu, updated `aria-expanded`, and exposed all five destinations. Selecting About updated the anchor and closed the menu.
- With `prefers-reduced-motion: reduce`, the browser confirmed the preference and found no hidden/transparent motion elements.
- One H1 and a consistent H1/H2/H3 hierarchy were present. The rendered image had descriptive alt text. No unnamed links or buttons were found.
- Sprint 4 contrast corrections remain unchanged: zinc-400 text measures 7.68:1 on the page background and 7.31:1 on cards; near-black CTA text measures 7.10:1 on sky-500 and 9.19:1 on sky-400 hover. These exceed the 4.5:1 normal-text AA target.
- The reduced-motion, focus, semantic, and contrast improvements were not removed or weakened.

## 9. Lighthouse Results

Lighthouse was **not run**. No Lighthouse command was available on `PATH`, `npm ls lighthouse --depth=0` found no local package, and standalone Google Chrome was not installed. No Lighthouse scores are reported:

| Category | Score |
|---|---|
| Performance | Not measured |
| Accessibility | Not measured |
| Best Practices | Not measured |
| SEO | Not measured |

Local Edge `PerformanceObserver` samples at a 900px viewport height recorded LCP values of 180ms (375px), 112ms (430px), 132ms (768px), 168ms (1366px), and 192ms (1920px); CLS was 0 at all five widths. These are single-run local measurements against `127.0.0.1`, not Lighthouse lab scores or field Core Web Vitals. INP was not measured; a single synthetic interaction would not provide a representative field INP.

**Manual Lighthouse procedure:** start the built app with `npm run start`, open `http://localhost:3000` in Google Chrome, open DevTools → Lighthouse, select Mobile or Desktop and the Performance, Accessibility, Best Practices, and SEO categories, then run the analysis. Repeat against the final production URL once the domain is assigned.

## 10. Remaining Issues

| Severity | Finding | Why it remains / recommended action |
|---|---|---|
| **Medium** | Production domain and `SITE_URL` remain unset. | Canonical and absolute social metadata are conditional on the real domain; the sitemap remains empty until configured. Supply the confirmed domain, set `SITE_URL`, rebuild, and verify metadata plus sitemap/robots output. No URL was invented. |
| **Medium** | Lighthouse scores and field INP remain unverified. | The required audit tooling/browser was unavailable. Run Lighthouse in Chrome before final launch sign-off; do not treat local LCP/CLS observations as a substitute. |
| **Low** | No standalone Chrome cross-browser run. | Edge and the VS Code Chromium browser were tested. Repeat in standalone Chrome when available. |
| **Low** | Unused Unsplash remote image pattern remains in `next.config.ts`. | No current page resource uses the pattern. It can be removed later if remote Unsplash images are not planned. |

No Critical or High performance, build, dependency, accessibility-regression, or responsive-layout issues were confirmed.

## 11. Deployment Readiness Assessment

**Overall: READY AFTER MINOR FIXES.**

The performance changes, production build, dependency audit, and local browser QA passed. Before calling the site fully production-ready, provide and configure the actual production domain in `SITE_URL`, then validate canonical/social metadata and the non-empty sitemap. Run Lighthouse in Chrome against the final production URL for formal scores. No deployment, commit, or push was performed.
