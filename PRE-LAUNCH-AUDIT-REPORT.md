# Pre-Launch Audit Report

**Audit date:** 2026-11-17  
**Project:** `personalportfolio`  
**Assessment:** **NOT READY FOR PRODUCTION**

## 1. Executive Summary

The project is a compact Next.js App Router portfolio with a single static home
route, modular section components, typed portfolio data, and a successful
production build. The TypeScript check passes, internal anchor targets resolve,
and the primary hero image loads in the browser.

Do not launch yet. `npm audit` reports **1 critical, 7 high, and 7 moderate
vulnerabilities**, including a critical advisory against the direct Next.js
dependency. `npm run lint` exits unsuccessfully with five errors and one warning.
The contact section contains placeholder destinations, the mobile navigation is
hidden with no replacement menu, and a horizontal overflow was measured at
375px. Small muted text also falls below the WCAG 2.2 AA contrast threshold.

| Area | Result |
|---|---|
| Project/build | Production build passes in an isolated copy; route `/` is statically prerendered. |
| TypeScript | `npx tsc --noEmit` passes. |
| Lint | Fails: five `react/no-unescaped-entities` errors and one unused-import warning. |
| Dependency audit | Fails: 15 advisories (1 critical, 7 high, 7 moderate). |
| Browser viewports | Checked at 375, 430, 768, 1366, and 1920 CSS px; overflow found at 375px. |
| Manual testing still needed | Production-server startup, browser/device cross-checks, assistive-technology review, and verification of contact/profile destinations. |

This audit did not modify existing project files or install dependencies in the
project directory. Checks and the production build were run in temporary copies;
only this report is added to the project.

## 2. Project Structure Findings

The authored project contains `app/`, `components/sections/`,
`components/ui/`, `data/`, `lib/`, `types/`, and `public/`. `app/page.tsx`
composes the section components into one page; content is separated into
`data/portfolio.ts` and typed in `types/portfolio.ts`. The `@/*` alias is
configured in `tsconfig.json`. No duplicate section implementations or
unreferenced application components were identified.

### LOW — Unreferenced starter assets and an unrelated text artifact

- **Classification:** Optional improvement; confirmed by source-reference scan.
- **Affected:** `public/file.svg`, `public/globe.svg`, `public/next.svg`,
  `public/vercel.svg`, `public/window.svg`, and
  `components/sections/Attached Element Context from Integrated.txt`.
- **Why it matters:** The SVGs appear to be unused starter assets; the text file
  contains captured browser element context rather than application code. They
  add clutter but do not affect runtime behavior.
- **Recommended solution:** Confirm they are not intentionally retained, then
  remove them in a separate cleanup. No files were removed during this audit.
- **Verified:** Yes; these assets are present in the inventory and were not
  referenced by application source.

Dependency review found that the direct UI and utility dependencies are used.
Firebase is not installed or integrated; it appears only in portfolio copy.
There is a lockfile (`package-lock.json`), but no test script or test directory
was found.

## 3. Next.js and TypeScript Findings

The project uses Next.js 16.2.12, React 19.2.4, Tailwind CSS 4.3.3, and
TypeScript 5.9.3. The App Router has a root layout and one page. The home route
is statically prerendered. Layout/page components are server components by
default; the hero and shared animated wrapper form the observed client
boundaries. No browser-only render data or hydration mismatch was identified in
the inspected code or browser output. TypeScript has `strict: true`, and the
type check passed.

### LOW — Development origin is tied to one private address

- **Classification:** Potential maintenance risk.
- **Affected:** [`next.config.ts`](./next.config.ts), `allowedDevOrigins`.
- **Why it matters:** The configured origin `172.20.10.13` may become stale
  when the development network changes. The installed Next.js documentation
  describes `allowedDevOrigins` as an additional-origin setting for development
  requests; it is not a production-origin allowlist.
- **Recommended solution:** Keep it only if that specific development origin
  is still needed; otherwise remove it or document the intended development
  environment. Do not treat it as production host configuration.
- **Verified:** Yes; checked against the installed Next.js 16 documentation and
  the config file.

The image remote pattern permits `images.unsplash.com`, but the inspected
application currently uses a local hero image, not a remote image. No image
configuration error was observed. The only rendered route and the image path
were confirmed by the successful build and browser check.

## 4. Functionality and Navigation Findings

All rendered in-page links inspected had `href` attributes, and all hash links
resolved to an element on the page. The hero project CTA, CV-request `mailto:`,
hero social links, and primary contact email link are structurally valid. The
user has separately confirmed `mailto:` behavior in Microsoft Edge; this audit
does not treat an integrated-browser mail-client limitation as a defect.

### MEDIUM — Contact section contains placeholder destinations

- **Classification:** Confirmed problem.
- **Affected:** [`components/sections/contact-section.tsx`](./components/sections/contact-section.tsx),
  `contactLinks`.
- **Why it matters:** The secondary Email item uses a placeholder address, and
  the LinkedIn and GitHub items point to generic service homepages rather than
  the portfolio owner's profiles. The separate “Send me an Email” action does
  point to the portfolio email, so the duplicate contact sources are
  inconsistent.
- **Recommended solution:** Use the verified profile/email destinations already
  intended for this portfolio, or remove entries that should not be published.
- **Verified:** Yes; rendered `href` values were inspected. Generic GitHub and
  project URLs returned HTTP 200. A HEAD request to the LinkedIn profile
  returned HTTP 405, which does not establish that the profile is unavailable;
  verify it using a normal browser GET.

### MEDIUM — Some project “GitHub” links do not lead to project repositories

- **Classification:** Confirmed destination/label mismatch.
- **Affected:** [`data/portfolio.ts`](./data/portfolio.ts), project `githubUrl`
  values; rendered by
  [`components/sections/projects-section.tsx`](./components/sections/projects-section.tsx).
- **Why it matters:** The Portfolio Website card's GitHub link goes to a
  GitHub Pages site, and the Packet Tracer card points to the generic GitHub
  homepage. These are not repository destinations, despite the “GitHub” button
  label. The Cape Vogel card's GitHub-labeled destination is also a GitHub Pages
  site rather than a repository. A recruiter expecting source code can be
  misdirected.
- **Recommended solution:** Replace these destinations with the matching
  repositories, label deployed previews as demos, or omit unavailable links.
- **Verified:** Yes; data values and rendered links were checked. The public
  pages tested returned HTTP 200, but that does not make them repository links.

### LOW — Pointer cursor on non-interactive tags

- **Classification:** Confirmed affordance mismatch.
- **Affected:** Skill/domain/technology `span` elements in
  `components/sections/about-section.tsx`,
  `components/sections/skills-section.tsx`, and
  `components/sections/projects-section.tsx`.
- **Why it matters:** These spans have pointer styling but no link, button, or
  click handler, which suggests they do something when clicked.
- **Recommended solution:** Remove the pointer styling if they are decorative,
  or make them semantic interactive elements only if an action is intended.
- **Verified:** Yes; source inspection found no associated interaction.

No nested interactive elements or missing internal anchor targets were
identified in the rendered page.

## 5. Responsive Design Findings

The rendered page was checked at 375px, 430px, 768px, 1366px, and 1920px.
At 430px and above, the document did not show horizontal overflow in the
measurements. The hero heading fit within its measured content width at each
tested size. The project and skill grids use responsive column breakpoints.

### MEDIUM — Horizontal overflow at 375px

- **Classification:** Confirmed layout issue; the specific overflowing child
  was not isolated.
- **Affected:** Home page at 375px; inspect section/layout elements in
  `app/page.tsx` and `components/sections/*`.
- **Why it matters:** At 375px, the browser measured a 360px document client
  width and a 368px document scroll width, an 8px horizontal overflow beyond
  the content viewport.
- **Recommended solution:** Recheck the page at 375px in a desktop browser's
  device emulation and on a physical phone, identify the element extending the
  layout, and constrain/wrap that element without hiding legitimate content.
- **Verified:** Yes; measured at 375px. Measurements at 430px, 768px, 1366px,
  and 1920px did not show overflow.

### MEDIUM — Primary navigation disappears on mobile without a replacement

- **Classification:** Confirmed usability gap.
- **Affected:** [`app/page.tsx`](./app/page.tsx), primary navigation.
- **Why it matters:** The only primary navigation has `hidden md:flex`. It is
  not visible at 375px or 430px, and no mobile toggle/menu is implemented.
  Visitors can still scroll, but cannot use the site's section navigation on
  mobile.
- **Recommended solution:** Provide an accessible mobile navigation or keep a
  compact set of links visible at narrow widths.
- **Verified:** Yes; checked at 375px and 430px and confirmed in source.

Manual testing on actual devices and additional browsers is still required;
the browser checks do not establish behavior on every mobile browser or
operating-system text scaling configuration.

## 6. Accessibility Findings

The page has one `h1`, section `h2`s, and item `h3`s. The hero image has
descriptive alt text. The icon-only hero social links have accessible labels.
The browser accessibility snapshot exposed names for the links; a keyboard Tab
check showed a visible browser focus outline on the first navigation link. No
forms are present. No automated WCAG scanner or screen reader was run.

### MEDIUM — Muted small text does not meet 4.5:1 contrast

- **Classification:** Confirmed contrast failure against WCAG AA for normal
  text.
- **Affected:** [`components/sections/footer.tsx`](./components/sections/footer.tsx)
  and [`components/sections/github-section.tsx`](./components/sections/github-section.tsx),
  `text-zinc-500` text.
- **Why it matters:** The footer and GitHub statistic labels are small normal
  text. The measured Tailwind zinc-500 color has approximately 4.07:1 contrast
  against `#0b0b0b` and 3.88:1 against `#121212`; WCAG AA requires 4.5:1 for
  normal text.
- **Recommended solution:** Use a lighter text color or otherwise adjust the
  foreground/background combination, then recheck all states and actual
  rendered colors.
- **Verified:** Yes; calculated using the rendered design colors. Other
  tested primary body text had higher contrast.

### LOW — No explicit reduced-motion treatment

- **Classification:** Potential accessibility risk.
- **Affected:** [`components/sections/animated-section.tsx`](./components/sections/animated-section.tsx)
  and the hero animations in `components/sections/hero-section.tsx`.
- **Why it matters:** The page uses reveal/entrance animations but has no
  explicit project-level handling for a visitor's reduced-motion preference.
- **Recommended solution:** Respect `prefers-reduced-motion` for the
  animations and verify the site with the operating-system reduced-motion
  setting enabled.
- **Verified:** Source inspection confirms there is no explicit handling;
  behavior with the preference enabled was not tested.

## 7. SEO Findings

[`app/layout.tsx`](./app/layout.tsx) provides a relevant title, meta
description, keywords, Open Graph title/description, and Twitter title/
description with a `summary_large_image` card. `app/favicon.ico` is present.
The inspected site is indexable by default; no blocking robots configuration
was found.

### MEDIUM — Production URL, canonical, and social preview image are not set

- **Classification:** Confirmed metadata gap; the production domain was not
  provided for verification.
- **Affected:** [`app/layout.tsx`](./app/layout.tsx); no `app/robots.ts`,
  `app/sitemap.ts`, or static equivalents were found.
- **Why it matters:** Without a production `metadataBase`/canonical URL, page
  identity is less explicit to crawlers. Open Graph and Twitter metadata have
  no share image, despite the large-image card declaration. There is also no
  sitemap to submit for discovery.
- **Recommended solution:** After confirming the canonical production domain,
  set `metadataBase` and a canonical URL, add a branded Open Graph/Twitter
  image, and publish a one-URL sitemap and an appropriate robots response.
  Consider `Person` structured data with accurate public profile links.
- **Verified:** Yes; metadata and complete project inventory were checked.
  The missing domain is an input limitation, not a confirmed deployment URL
  error.

## 8. Performance Findings

The hero uses `next/image` with a local asset and `priority`, which is
appropriate for an above-the-fold/LCP image. The browser loaded it at
1080x1440. `next/font/google` is used for font loading; Next.js documents that
these fonts are self-hosted in the built application, avoiding a browser-time
Google Fonts request. CSS is small and Tailwind CSS v4 is configured.

### MEDIUM — Large hero source and missing responsive `sizes`

- **Classification:** Potential performance risk; delivered optimized transfer
  size was not measured.
- **Affected:** `public/img/portfolio-hero.png` (2,526,849 bytes) and
  `components/sections/hero-section.tsx` (`Image` usage).
- **Why it matters:** The priority image is the likely LCP asset. Next image
  optimization is enabled, but the source is large and no `sizes` value
  describes the responsive rendered width. The actual transfer size depends on
  production image optimization and the requesting device.
- **Recommended solution:** Inspect the production image response and LCP
  metrics; consider a smaller WebP/AVIF source and an accurate responsive
  `sizes` value while preserving image quality and the current crop.
- **Verified:** Source size and missing `sizes` are confirmed. Production
  transfer bytes and Core Web Vitals were not measured.

### LOW — A loaded font family appears unused

- **Classification:** Optional performance cleanup.
- **Affected:** `app/layout.tsx` loads `Space_Grotesk`; `app/globals.css` defines
  `--font-display`, but no application component uses that display font.
- **Why it matters:** Keeping unused font configuration may add generated font
  resources/preloads and maintenance overhead.
- **Recommended solution:** Confirm whether the design intends to use the font;
  remove its configuration or apply it where intended.
- **Verified:** Yes; source references were searched. Actual browser font
  transfer bytes were not profiled.

Framer Motion is used by the hero and repeated section/card wrappers. These
client boundaries are localized rather than making the whole page a client
component, but bundle size and Core Web Vitals were not measured. A bundle
analyzer was not installed because the audit forbids new dependencies.

## 9. Security Findings

No credential/API-key literals or `.env*` files were found in the inspected
project tree. `.gitignore` excludes environment files. No Firebase SDK,
Firebase configuration, or server/API integration is present, so no Firebase
environment variables were identified as required. External links do not use
`target="_blank"`, so no reverse-tabnabbing issue was found.

### CRITICAL — Installed Next.js version has a critical npm audit finding

- **Classification:** Confirmed dependency vulnerability; release blocker.
- **Affected:** [`package.json`](./package.json) and
  [`package-lock.json`](./package-lock.json), direct dependency `next@16.2.12`.
- **Why it matters:** `npm audit` reports a critical advisory in the installed
  Next.js version. The report includes multiple Next.js advisories; applicability
  varies by hosting platform and enabled features, but a critical result in the
  production framework must not be ignored.
- **Recommended solution:** Upgrade Next.js to a patched compatible release
  (the audit reported `16.4.6` as available), update the matching
  `eslint-config-next`, review the release notes, regenerate the lockfile, then
  rerun the audit, type check, lint, and production build.
- **Verified:** Yes; `npm audit` reports the package as direct and critical and
  reports a fix as available. No update was applied or verified.

### HIGH — Additional high-severity dependency advisories

- **Classification:** Confirmed dependency vulnerabilities.
- **Affected:** Transitive dependency tree in `package-lock.json`, including
  `brace-expansion`, `js-yaml`, `nanoid`, `postcss`, `sharp`, `source-map-js`,
  and `zod`; the audit also reported moderate advisories in TypeScript-ESLint
  dependencies and `minimatch`.
- **Why it matters:** These advisories affect dependencies included in the
  installed tree. Some are build-time/transitive and feature-dependent, but
  they remain part of the reproducible dependency set.
- **Recommended solution:** Use compatible patched dependency releases through
  supported parent-package updates; avoid ad hoc lockfile edits. Re-run
  `npm audit` and review any remaining advisory applicability before launch.
- **Verified:** Yes; full `npm audit` reported 15 vulnerabilities: 7 moderate,
  7 high, and 1 critical. Fixes were reported available. No remediation was
  performed.

**Security limitation:** This workspace has no `.git` directory. Consequently,
Git history, remotes, and whether secrets were previously committed cannot be
verified. The current tree scan is not proof that no secret exists in an
external repository or deployment environment.

## 10. Code Quality Findings

### HIGH — Lint command fails

- **Classification:** Confirmed check failure.
- **Affected:** `components/sections/about-section.tsx:17` and
  `components/sections/contact-section.tsx:20-22`.
- **Why it matters:** `npm run lint` exits with status 1 due to five
  `react/no-unescaped-entities` errors for apostrophes in JSX text. It also
  reports one unused `Download` import in `contact-section.tsx:2`. This makes
  the project's declared lint check fail and can block CI/deployment gates.
- **Recommended solution:** Escape the JSX apostrophes and remove or use the
  unused import, then rerun the unchanged lint command.
- **Verified:** Yes; `npm run lint` was executed in an isolated source copy and
  failed with those five errors and one warning. No code was changed.

The TypeScript check passes with the configured strict mode. No `TODO`/`FIXME`,
console logging, unsafe `any` annotations, or suppressed TypeScript diagnostics
were identified in authored TypeScript source. No test script or test suite
exists.

### LOW — No automated test suite is configured

- **Classification:** Optional quality improvement.
- **Affected:** `package.json` scripts and project structure.
- **Why it matters:** Lint and type checking do not exercise link behavior,
  responsive layouts, or user-facing interactions.
- **Recommended solution:** Add lightweight tests only if the project needs
  ongoing regression coverage; at minimum retain a documented manual smoke-test
  checklist. No test dependency was installed for this audit.
- **Verified:** Yes; no `test` script or test directory was found.

## 11. Production Build Results

Checks were run against temporary copies so they could not alter existing
project files. The first build attempt used a junction to the existing
`node_modules`; Turbopack rejected that external symlink. The build was then
re-run in a self-contained temporary copy after installing the locked
dependencies there.

| Exact command | Result |
|---|---|
| `npm run lint` | **Failed (exit 1).** Five `react/no-unescaped-entities` errors in `about-section.tsx` and `contact-section.tsx`; one unused `Download` warning in `contact-section.tsx`. |
| `npx tsc --noEmit` | **Passed (exit 0).** |
| `npm run build` (first isolated attempt) | **Failed due to test harness junction:** `Symlink [project]/node_modules is invalid, it points out of the filesystem root`. This was not an application compile error. |
| `npm ci --no-audit --no-fund` (self-contained temporary copy only) | **Passed (exit 0);** added 366 packages. No install was performed in the project directory. |
| `npm run build` (self-contained temporary copy) | **Passed (exit 0).** Next.js 16.2.12 compiled, type-checked, and statically prerendered `/` and `/_not-found`. |
| `npm audit --audit-level=low` | **Failed (exit 1):** `15 vulnerabilities (7 moderate, 7 high, 1 critical)`. |
| `npm audit --json` | **Confirmed:** same vulnerability counts; audit reports Next.js `16.4.6` as an available fix. |
| `npm ls --depth=0` | **Passed (exit 0);** installed direct dependencies resolve. |

No `npm test` command was available. Because the production build succeeded,
the application is ready to proceed to local production-server testing after
the blockers are addressed. `npm start` was not run, and the production server
was not browser-tested.

## 12. Deployment Readiness

- `package-lock.json` is present and the Next.js build uses the expected App
  Router structure. No `vercel.json` is present; a custom Vercel config is not
  inherently required for a standard Next.js deployment.
- The project has no `.git` directory, so `git status`, commit state, remotes,
  GitHub workflows, and repository deployment integration could not be
  verified. `git status --short --branch` and `git rev-parse --show-toplevel`
  both returned `fatal: not a git repository`.
- No `.env*` file or runtime integration requiring environment variables was
  found. Deployment-provider settings and environment variables cannot be
  inspected from this workspace.
- The production domain was not provided. Absolute canonical/OG URLs and
  deployment URL correctness therefore remain unverified.
- `public/img/portfolio-hero.png` resolves in the local browser. External
  project preview URLs checked by HEAD returned HTTP 200. The LinkedIn profile
  returned HTTP 405 to HEAD; that response is inconclusive and should be
  checked using a normal browser request.
- The `allowedDevOrigins` setting is development-only per the installed Next.js
  documentation and should not be relied on as a production security control.

## 13. Recommended Fixes

Prioritize these actions; none were applied in this audit:

1. **Before launch:** Update Next.js and its matching Next ESLint config to
   patched compatible versions, then ensure the critical and high audit
   findings are resolved or explicitly assessed.
2. **Before launch:** Resolve the five lint errors and unused import; rerun
   lint, TypeScript, build, and dependency audit.
3. **Before launch:** Replace the placeholder contact destinations and correct
   project GitHub links so labels lead to the intended profile/repository.
4. **Before launch:** Add usable mobile navigation and investigate/fix the
   measured 375px horizontal overflow.
5. **Before launch:** Raise the contrast of small zinc-500 text to at least
   4.5:1 and verify reduced-motion behavior.
6. **Before launch:** Set the production metadata base/canonical URL and
   social-sharing image after confirming the deployed domain; add sitemap and
   robots metadata.
7. **Performance follow-up:** Measure the production hero image response and
   LCP; consider responsive `sizes`, a smaller source image, and removing or
   using the unused font.
8. **Manual QA:** Run `npm run start` against a production build; recheck all
   viewports on real mobile browsers, test keyboard-only navigation, and
   review the page with a screen reader. Verify the LinkedIn destination using
   a normal GET/browser request.

## 14. Final Launch Assessment

# NOT READY FOR PRODUCTION

The successful production build is positive, but it does not override the
critical dependency advisory, high/moderate dependency findings, failing lint
check, placeholder destinations, and confirmed mobile layout/accessibility
issues. Resolve the launch blockers and complete the manual checks above
before deployment. No issue is reported as fixed; this audit made no project
code or configuration changes.
