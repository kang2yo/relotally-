---
trigger: always_on
description: Zero-lawsuit legal compliance guardrails for ReloTally (Public Domain data, client-side PII zero-storage, mandatory disclaimers, trademark hygiene).
---

# ReloTally — Legal & Compliance Guardrails (Non-Negotiable)

This project must carry **zero legal, copyright, privacy, or unauthorized-advice risk**. Enforce these rules on every code, data, and content change:

## 1. Data Sourcing & Copyright (Public Domain Only)
- **NEVER** scrape, copy, or mirror private/proprietary websites (including Zillow, Redfin, Numbeo, SmartAsset, NerdWallet, BestPlaces, Payscale, Bankrate, or commercial insurance/real-estate aggregators).
- **ONLY** use official US Federal/State Public Domain publications and open government APIs/datasets:
  - **Federal Income Tax, Standard Deduction, FICA:** IRS official Revenue Procedures (`irs.gov`)
  - **State Income Tax & Local Mandatory Payroll Taxes:** State Departments of Revenue official statutory publications
  - **Rent & Housing Benchmarks:** HUD Fair Market Rents (`huduser.gov`) and US Census Bureau ACS (`census.gov`)
  - **Effective Property Tax Rates:** US Census Bureau ACS real estate tax datasets
  - **Regional Price Parities (COL):** US Bureau of Economic Analysis (`bea.gov`)
  - **Homeowners Insurance Benchmarks:** Publicly cited state insurance department / NAIC aggregate summaries with explicit year and attribution
- Every dataset file in `src/data/` MUST record its `sourceName`, `sourceUrl`, and `taxYear` / `dataYear`.

## 2. No Tax, Legal, or Financial Advice (Liability Shield)
- Every interactive calculator and every state/comparison/guide page MUST clearly display an informational disclaimer:
  - *"Estimates are for educational and informational purposes only and do not constitute tax, legal, or financial advice. Tax laws, local assessments, and insurance rates vary by individual circumstance. Consult a licensed CPA, tax attorney, or financial advisor before making relocation or financial decisions."*
- Never use guarantee language ("You will save exactly $X", "Guaranteed tax savings"). Always use clear estimate language ("Estimated monthly difference", "Illustrative projection based on 2026 statutory rates").

## 3. Privacy & Zero Server PII (CCPA / GDPR Hygiene)
- All calculator inputs (salary, RSU, filing status, 401k, home price, rent) MUST be computed **100% client-side in the user's browser**.
- **NEVER** transmit, log, or persist user financial inputs to a backend server, database, or analytics event.
- Maintain clear `/privacy-policy`, `/terms`, `/disclaimer`, `/methodology`, `/data-sources`, `/about`, and `/contact` pages.

## 4. Trademark & Defamation Hygiene
- Never use third-party brand logos, trademarks, or screenshots without permission.
- Never defame specific insurers, cities, counties, or financial firms; present objective statutory/statistical figures with neutral, factual explanations.
