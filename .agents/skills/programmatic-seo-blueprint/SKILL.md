---
name: programmatic-seo-blueprint
description: >-
  Guides phased programmatic SEO architecture for ReloTally (Locations + Comparisons +
  Conversions playbooks) so pages rank in Google Search without triggering Scaled Content
  Abuse or thin-content penalties.
---

# ReloTally — Programmatic SEO (pSEO) Blueprint Skill

Use this skill when designing URL architecture, scaling state/city comparison pages, or building automated data-to-page generation pipelines.

## 1. Combined Playbook Strategy
ReloTally layers three proven pSEO playbooks:
1. **Conversions (Interactive Tools):** Pre-configured calculators that solve multi-variable math Google AI Overviews cannot compute interactively.
2. **Locations (`/states/[state]`):** State-level take-home pay, property tax, insurance, and housing cost deep dives.
3. **Comparisons (`/compare/[origin]-vs-[destination]`):** High-intent relocation matchups (e.g., `california-vs-texas`, `new-york-vs-florida`).

## 2. Strict Phased Rollout Gate
- **Phase 1 (Pre-AdSense Approval):**
  - Publish ONLY the **40–50 strongest, highest-intent pages** (Top 20 states + Top 12 comparisons + 3 core tools + 6 deep guides + 7 trust pages).
  - Every page must pass `.agents/skills/adsense-readiness-audit/SKILL.md`.
  - Submit `sitemap.xml` to Google Search Console and verify healthy indexation before applying to AdSense.
- **Phase 2 (Post-AdSense Approval):**
  - Expand remaining 30 states + DC first.
  - Roll out city-to-city comparison pages in controlled batches (**50–100 pages/week**), monitoring GSC "Crawled - currently not indexed" ratio. Pause expansion immediately if unindexed ratio exceeds 25%.

## 3. Anti-Thin-Content Engineering Rules
1. **No Mad-Libs Swapping:** Never generate pages by merely swapping `{STATE_A}` and `{STATE_B}` inside identical paragraphs.
2. **Data-Driven Conditional Sections:** Every dataset record must carry structured flags (e.g., `hasNoIncomeTax`, `hasLocalCityTax`, `hasMandatoryStateDisabilityTax`, `hasHighPropertyTaxWarning`, `hasInsuranceVolatilityWarning`, `homesteadCapRule`) that trigger **distinct analytical sections, warnings, and calculation notes**.
3. **Unique Pre-Computed Comparison Tables:** Render server-side HTML tables showing concrete net monthly savings across multiple income tiers (`$75k`, `$100k`, `$150k`, `$250k`) for both **Renting** and **Buying**, so Googlebot indexes real comparative numbers on every URL.
4. **Hub-and-Spoke Internal Linking (Zero Orphans):**
   - Home (`/`) → State Hub (`/states`), Comparison Hub (`/compare`), Guides Hub (`/guides`), Core Tools
   - Every State page links to its 3–5 top relocation comparison pages + related guides
   - Every Comparison page links back to both State pages + the RSU/No-Income-Tax reality tools
5. **Clean Subfolder URLs & Canonical Control:**
   - Always use subfolders (`/states/texas`, `/compare/california-vs-texas`), never subdomains.
   - Normalize comparison pair slugs alphabetically or by canonical migration direction, and redirect or `noindex` reverse duplicates so `/compare/texas-vs-california` never cannibalizes `/compare/california-vs-texas`.
