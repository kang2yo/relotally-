# Changelog — ReloTally

All notable updates to this project are documented in this file on every Git push so both Office and Home Antigravity sessions stay completely in sync.

---

## [0.3.3] - 2026-12-16 — Google Analytics 4 (GA4) Integration & Privacy Policy Disclosure

### Added / Changed
- **Google Analytics 4 (`src/app/layout.tsx`):** Added non-blocking `next/script` (`afterInteractive`) GA4 tracking (`G-P51D1VKHFN`) with `anonymize_ip: true` (aggregate pageviews only; zero calculator PII transmitted).
- **Privacy Policy (`src/app/privacy-policy/page.tsx`):** Added transparent Google Analytics 4 disclosure and opt-out link to maintain full CCPA/GDPR and AdSense policy compliance.

### Verification
- `npm test`, `npm run lint`, and `npm run build` verified cleanly before push (triggers automatic Netlify deploy).

---

## [0.3.2] - 2026-12-16 — Google AdSense Script, Meta Tag & ads.txt Integration

### Added
- **`public/ads.txt`:** Added authorized seller entry for Google AdSense (`pub-7781952746043189`).
- **Root Layout (`src/app/layout.tsx`):** Added `google-adsense-account` meta tag and official async `adsbygoogle.js` verification/Auto Ads script directly inside `<head>` for reliable AdSense crawler detection.

### Why
- Enable Google AdSense site ownership verification and readiness on live production domain `https://relotally.com` (hosted on Netlify with Cloudflare DNS + Email Routing).

### Verification
- `npm test`, `npm run lint`, and `npm run build` verified cleanly before push (triggers automatic Netlify deploy).

---

## [0.3.1] - 2026-12-16 — Netlify Deployment Config

### Added
- **`netlify.toml`:** Added standard Netlify build configuration (`npm run build`, `.next` publish directory, `NODE_VERSION = "22"`, `NEXT_PUBLIC_SITE_URL = "https://relotally.com"`) so the user can deploy directly to their existing Netlify account with zero manual config.

---

## [0.3.0] - 2026-12-16 — Phase 1 Complete (54 Indexable Pages) + All 7 Mobile/UI/SEO Bugs Fixed

### Fixed (Live Browser & Code Audit Issues)
- **Mobile 390px KPI Overflow (`src/components/RelocationCalculator.tsx`):** Changed the 3-KPI strip to `grid-cols-1 sm:grid-cols-3` so dollar figures never clip past narrow card borders.
- **Mobile Header Clipping (`src/components/SiteHeader.tsx`):** Replaced narrow horizontal-scroll nav with a clean responsive mobile hamburger dropdown menu (2-column grid, zero scrollbar/clipping).
- **`Rent` Mode Grid Balance & Contextual Watchout:** Added 4th comparison card (`Non-Housing Living (BEA RPP)`) in `Rent` mode so the 2x2 grid is always balanced, and branched Watchout copy so renters see rent/RPP/mandatory-payroll warnings instead of homeowner escrow/insurance warnings.
- **Deficit Visibility & Polish:** Highlighted negative `monthlyCashSurplus` with an explicit red `Monthly Deficit` badge on stacked bars, added `whitespace-nowrap` on delta pills, and unified `h-10 truncate` on `From`/`To` state selects.
- **Branding & Canonical SEO:** Replaced default Next.js triangle `favicon.ico` with custom emerald ReloTally `src/app/icon.svg`, centralized `SITE_URL` (`NEXT_PUBLIC_SITE_URL`) in `src/lib/siteUrl.ts`, and added explicit `alternates.canonical` across core and dynamic routes.

### Added (Full Phase 1 AdSense-Ready Content Architecture — 54 Indexable URLs)
- **States Directory & 20 State Pages (`/states`, `/states/[slug]`):** Pre-loaded live calculator, 4-tier 2026 income breakdown table (Rent vs. Buy), conditional state-specific analytical cards, official `.gov` revenue agency link, state FAQs, `FAQPage` & `BreadcrumbList` JSON-LD.
- **Comparisons Directory & 12 High-Intent Matchup Pages (`/compare`, `/compare/[slug]`):** Verified `src/data/comparisons.ts` (`california-vs-texas`, `new-york-vs-florida`, `california-vs-washington`, `california-vs-nevada`, `california-vs-arizona`, `new-york-vs-texas`, `illinois-vs-texas`, `illinois-vs-florida`, `new-york-vs-new-jersey`, `washington-vs-oregon`, `california-vs-colorado`, `california-vs-tennessee`) with pre-loaded side-by-side calculators, Rent vs. Buy takeaways, 4-tier tables, and FAQs.
- **Factual Guides Library & 6 Deep Guides (`/guides`, `/guides/[slug]`):** Verified `src/data/guides.ts` covering COL multiplier fallacy, 0% income tax homeowner trap, RSU 22% withholding trap, mid-year relocation checklist, 2026 mandatory payroll taxes, and Rent vs. Buy in TX/FL (`Article` + `FAQPage` JSON-LD).
- **Complete Hub-and-Spoke Internal Linking & Sitemap:** Updated `SiteHeader`, `SiteFooter`, Home Benchmark links, and `src/app/sitemap.ts` (all 54 indexable URLs, zero orphan pages).

### Why
- Resolve every mobile/UI bug uncovered during live browser auditing and complete the full ~50-page Phase 1 content library required to pass Google AdSense content-volume and E-E-A-T review.

### Verification
- `npm test` (Vitest): **11/11 passed**
- `npm run lint` (ESLint): **0 errors, 0 warnings**
- `npm run build` (Next.js 16): **59/59 static routes compiled cleanly**

---

## [0.2.1] - 2026-12-16 — Visual-First UX Redesign & Interactive Charts

### Changed
- **Relocation Calculator (`src/components/RelocationCalculator.tsx`):**
  - Replaced text-heavy default ledger with a **Visual Breakdown** tab by default (with 1-click switch to **Full Line-by-Line Ledger**).
  - Added **Monthly Paycheck Allocation Stacked Bar Charts** (Taxes vs. Housing vs. Living vs. Cash Surplus + 401k) for instant 3-second comparison.
  - Added 4 side-by-side **Metric Comparison Progress Bars** with green/amber winner pills (All Taxes, Total Monthly Housing, Hidden Property Tax + Insurance, Total Monthly Wealth Built).
  - Tightened input controls and Hero spacing so the interactive verdict and visual charts appear above the fold.
- **Home Page (`src/app/page.tsx`):**
  - Replaced dense narrative paragraphs with scannable **"Legacy Tools ❌ vs. ReloTally ✅"** metric cards, color-badged benchmark pills, and collapsible FAQ accordions (preserving full `FAQPage` JSON-LD & SEO depth).
- **0% Tax States Reality Page (`src/app/no-income-tax-states-reality/page.tsx`):**
  - Upgraded the 20-state homeowner table into a **Visual Stacked Bar Ranking Chart** showing exact State Income + Property Tax + Homeowners Insurance layers side-by-side, plus 3 punchy takeaway cards.

### Why
- User feedback confirmed initial layout was too text-dense for real U.S. visitors; moving to a visual-first hierarchy improves comprehension, engagement, and dwell time while retaining structured SEO/AdSense depth underneath.

### Verification
- `npm test` (Vitest): **11/11 passed**
- `npm run lint` (ESLint): **clean**
- `npm run build` (Next.js 16): **15/15 static routes compiled cleanly**

---

## [0.2.0] - 2026-12-16 — Verified 2026 Tax Engine, 20-State Public Domain Dataset, Core Tools & Legal Pages

### Added
- **Official 2026 Federal Tax Dataset (`src/data/federal2026.ts`):**
  - IRS Rev. Proc. 2025-32 2026 federal brackets and standard deductions ($16,100 Single / $32,200 Married).
  - SSA 2026 Social Security wage base ($184,500), Medicare & Additional Medicare thresholds.
  - IRS 2026 401(k) limit ($24,500 + $8,000 catch-up) and IRS Pub. 15 22%/37% supplemental withholding rates.
- **Verified 20-State Public Domain Dataset (`src/data/states.ts`):**
  - Top 20 U.S. states (CA, TX, FL, NY, WA, IL, NC, GA, CO, AZ, VA, MA, NJ, PA, TN, NV, OR, OH, MI, UT) with verified 2026 statutory income tax rules, mandatory payroll taxes (CA SDI 1.3% uncapped, WA Cares 0.58% uncapped, NJ FLI/TDI/SUI caps, NYC local tax), U.S. Census ACS median gross rents (B25064), median home values (B25077), effective property tax rates, U.S. BEA RPP indices, state homeowners insurance benchmarks, official `.gov` citations, conditional warning flags, and state FAQs.
- **Deterministic Tax & Relocation Engine + Automated Tests (`src/lib/taxEngine.ts`, `src/lib/taxEngine.test.ts`):**
  - 100% client-side calculation engine with 11 Vitest unit tests validating exact 2026 federal tax, FICA caps, PA 401(k) non-deductibility, CA SDI, WA Cares, NJ caps, NYC local toggle, Rent vs. Buy property tax & insurance math, non-scaled 401(k) vs. BEA RPP non-housing scaling, and exact RSU 22% withholding gap math.
- **Flagship English UI & Interactive Calculators:**
  - `/` (`src/app/page.tsx`, `src/components/RelocationCalculator.tsx`): Flagship True Monthly Net Savings Relocation Calculator + pre-computed server-rendered 2026 benchmark table + WebApplication JSON-LD.
  - `/rsu-tax-gap-calculator` (`src/components/RsuGapCalculator.tsx`): Dedicated 2026 RSU & Bonus 22% Withholding Gap calculator + IRS Safe Harbor educational breakdown.
  - `/no-income-tax-states-reality`: Standardized 20-state homeowner burden index exposing how Texas/Florida property tax & insurance compare against low-flat-tax states like Arizona and Nevada/Tennessee.
- **All 7 Mandatory Trust, Methodology & Legal Pages + SEO Infra:**
  - `/about`, `/methodology`, `/data-sources`, `/privacy-policy`, `/terms`, `/disclaimer`, `/contact`, plus `robots.ts` and `sitemap.ts`.

### Why
- Deliver a fact-verified, native-English, zero-legal-risk Phase 1 core product that establishes strong E-E-A-T trust signals and original interactive financial utility ahead of Google AdSense review.

### Verification
- `npm test` (Vitest): **11/11 passed**
- `npm run lint` (ESLint): **0 errors, 0 warnings**
- `npm run build` (Next.js 16 Turbopack): **15/15 static routes compiled cleanly**

---

## [0.1.0] - 2026-12-16 — Project Foundation & Cross-PC Sync Setup

### Added
- **Next.js App Router Skeleton:** Initialized TypeScript + Tailwind CSS + ESLint project in `relotally`.
- **Cross-PC Antigravity Workflow Rules (`.agents/rules/`):** `project-workflow.md` and `legal-compliance.md`.
- **Project Agent Skills (`.agents/skills/`):** `adsense-readiness-audit/SKILL.md` and `programmatic-seo-blueprint/SKILL.md`.
- **Architecture & Handoff Docs:** `docs/PHASE1_ARCHITECTURE.md`, `HANDOFF.md`, `CHANGELOG.md`, `README.md`.

### Verification
- `npm run build` verified cleanly before initial push.
