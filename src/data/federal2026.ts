export type FilingStatus = "single" | "married";

export interface TaxBracket {
  /** Upper bound of taxable income for this bracket (Infinity for top bracket) */
  upTo: number;
  /** Marginal tax rate as a decimal (e.g. 0.22 for 22%) */
  rate: number;
}

/**
 * Official 2026 Federal Tax Parameters
 * Sources:
 * - IRS Revenue Procedure 2025-32 (2026 Inflation Adjustments): https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2026
 * - SSA 2026 Social Security Wage Base: https://www.ssa.gov/oact/cola/cbb.html
 * - IRS 2026 401(k) Contribution Limits: https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-401k-and-profit-sharing-plan-contribution-limits
 */
export const FEDERAL_2026 = {
  taxYear: 2026,
  sourceName: "IRS Revenue Procedure 2025-32 & SSA 2026 Fact Sheet",
  sourceUrl: "https://www.irs.gov/filing/federal-income-tax-rates-and-brackets",
  standardDeduction: {
    single: 16100,
    married: 32200,
  } as Record<FilingStatus, number>,
  brackets: {
    single: [
      { upTo: 12400, rate: 0.1 },
      { upTo: 50400, rate: 0.12 },
      { upTo: 105700, rate: 0.22 },
      { upTo: 201775, rate: 0.24 },
      { upTo: 256225, rate: 0.32 },
      { upTo: 640600, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
    married: [
      { upTo: 24800, rate: 0.1 },
      { upTo: 100800, rate: 0.12 },
      { upTo: 211400, rate: 0.22 },
      { upTo: 403550, rate: 0.24 },
      { upTo: 512450, rate: 0.32 },
      { upTo: 768700, rate: 0.35 },
      { upTo: Infinity, rate: 0.37 },
    ],
  } as Record<FilingStatus, TaxBracket[]>,
  fica: {
    socialSecurityRate: 0.062,
    socialSecurityWageBase: 184500, // SSA Official 2026
    medicareRate: 0.0145,
    additionalMedicareRate: 0.009,
    additionalMedicareThreshold: {
      single: 200000,
      married: 250000,
    } as Record<FilingStatus, number>,
  },
  retirementLimits: {
    employee401kLimit: 24500, // IRS Official 2026
    catchUp50Plus: 8000,
  },
  supplementalWithholding: {
    /** IRS mandatory flat supplemental withholding rate up to $1M (IRS Pub. 15) */
    standardRate: 0.22,
    /** IRS mandatory supplemental withholding rate above $1M */
    overOneMillionRate: 0.37,
    threshold: 1000000,
  },
} as const;
