# ReloTally — Cross-PC Antigravity Handoff & Status

> **IMPORTANT FOR ANTIGRAVITY ON ANY PC (Office / Home):**
> Always run `git pull` before starting work, and read this file + `.agents/rules/` first so you have 100% context.
> Before finishing ANY work session, update this file and `CHANGELOG.md`, verify `npm run build` (and tests when present), commit cleanly, and push to `origin main`.

---

## 1. Current Project Snapshot

- **Project Name:** ReloTally (`relotally`)
- **GitHub Remote:** `https://github.com/kang2yo/relotally-.git`
- **Primary Goal:** US State & City Relocation "True Monthly Net Savings" calculator & reference site targeting high-RPM US search traffic, designed to pass **Google AdSense approval cleanly** with **zero legal/lawsuit risk**.
- **Current Phase:** **Phase 0 → Phase 1 Kickoff (Repository & Foundation Setup)**
- **Tech Stack:** Next.js (App Router, TypeScript, Tailwind CSS) + Static Public Domain JSON datasets + 100% Client-Side calculation engine

---

## 2. Completed Milestones

- [x] Deep market research across US Reddit communities (`r/SameGrassButGreener`, `r/personalfinance`, `r/tax`, `r/HENRYfinance`, `r/FIRE`, `r/FirstTimeHomeBuyer`)
- [x] Verified 2026 US policy landscape (avoided dead OBBBA-repealed federal EV/solar tax credits)
- [x] Selected conflict-free project name (`relotally` / **ReloTally**) and established 5 legal safety guardrails
- [x] Initialized Next.js App Router + TypeScript + Tailwind CSS project
- [x] Created Cross-PC Antigravity rules (`.agents/rules/`), AdSense & pSEO skills (`.agents/skills/`), `docs/PHASE1_ARCHITECTURE.md`, `HANDOFF.md`, and `CHANGELOG.md`
- [x] Connected Git remote (`origin`) and pushed initial commit to `main`

---

## 3. Exact Next Steps (Pick Up Here Next Session)

1. **Build Verified Tax & Relocation Engine (`src/lib/taxEngine.ts` + unit tests):**
   - Implement 2026 Federal income tax brackets, standard deduction, FICA (SS wage base + Medicare + Additional Medicare)
   - Implement state income tax & mandatory local/state payroll taxes (CA SDI, NJ FLI, WA Cares, NYC local tax) for the initial 20 states
   - Implement Rent vs. Buy housing cost model (HUD FMR rent vs. mortgage + Census effective property tax + state homeowners insurance benchmark)
   - Implement non-scaled fixed savings (401k/IRA/debt) vs. BEA RPP local living cost scaling
   - Implement optional **RSU / Bonus 22% supplemental withholding gap** calculation
   - Add automated unit tests verifying exact tax math for edge cases (TX vs. CA, NY vs. FL, high-earner RSU gap)
2. **Build Public Domain Data Layer (`src/data/`):**
   - `states.ts` (top 20 states with verified statutory rates, citations, unique quirks, conditional warning flags, FAQ items)
   - `comparisons.ts` (top 12 high-intent state/city matchups)
   - `guides.ts` (6 deep editorial articles)
3. **Build UI & Phase 1 Core Pages:**
   - Clean, authoritative financial UI (high readability, fast mobile UX, zero intrusive layout shifts)
   - Flagship interactive **ReloTally True Monthly Net Savings Calculator** on `/`
   - Dedicated `/rsu-tax-gap-calculator`, `/no-income-tax-states-reality`
   - All 7 mandatory Trust & Legal pages (`/about`, `/methodology`, `/data-sources`, `/privacy-policy`, `/terms`, `/disclaimer`, `/contact`)
   - Dynamic `/states/[slug]`, `/compare/[slug]`, `/guides/[slug]` with JSON-LD (`WebApplication`, `Article`, `FAQPage`, `BreadcrumbList`), dynamic `sitemap.xml`, `robots.txt`
4. **Run AdSense Readiness Audit Skill Before Applying:**
   - Audit every page against `.agents/skills/adsense-readiness-audit/SKILL.md` (target 90+/100 across all 7 + 10 dimensions)
   - Deploy to Vercel → connect custom domain → Google Search Console indexation check → apply for Google AdSense

---

## 4. Key Local Commands

```bash
npm run dev      # Start local dev server
npm run build    # Production build check (must pass before every push)
npm run lint     # ESLint check
```

---

## 5. Last Session Summary

- **Date:** 2026-12-16
- **Updated By:** Antigravity (Office PC)
- **What Changed:** Initialized `relotally` repository, Next.js skeleton, cross-PC Antigravity sync rules, AdSense & pSEO skills, legal compliance guardrails, and Phase 1 architecture blueprint.
- **Next Recommended Action:** Start Step 1 (`src/lib/taxEngine.ts` + `src/data/states.ts` + automated tax math tests).
