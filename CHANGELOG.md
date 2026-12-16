# Changelog — ReloTally

All notable updates to this project are documented in this file on every Git push so both Office and Home Antigravity sessions stay completely in sync.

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
