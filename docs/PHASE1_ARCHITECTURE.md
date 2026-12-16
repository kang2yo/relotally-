# ReloTally — Phase 1 Architecture & Data Blueprint

> **Goal:** Build a legally watertight, AdSense-ready, high-RPM US State & City Relocation "True Monthly Net Savings" calculator and reference platform using **100% US Public Domain government data** and a **2-phase SEO rollout** (Phase 1: 45 high-depth editorial+tool pages for AdSense approval → Phase 2: automated programmatic expansion).

---

## 1. Product Positioning (Validated via Reddit Research)

Existing tools (NerdWallet, SmartAsset, Numbeo, BestPlaces, Zillow) fail US movers in four ways documented across `r/SameGrassButGreener`, `r/personalfinance`, `r/tax`, `r/HENRYfinance`, and `r/FirstTimeHomeBuyer`:

1. **Basket-of-Goods Fallacy:** Multiplying *total gross salary* by a COL index falsely inflates fixed retirement savings (401k/IRA), federal debt, and non-local spending.
   - **ReloTally Fix:** Compute **True Monthly Net Savings** by subtracting actual federal/state/local taxes, fixed retirement/savings, and *only* scaling local housing/property tax/insurance/living expenses.
2. **"No Income Tax" Trap (TX, FL, WA, NV, TN, etc.):** Omitting high effective property taxes (e.g., TX) and surging state-level homeowners insurance premiums (e.g., FL, TX, CA).
   - **ReloTally Fix:** Explicit **Rent vs. Buy toggle**. Buying adds county/state effective property tax + state homeowners insurance benchmark; renting uses official HUD Fair Market Rent (FMR) / Census ACS median rent benchmarks.
3. **Missing Local & State Mandatory Payroll Taxes:** NYC local income tax, California SDI, New Jersey FLI/SUI, Washington WA Cares, etc.
   - **ReloTally Fix:** Built into the deterministic TypeScript tax engine with explicit line-item breakdown.
4. **RSU & Bonus 22% Supplemental Withholding Trap (`r/HENRYfinance`):** Companies withhold 22% federal on RSUs/bonuses, leaving high earners with a surprise tax bill at 32–37% marginal brackets.
   - **ReloTally Fix:** Optional **Bonus / RSU Tax Gap Toggle** inside the core paycheck & relocation engine showing exact withholding gap vs. actual marginal liability.

---

## 2. Legal & Compliance Architecture (Zero Lawsuit Risk)

1. **Public Domain Data Only:** Zero scraping of private sites (Zillow, Redfin, Numbeo, SmartAsset, NerdWallet). Every dataset must come exclusively from US Federal/State official public publications:
   - **Federal Income Tax, Standard Deduction, FICA:** IRS Rev. Proc. (Public Domain, 17 U.S.C. § 105)
   - **State Income Tax & Local Mandatory Payroll Taxes:** State Departments of Revenue official statutory tables
   - **Median Rent / Housing Costs:** HUD Fair Market Rents (FMR) & US Census Bureau ACS 5-Year API (Public Domain)
   - **Effective Property Tax Rates:** US Census Bureau ACS Median Real Estate Taxes / Median Home Value (Public Domain)
   - **Regional Price Parities (Non-Housing COL):** US Bureau of Economic Analysis (BEA) RPP datasets (Public Domain)
   - **State Homeowners Insurance Benchmarks:** Publicly cited state insurance department / NAIC aggregate reports with explicit year & source citation
2. **100% Client-Side Computation (Zero PII Server Storage):** All user salary, RSU, filing status, and housing inputs are calculated purely inside the user's browser. Nothing is logged or stored on any server/DB.
3. **Mandatory Disclaimers:** Every calculator and content page displays an explicit educational/informational estimate disclaimer ("Not tax, legal, or financial advice — consult a licensed CPA or financial advisor").
4. **Required Trust Pages (E-E-A-T + AdSense):** `/about`, `/methodology`, `/data-sources`, `/privacy-policy`, `/terms`, `/disclaimer`, `/contact`.

---

## 3. Tech Stack & Zero-Cost Infrastructure

- **Framework:** Next.js (App Router, TypeScript, Tailwind CSS)
- **Rendering:** Static Site Generation (`generateStaticParams`) + pure client-side interactive calculator islands → ultra-fast Core Web Vitals, 100% crawlable HTML for Googlebot
- **Data Storage:** Versioned, typed JSON/TypeScript datasets in `src/data/` (verified by automated unit tests `vitest`) → \$0 DB cost, full Git history, instant annual IRS/Census updates
- **Hosting:** Vercel (Free tier → Pro when traffic scales)
- **Automation:** GitHub Actions (CI build + tax math unit tests + automated SEO/AdSense quality gate checks)

---

## 4. Phase 1 Site Map (Target: 45 High-Depth AdSense-Ready Pages)

Following `programmatic-seo` + `adsense-content-optimizer` principles, **Phase 1 launches ONLY the strongest ~45 pages** with rich, state-specific editorial depth (1,200+ words of non-templated analysis per state/comparison, data tables, conditional state warnings, FAQs, and official source citations):

1. **Core Interactive Tools (3 pages):**
   - `/` — ReloTally Home + Flagship **True Relocation Net Savings Calculator** (City A vs. City B, Rent vs. Buy, 401k, RSU 22% Gap)
   - `/rsu-tax-gap-calculator` — Dedicated **RSU & Bonus 22% Withholding Gap Calculator** (50 states)
   - `/no-income-tax-states-reality` — Interactive **No-Income-Tax States True Burden Index** (TX, FL, WA, NV, TN, WY, SD, AK, NH vs. CA, NY, IL)
2. **Top 20 High-Demand US State Guides + Calculators (`/states/[state]`, 20 pages):**
   - California, Texas, Florida, New York, Washington, Illinois, North Carolina, Georgia, Colorado, Arizona, Virginia, Massachusetts, New Jersey, Pennsylvania, Tennessee, Nevada, Oregon, Ohio, Michigan, Utah
   - Each page includes: live state paycheck/housing calculator, state-specific tax quirks (conditional blocks: e.g., CA Prop 13 & SDI, TX Homestead & high property tax, FL insurance volatility, NY/NYC dual tax), salary tier breakdown table (\$60k / \$100k / \$150k / \$250k), official sources, and state FAQ schema.
3. **Top 12 High-Intent State/City Relocation Comparisons (`/compare/[slug]`, 12 pages):**
   - `california-vs-texas`, `new-york-vs-florida`, `california-vs-washington`, `california-vs-nevada`, `california-vs-arizona`, `new-york-vs-texas`, `illinois-vs-texas`, `illinois-vs-florida`, `new-york-vs-new-jersey`, `massachusetts-vs-new-hampshire`, `washington-vs-oregon`, `california-vs-colorado`
   - Each page includes: pre-loaded side-by-side calculator, rent vs. buy breakeven analysis, net monthly savings delta at 4 income levels, and nuanced pros/cons.
4. **Deep Educational Guides (`/guides/[slug]`, 6 pages):**
   - Why Standard Cost-of-Living Calculators Lie (The Basket-of-Goods Fallacy)
   - The No-Income-Tax Myth: How Property Tax & Insurance Eat Your Savings
   - The RSU 22% Withholding Trap Explained (And How to Avoid Penalties)
   - Mid-Year State Relocation Tax Checklist (Avoid Double Withholding)
   - Renting vs. Buying After Moving to Texas or Florida
   - Understanding Local Payroll Taxes (NYC, CA SDI, NJ FLI, WA Cares)
5. **Trust, Methodology & Legal Pages (7 pages):**
   - `/about`, `/methodology`, `/data-sources`, `/privacy-policy`, `/terms`, `/disclaimer`, `/contact`

*(Total Phase 1: ~48 ultra-clean, zero-orphan, internally linked pages.)*

---

## 5. Phase 2 Expansion Plan (ONLY After Google AdSense Approval)

Once AdSense is approved and Search Console confirms healthy indexation:
1. Expand `/states/[state]` to all **50 US states + DC**
2. Expand `/compare/[city-a]-vs-[city-b]` in controlled batches (50–100 pairs/week) using BEA RPP + HUD FMR + Census ACS county data
3. Add **Year-2 Property Tax Reassessment ("Escrow Shock")** module and **FIRE Retirement State Tax** module
