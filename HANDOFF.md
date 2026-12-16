# ReloTally — Cross-PC Antigravity Handoff & Status

> **IMPORTANT FOR ANTIGRAVITY ON ANY PC (Office / Home):**
> Always run `git pull --rebase origin main` before starting work, and read this file + `.agents/rules/` first so you have 100% context.
> Before finishing ANY work session, update this file and `CHANGELOG.md`, verify `npm test`, `npm run lint`, and `npm run build`, commit cleanly, and push to `origin main`.

---

## 1. Current Project Snapshot

- **Project Name:** ReloTally (`relotally`)
- **GitHub Remote:** `https://github.com/kang2yo/relotally-.git`
- **Primary Goal:** US State & City Relocation "True Monthly Net Savings" calculator & reference site targeting high-RPM US search traffic, designed to pass **Google AdSense approval cleanly** with **zero legal/lawsuit risk** (100% English, 100% fact-verified U.S. public-domain data).
- **Current Phase:** **Phase 1 Core Complete (15/48 pages live & tested) → Next: Phase 1 State, Comparison & Guide Editorial Pages (38 remaining high-depth pages)**
- **Tech Stack:** Next.js 16 (App Router, SSG, TypeScript, Tailwind CSS) + Vitest + Static Public Domain datasets + 100% Client-Side calculation engine

---

## 2. Completed Milestones

- [x] Deep market research across US Reddit communities & 2026 OBBBA policy verification
- [x] Selected conflict-free brand (`relotally` / **ReloTally**) & locked 5 legal safety guardrails (`.agents/rules/legal-compliance.md`)
- [x] Cross-PC Antigravity sync rules (`.agents/rules/project-workflow.md`) & AdSense/pSEO skills (`.agents/skills/`)
- [x] Verified 2026 IRS/SSA federal dataset (`src/data/federal2026.ts`) & 20-state public-domain dataset (`src/data/states.ts`)
- [x] Built deterministic client-side tax & relocation engine (`src/lib/taxEngine.ts`) with **11/11 passing Vitest unit tests**
- [x] Built native English UI, Header/Footer, DisclaimerBanner, Flagship Relocation Calculator (`/`), RSU 22% Tax Gap Calculator (`/rsu-tax-gap-calculator`), and 0% Income Tax States Reality Index (`/no-income-tax-states-reality`)
- [x] Built all 7 mandatory Trust & Legal pages (`/about`, `/methodology`, `/data-sources`, `/privacy-policy`, `/terms`, `/disclaimer`, `/contact`) + `robots.ts` + `sitemap.ts`

---

## 3. Exact Next Steps (Pick Up Here Next Session)

1. **Build Phase 1 Dynamic State Pages (`/states` hub + `/states/[slug]`, 20 states):**
   - Pre-load `RelocationCalculator` for that state (comparing against a smart counterpart)
   - Render server-side 2026 income tier breakdown table (`$75k / $100k / $150k / $250k` Rent vs. Buy)
   - Render conditional state-specific analytical sections (e.g., CA Prop 13 + SDI, TX Homestead + high property tax, FL insurance shock, NY/NYC dual tax) so zero thin/duplicate pages exist
   - Add `FAQPage` + `BreadcrumbList` JSON-LD and link into `sitemap.ts`
2. **Build Phase 1 Top 12 Relocation Comparisons (`/compare` hub + `/compare/[slug]`):**
   - `california-vs-texas`, `new-york-vs-florida`, `california-vs-washington`, `california-vs-nevada`, `california-vs-arizona`, `new-york-vs-texas`, `illinois-vs-texas`, `illinois-vs-florida`, `new-york-vs-new-jersey`, `massachusetts-vs-new-hampshire` (add NH or swap to a covered pair like `washington-vs-oregon`), `california-vs-colorado`, `california-vs-tennessee`
   - Include pre-loaded side-by-side calculator, rent vs. buy breakeven analysis, and 4 income-tier comparison tables
3. **Build Phase 1 Deep Editorial Guides (`/guides` hub + `/guides/[slug]`, 6 factual long-form guides):**
   - Basket-of-Goods Fallacy, No-Income-Tax Myth, RSU 22% Withholding Trap, Mid-Year Relocation Tax Checklist, Renting vs. Buying in TX/FL, Mandatory State/Local Payroll Taxes (CA SDI / WA Cares / NJ FLI / NYC)
4. **Update Header/Footer & `sitemap.ts` with full Hub-and-Spoke internal links (zero orphan pages)**
5. **Run `.agents/skills/adsense-readiness-audit/SKILL.md` full audit → Deploy to Vercel → Connect domain & Search Console → Apply for Google AdSense**

---

## 4. Key Local Commands

```bash
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests (11/11 passing)
npm run lint     # ESLint check
npm run build    # Production build check (must pass before every push)
```

---

## 5. Last Session Summary

- **Date:** 2026-12-16
- **Updated By:** Antigravity (Office PC)
- **What Changed:** Upgraded ReloTally to a visual-first scannable UX (v0.2.1): added paycheck allocation stacked bars, side-by-side metric comparison bars, Visual/Ledger tab switcher in `RelocationCalculator`, Legacy-vs-ReloTally cards & collapsible FAQs on `/`, and a visual 20-state stacked homeowner burden chart on `/no-income-tax-states-reality`.
- **Verification:** `npm test` (11/11 passed), `npm run lint` (clean), `npm run build` (15/15 static routes compiled cleanly).
- **Next Recommended Action:** Build `/states` + 20 `/states/[slug]` pages, `/compare` + 12 `/compare/[slug]` pages, and `/guides` + 6 long-form guides (using the same visual-first scannable style!), then run the AdSense readiness audit.
