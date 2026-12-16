---
name: adsense-readiness-audit
description: >-
  Audits ReloTally pages and site structure against Google AdSense Program Policies,
  Spam Policies, E-E-A-T, and Low-Value Content criteria before applying for AdSense
  or shipping new page templates.
---

# ReloTally — Google AdSense Readiness & Content Quality Audit Skill

Use this skill whenever reviewing new page templates, adding Phase 1/Phase 2 content, or preparing to submit (or re-submit) ReloTally to Google AdSense.

## Part 1: Site-Level 7-Dimension AdSense Reviewer Audit (0–100 per dimension)

Score each dimension honestly and output `PASS` (all >= 85, zero critical blockers), `CONDITIONAL PASS`, or `FAIL`:

1. **Content Quality & Originality:**
   - Does each page deliver substantial original utility beyond a bare calculator widget?
   - Minimum threshold for Phase 1 state/comparison pages: **1,000–1,400+ words** of unique, data-backed editorial analysis + interactive tool + custom breakdown tables + unique state/city FAQs.
   - Zero placeholder pages, zero "Coming soon", zero lorem ipsum, zero raw unedited AI boilerplate ("In conclusion, moving to X has both pros and cons...").
2. **Publisher Content Policies:**
   - Zero prohibited content, zero deceptive financial claims or guaranteed return promises.
3. **YMYL & Finance Trust Signals (E-E-A-T):**
   - Clear methodology explaining *how* calculations work (IRS brackets, FICA caps, BEA RPP, HUD FMR, Census property tax).
   - Direct official `.gov` source links cited on every state/comparison page and aggregated on `/data-sources`.
   - Visible `Last Verified` date and `Tax Year` badge on every tool and dataset.
4. **Trust & Transparency Pages (Mandatory):**
   - Linked in global header/footer and returning HTTP 200 with real, non-generic content:
     - `/about`
     - `/methodology`
     - `/data-sources`
     - `/privacy-policy` (including Google AdSense / third-party cookie disclosures)
     - `/terms`
     - `/disclaimer` (explicit non-CPA/non-financial-advice notice)
     - `/contact`
5. **Spam & Scaled Content Abuse Check:**
   - Phase 1 MUST stay focused (~45–50 strongest pages). Never launch thousands of near-duplicate city pairs prior to AdSense approval.
   - Pages must contain **conditional state-specific blocks** (e.g., CA Prop 13 + SDI, TX Homestead + high property tax, FL insurance volatility, NY/NYC local tax) rather than find-and-replace sentences.
6. **Technical Crawlability & UX:**
   - Clean SSR/SSG HTML containing full headings, tables, and prose (not hidden behind client-only loading spinners).
   - Mobile-first responsive layout, zero horizontal overflow, clean H1/H2/H3 hierarchy, fast Core Web Vitals, valid `sitemap.xml`, `robots.txt`, canonical tags, and JSON-LD (`WebApplication`, `Article`, `FAQPage`).
7. **Ad Placement Readiness (Pre- and Post-Approval):**
   - Never place ads inside interactive calculator inputs or disguised as buttons.
   - Reserve explicit layout heights to avoid CLS (Cumulative Layout Shift).
   - Maintain healthy content-to-ad ratio (editorial & interactive utility dominate above the fold).

## Part 2: Page-Level 10-Dimension Low-Value Content Check

Before marking any page template complete, verify all 10 criteria:
1. **Originality** — Unique state/city numerical insights not repeated verbatim across sibling pages.
2. **Information Density** — Concrete numbers, brackets, effective rates, dollar deltas; zero fluff filler.
3. **Topical Focus** — Strictly aligned to the target search query.
4. **E-E-A-T** — Official `.gov` citations + transparent formulas + disclaimer.
5. **Structure** — Scannable H2/H3 sections, summary callout box, comparison tables, FAQs.
6. **Interaction** — Pre-loaded working interactive calculator relevant to that exact URL.
7. **UX** — Clean typography, readable tables on mobile, zero layout jumps.
8. **Crawlability** — Full server-rendered text, unique `<title>` and `<meta description>`, clean canonical URL.
9. **Internal Linking** — Linked from hub pages and cross-linked to 3–5 genuinely related comparisons/guides (zero orphan pages).
10. **Legal Compliance** — Passes `.agents/rules/legal-compliance.md` with zero exceptions.
