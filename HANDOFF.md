# ReloTally — Cross-PC Antigravity Handoff & Status

> **IMPORTANT FOR ANTIGRAVITY ON ANY PC (Office / Home):**
> Always run `git pull --rebase origin main` before starting work, and read this file + `.agents/rules/` first so you have 100% context.
> Before finishing ANY work session, update this file and `CHANGELOG.md`, verify `npm test`, `npm run lint`, and `npm run build`, commit cleanly, and push to `origin main`.

---

## 1. Current Project Snapshot

- **Project Name:** ReloTally (`relotally`)
- **GitHub Remote:** `https://github.com/kang2yo/relotally-.git`
- **Primary Goal:** US State & City Relocation "True Monthly Net Savings" calculator & reference site targeting high-RPM US search traffic, designed to pass **Google AdSense approval cleanly** with **zero legal/lawsuit risk** (100% English, 100% fact-verified U.S. public-domain data).
- **Current Phase:** **Live in Production (`https://relotally.com`) — Netlify + Cloudflare DNS/HTTPS + Email Routing + Google AdSense Tag & `ads.txt` Deployed**
- **Tech Stack:** Next.js 16 (App Router, SSG, TypeScript, Tailwind CSS) + Vitest + Static Public Domain datasets + 100% Client-Side calculation engine

---

## 2. Completed Milestones

- [x] Deep market research across US Reddit communities & 2026 OBBBA policy verification
- [x] Selected conflict-free brand (`relotally` / **ReloTally**) & locked 5 legal safety guardrails (`.agents/rules/legal-compliance.md`)
- [x] Cross-PC Antigravity sync rules (`.agents/rules/project-workflow.md`) & AdSense/pSEO skills (`.agents/skills/`)
- [x] Verified 2026 IRS/SSA federal dataset (`src/data/federal2026.ts`) & 20-state public-domain dataset (`src/data/states.ts`)
- [x] Built deterministic client-side tax & relocation engine (`src/lib/taxEngine.ts`) with **11/11 passing Vitest unit tests**
- [x] Built visual-first English UI with stacked paycheck allocation charts, 2x2 metric comparison bars, mobile responsive header & KPI cards, and custom SVG icon (`src/app/icon.svg`)
- [x] Completed full Phase 1 content footprint (54 indexable URLs) & passed live desktop + mobile browser verification
- [x] Purchased `relotally.com` via Cloudflare Registrar (WHOIS redacted), deployed to Netlify (`Public`, Let's Encrypt HTTPS + Force HTTPS/HSTS), enabled Cloudflare Email Routing (`contact@relotally.com`)
- [x] Added Google AdSense verification script, `google-adsense-account` meta tag, and `public/ads.txt` (`ca-pub-7781952746043189`)
- [x] Integrated Google Analytics 4 (`G-P51D1VKHFN`) via non-blocking `next/script` + updated `/privacy-policy` GA4 disclosure (zero calculator PII)

---

## 3. Exact Next Steps (Pick Up Here Next Session)

1. **Google Search Console & AdSense Review:**
   - Verify `https://relotally.com/ads.txt` returns live text after Netlify auto-deploy
   - Submit `https://relotally.com/sitemap.xml` in Google Search Console and monitor indexation of all 54 URLs
   - Enable Google CMP consent message in AdSense (EEA/UK/US states) and request AdSense site review
2. **Initial Seed Traffic & Backlinks (Organic):**
   - Share authentic, non-spammy value posts in `r/SameGrassButGreener`, `r/personalfinance`, `r/HENRYfinance`, or `r/SideProject` after verifying live pages
3. **Phase 2 Expansion (ONLY After AdSense Approval):**
   - Expand `/states/[slug]` to all 50 US states + DC
   - Roll out city-to-city pSEO comparisons in controlled batches (50–100 pages/week) while tracking GSC indexation rate
   - Add Year-2 Property Tax Reassessment ("Escrow Shock") & FIRE Retirement State Tax modules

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
- **What Changed:** Integrated Google Analytics 4 (`G-P51D1VKHFN`) via non-blocking `next/script` in `src/app/layout.tsx` and updated `/privacy-policy` with transparent GA4 disclosure & opt-out link (v0.3.3). Production `https://relotally.com` is live on Netlify with HTTPS, `ads.txt` verified HTTP 200, and AdSense review in progress (`준비 중`).
- **Verification:** `npm test` (11/11 passed), `npm run lint` (0 errors), `npm run build` (59/59 static routes compiled cleanly).
- **Next Recommended Action:** Confirm `https://relotally.com/ads.txt` after Netlify auto-deploy, submit `sitemap.xml` in Google Search Console, wait for initial indexation, and submit AdSense review.
