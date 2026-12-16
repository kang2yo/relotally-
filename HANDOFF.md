# ReloTally — Cross-PC Antigravity Handoff & Status

> **IMPORTANT FOR ANTIGRAVITY ON ANY PC (Office / Home):**
> Always run `git pull --rebase origin main` before starting work, and read this file + `.agents/rules/` first so you have 100% context.
> Before finishing ANY work session, update this file and `CHANGELOG.md`, verify `npm test`, `npm run lint`, and `npm run build`, commit cleanly, and push to `origin main`.

---

## 1. Current Project Snapshot

- **Project Name:** ReloTally (`relotally`)
- **GitHub Remote:** `https://github.com/kang2yo/relotally-.git`
- **Primary Goal:** US State & City Relocation "True Monthly Net Savings" calculator & reference site targeting high-RPM US search traffic, designed to pass **Google AdSense approval cleanly** with **zero legal/lawsuit risk** (100% English, 100% fact-verified U.S. public-domain data).
- **Current Phase:** **Phase 1 Build Complete (54 indexable URLs / 59 static routes compiled) → Ready for Vercel Deployment, Domain Connection, Search Console Indexation & AdSense Application**
- **Tech Stack:** Next.js 16 (App Router, SSG, TypeScript, Tailwind CSS) + Vitest + Static Public Domain datasets + 100% Client-Side calculation engine

---

## 2. Completed Milestones

- [x] Deep market research across US Reddit communities & 2026 OBBBA policy verification
- [x] Selected conflict-free brand (`relotally` / **ReloTally**) & locked 5 legal safety guardrails (`.agents/rules/legal-compliance.md`)
- [x] Cross-PC Antigravity sync rules (`.agents/rules/project-workflow.md`) & AdSense/pSEO skills (`.agents/skills/`)
- [x] Verified 2026 IRS/SSA federal dataset (`src/data/federal2026.ts`) & 20-state public-domain dataset (`src/data/states.ts`)
- [x] Built deterministic client-side tax & relocation engine (`src/lib/taxEngine.ts`) with **11/11 passing Vitest unit tests**
- [x] Built visual-first English UI with stacked paycheck allocation charts, 2x2 metric comparison bars, mobile responsive header & KPI cards, and custom SVG icon (`src/app/icon.svg`)
- [x] Completed full Phase 1 content footprint (54 indexable URLs): Home (`/`), `/rsu-tax-gap-calculator`, `/no-income-tax-states-reality`, `/states` + 20 state pages, `/compare` + 12 matchup pages, `/guides` + 6 factual guides, and all 7 Trust/Legal pages + dynamic `sitemap.xml` & `robots.txt`

---

## 3. Exact Next Steps (Pick Up Here Next Session)

1. **Deploy to Existing Netlify Account & Connect `relotally.com`:**
   - Domain purchased: `relotally.com`
   - `netlify.toml` already configures `npm run build`, `.next`, `NODE_VERSION=22`, and `NEXT_PUBLIC_SITE_URL=https://relotally.com`
   - Import `kang2yo/relotally-` in Netlify, attach `relotally.com`, and configure free email routing for `contact@relotally.com`
2. **Google Search Console Indexation:**
   - Verify domain in Google Search Console, submit `https://relotally.com/sitemap.xml`
   - Confirm ~40–54 pages show as Indexed with zero crawl/mobile usability errors
3. **Google AdSense Application & Post-Approval Phase 2:**
   - Add AdSense verification script / `ads.txt` + Google CMP consent message and apply for review
   - **ONLY after AdSense approval:** expand to remaining 30 U.S. states + DC and controlled batches of city-to-city pSEO pages (`50–100/week`)

---

## 4. Key Local Commands

```bash
npm run dev      # Start local dev server
npm test         # Run Vitest unit tests (11/11 passing)
npm run lint     # ESLint check
npm run build    # Production build check (59/59 static routes)
```

---

## 5. Last Session Summary

- **Date:** 2026-12-16
- **Updated By:** Antigravity (Office PC)
- **What Changed:** Completed v0.3.0 — fixed all 7 live-audited mobile/UI/SEO bugs (responsive mobile header menu, stacked mobile KPIs, Rent-mode 4th comparison card & contextual watchout, deficit badge, custom SVG icon, canonical tags) and shipped all Phase 1 hubs & dynamic routes (`/states` + 20 states, `/compare` + 12 comparisons, `/guides` + 6 factual guides) with full sitemap and JSON-LD.
- **Verification:** `npm test` (11/11 passed), `npm run lint` (0 errors), `npm run build` (59/59 static routes compiled cleanly).
- **Next Recommended Action:** Purchase domain, deploy to Vercel, submit sitemap to Google Search Console, and prepare for Google AdSense submission.
