import type { Metadata } from "next";
import Link from "next/link";
import { STATES_2026 } from "@/data/states";
import { calculateStateSnapshot } from "@/lib/taxEngine";
import { formatCurrency, formatPercent } from "@/lib/format";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export const metadata: Metadata = {
  title: "2026 No-Income-Tax States Reality Index: Income vs. Property Tax & Insurance",
  description:
    "Data-driven 2026 comparison of no-income-tax states (Texas, Florida, Washington, Nevada, Tennessee) vs. low-rate and high-tax states, factoring in property taxes and homeowners insurance.",
};

export default function NoIncomeTaxRealityPage() {
  // Compare all 20 tracked states at a standardized $150,000 Single homeowner buying a $450,000 home
  const rows = STATES_2026.map((state) => {
    const snap = calculateStateSnapshot({
      stateCode: state.code,
      filingStatus: "single",
      baseSalary: 150000,
      annualBonusRsu: 0,
      preTax401k: 15000,
      includeLocalCityTax: false,
      housingMode: "buy",
      customHomePrice: 450000,
      downPaymentPercent: 20,
      mortgageRatePercent: 6.5,
      baselineNonHousingMonthly: 2000,
    });

    const annualStateAndPayroll =
      snap.stateIncomeTax +
      snap.stateSurchargeTax +
      snap.totalMandatoryPayrollTax;
    const annualPropertyTax = snap.monthlyPropertyTax * 12;
    const annualInsurance = snap.monthlyHomeInsurance * 12;
    const annualCombinedBurden =
      annualStateAndPayroll + annualPropertyTax + annualInsurance;

    return {
      state,
      annualStateAndPayroll,
      annualPropertyTax,
      annualInsurance,
      annualCombinedBurden,
    };
  }).sort((a, b) => a.annualCombinedBurden - b.annualCombinedBurden);

  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          2026 Standardized Homeowner Burden Index
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          The &ldquo;0% Income Tax&rdquo; Reality Check (2026)
        </h1>
        <p className="max-w-3xl text-base leading-relaxed text-slate-600">
          State income tax is only one piece of a homeowner&apos;s annual bill.
          Below is a standardized 2026 comparison across 20 major U.S. states
          for a <strong>Single filer earning $150,000 ($15,000 401k)</strong>{" "}
          who owns a <strong>$450,000 home</strong>—summing state income tax,
          mandatory state payroll taxes, Census ACS effective property taxes,
          and state homeowners insurance benchmarks.
        </p>
      </section>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
              <th className="px-4 py-3">Rank</th>
              <th className="px-4 py-3">State</th>
              <th className="px-4 py-3 text-right">State Income + Payroll</th>
              <th className="px-4 py-3 text-right">
                Prop. Tax ($450k Home)
              </th>
              <th className="px-4 py-3 text-right">Home Insurance Avg.</th>
              <th className="px-4 py-3 text-right">Combined Annual Cost</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 tabular-nums">
            {rows.map((r, idx) => (
              <tr
                key={r.state.code}
                className={
                  r.state.flags.noIncomeTax
                    ? "bg-emerald-50/30 hover:bg-emerald-50/60"
                    : "hover:bg-slate-50/70"
                }
              >
                <td className="px-4 py-3 font-semibold text-slate-500">
                  #{idx + 1}
                </td>
                <td className="px-4 py-3 font-semibold text-slate-900">
                  {r.state.name}{" "}
                  {r.state.flags.noIncomeTax && (
                    <span className="ml-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-bold text-emerald-800">
                      0% INCOME TAX
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-right text-slate-700">
                  {formatCurrency(r.annualStateAndPayroll)}
                </td>
                <td className="px-4 py-3 text-right text-slate-700">
                  {formatCurrency(r.annualPropertyTax)}{" "}
                  <span className="text-xs text-slate-400">
                    ({formatPercent(r.state.effectivePropertyTaxRate, 2)})
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-slate-700">
                  {formatCurrency(r.annualInsurance)}
                </td>
                <td className="px-4 py-3 text-right font-bold text-slate-950">
                  {formatCurrency(r.annualCombinedBurden)}/yr
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Key Insight: Nevada &amp; Tennessee vs. Texas &amp; Florida
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Not all no-income-tax states are equal for homeowners. Nevada (~0.44%
            effective property tax, ~$1,550 insurance) and Tennessee (~0.60%
            property tax, ~$1,950 insurance) preserve almost all of the 0%
            income-tax advantage. By contrast, Texas (~1.40% effective property
            tax + ~$5,100 insurance) and Florida (~$6,800+ hurricane-exposed
            insurance) generate over $10,000/year in homeowner carrying costs—
            meaning low-flat-tax states like <strong>Arizona (2.5%)</strong> can
            actually beat Texas and Florida for many middle- and upper-middle-income
            homeowners.
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            Want to Test Your Own Salary &amp; Home Price?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            As income rises above $250,000–$400,000+, 0% state income tax
            increasingly outweighs fixed insurance and property tax differentials
            because income tax scales indefinitely with earnings while housing
            costs are tied to your chosen property.{" "}
            <Link
              href="/"
              className="font-semibold text-emerald-700 hover:underline"
            >
              Run your exact numbers in the ReloTally Relocation Calculator
              &rarr;
            </Link>
          </p>
        </article>
      </section>

      <DisclaimerBanner />
    </div>
  );
}
