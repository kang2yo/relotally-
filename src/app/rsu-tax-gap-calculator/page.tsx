import type { Metadata } from "next";
import { RsuGapCalculator } from "@/components/RsuGapCalculator";
import { canonicalUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "2026 RSU & Bonus 22% Federal Withholding Gap Calculator",
  description:
    "Calculate your 2026 federal tax under-withholding shortfall when employers withhold the default 22% supplemental rate on vesting RSUs or bonuses, plus exact state and mandatory payroll taxes.",
  alternates: { canonical: canonicalUrl("/rsu-tax-gap-calculator") },
};

export default function RsuTaxGapPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <span className="inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-800">
          2026 IRS Pub. 15 Supplemental Wage Rules
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          2026 RSU &amp; Bonus 22% Withholding Gap Calculator
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          When Restricted Stock Units (RSUs) vest or annual bonuses pay out,
          most U.S. payroll systems default to the IRS flat{" "}
          <strong>22% federal supplemental withholding rate</strong> (up to $1
          million). If your total taxable income pushes you into the 24%, 32%,
          35%, or 37% bracket, default withholding can leave a substantial
          year-end tax shortfall.
        </p>
      </section>

      <RsuGapCalculator />

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Why the 22% Default Fails High Earners
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            For Tax Year 2026 (IRS Revenue Procedure 2025-32), a Single filer
            enters the 32% federal tax bracket above $201,775 in taxable income
            and the 35% bracket above $256,225. If your employer sells shares to
            cover only 22% federally, every $100,000 of vesting RSU stock taxed
            at 32%–35% creates a $10,000 to $13,000 federal under-withholding
            gap—before accounting for state taxes or California&apos;s uncapped
            1.3% SDI payroll tax.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            How Taxpayers Manage Underpayment Risk (IRS Safe Harbor)
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            To avoid IRS underpayment penalties, taxpayers generally rely on one
            of three documented approaches: (1) increasing supplemental
            withholding elections through their brokerage/payroll portal if
            offered, (2) adding extra dollar withholding via Form W-4 Line 4(c),
            or (3) making quarterly estimated tax payments (Form 1040-ES) to
            satisfy the federal Safe Harbor rule (100% of prior-year tax, or
            110% if prior-year AGI exceeded $150,000). Always confirm your
            specific strategy with a licensed CPA.
          </p>
        </article>
      </section>
    </div>
  );
}
