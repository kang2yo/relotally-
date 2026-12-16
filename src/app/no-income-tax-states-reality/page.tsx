import type { Metadata } from "next";
import Link from "next/link";
import { STATES_2026 } from "@/data/states";
import { calculateStateSnapshot } from "@/lib/taxEngine";
import { formatCurrency, formatPercent } from "@/lib/format";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";
import { canonicalUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "2026 No-Income-Tax States Reality Index: Visual Homeowner Burden Chart",
  description:
    "Visual 2026 ranking of 20 U.S. states comparing state income tax, effective property tax, and homeowners insurance on a standardized $150k income and $450k home.",
  alternates: { canonical: canonicalUrl("/no-income-tax-states-reality") },
};

export default function NoIncomeTaxRealityPage() {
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

  const maxBurden = Math.max(...rows.map((r) => r.annualCombinedBurden), 1);

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          2026 Visual Homeowner Burden Index
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          The &ldquo;0% Income Tax&rdquo; Reality Chart (2026)
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
          Standardized for a <strong>$150k Single homeowner ($450k home)</strong>
          : see how property tax and insurance stack up against state income tax
          across 20 major states.
        </p>
      </section>

      {/* Visual Stacked Bar Chart Ranking */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <h2 className="text-sm font-bold text-slate-900">
            Total Annual State Burden (Lowest to Highest)
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-slate-700" />
              State Income + Payroll
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-amber-500" />
              Property Tax ($450k)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-xs bg-rose-500" />
              Home Insurance
            </span>
          </div>
        </div>

        <div className="space-y-3">
          {rows.map((r, idx) => {
            const wIncome = (r.annualStateAndPayroll / maxBurden) * 100;
            const wProp = (r.annualPropertyTax / maxBurden) * 100;
            const wIns = (r.annualInsurance / maxBurden) * 100;

            return (
              <div
                key={r.state.code}
                className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[185px_1fr_92px]"
              >
                <div className="flex items-center gap-2 text-sm">
                  <span className="w-6 text-xs font-bold text-slate-400 tabular-nums">
                    #{idx + 1}
                  </span>
                  <span className="font-bold text-slate-900">
                    {r.state.name}
                  </span>
                  {r.state.flags.noIncomeTax && (
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-800">
                      0%
                    </span>
                  )}
                </div>

                <div className="flex h-6 w-full overflow-hidden rounded-md bg-slate-100">
                  {wIncome > 0 && (
                    <div
                      style={{ width: `${wIncome}%` }}
                      title={`State Income + Payroll: ${formatCurrency(r.annualStateAndPayroll)}`}
                      className="bg-slate-700"
                    />
                  )}
                  <div
                    style={{ width: `${wProp}%` }}
                    title={`Property Tax (${formatPercent(r.state.effectivePropertyTaxRate, 2)}): ${formatCurrency(r.annualPropertyTax)}`}
                    className="bg-amber-500"
                  />
                  <div
                    style={{ width: `${wIns}%` }}
                    title={`Home Insurance Avg: ${formatCurrency(r.annualInsurance)}`}
                    className="bg-rose-500"
                  />
                </div>

                <div className="text-right text-sm font-extrabold tabular-nums text-slate-900">
                  {formatCurrency(r.annualCombinedBurden)}
                  <span className="text-xs font-normal text-slate-400">/yr</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3 Punchy Takeaways */}
      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5">
          <p className="text-xs font-bold uppercase text-emerald-800">
            Best 0% Tax Balance
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-900">
            Nevada &amp; Tennessee
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Low property taxes (0.44%–0.60%) and modest insurance (~$1,550–$1,950)
            preserve almost the entire 0% income tax advantage.
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5">
          <p className="text-xs font-bold uppercase text-amber-800">
            Biggest Surprise Winner
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-900">
            Arizona (2.5% Flat)
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Despite a 2.5% income tax, Arizona&apos;s 0.45% property tax and ~$1,950
            insurance beat both Texas and Florida at $150k / $450k home.
          </p>
        </div>

        <div className="rounded-2xl border border-rose-200 bg-rose-50/40 p-5">
          <p className="text-xs font-bold uppercase text-rose-800">
            TX &amp; FL Homeowner Reality
          </p>
          <p className="mt-1 text-lg font-extrabold text-slate-900">
            $10k–$11k+/yr Carrying Cost
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
            Texas property taxes + hail insurance and Florida hurricane insurance
            narrow the gap unless your household income exceeds $200k+.{" "}
            <Link href="/" className="font-bold text-emerald-700 underline">
              Test your own numbers &rarr;
            </Link>
          </p>
        </div>
      </section>

      <DisclaimerBanner />
    </div>
  );
}
