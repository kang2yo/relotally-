import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial, Tax & Legal Disclaimer",
  description:
    "Important legal disclaimer governing educational tax, property tax, insurance, and relocation estimates published on ReloTally.",
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate-700">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Financial, Tax &amp; Legal Disclaimer
        </h1>
        <p className="text-xs text-slate-500">Effective Date: December 2026</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          1. Informational &amp; Educational Purposes Only
        </h2>
        <p>
          All calculators, tables, comparisons, and articles published on
          ReloTally are provided strictly for general educational and
          informational purposes. Nothing on this website constitutes—or should
          be relied upon as—professional tax advice, legal advice, accounting
          advice, mortgage lending advice, insurance underwriting, or investment
          advice.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          2. No Professional Relationship
        </h2>
        <p>
          Using ReloTally does not create a CPA-client, attorney-client,
          fiduciary, or advisory relationship. Tax statutes, local county
          assessments, homestead exemptions, reciprocal state tax agreements,
          and insurance underwriting criteria vary widely by individual
          circumstance and change frequently. Before making relocation, tax
          withholding, real estate, or retirement decisions, always consult a
          licensed Certified Public Accountant (CPA), tax attorney, or qualified
          financial advisor.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          3. Estimate Limitations &amp; Accuracy
        </h2>
        <p>
          While ReloTally makes good-faith efforts to keep statutory brackets
          and public government benchmarks accurate for Tax Year 2026, estimates
          simplify complex tax provisions (such as itemized deductions, SALT cap
          phaseouts, AMT, NIIT, multi-state apportionment, child tax credits,
          local school-district levies, Mello-Roos assessments, HOA fees, and
          address-specific hazard insurance quotes). All outputs are
          illustrative projections only and carry no warranty of completeness or
          exactness.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          4. Limitation of Liability
        </h2>
        <p>
          Under no circumstances shall ReloTally or its operators be liable for
          any direct, indirect, incidental, or consequential financial loss, tax
          penalty, or damages arising out of your use of or reliance on any
          calculator estimate or reference content provided on this site.
        </p>
      </section>
    </div>
  );
}
