import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { STATES_2026, getStateBySlug } from "@/data/states";
import { getComparisonsForState } from "@/data/comparisons";
import { GUIDES_2026 } from "@/data/guides";
import { calculateStateSnapshot } from "@/lib/taxEngine";
import { formatCurrency, formatPercent } from "@/lib/format";
import { canonicalUrl } from "@/lib/siteUrl";
import { RelocationCalculator } from "@/components/RelocationCalculator";

export function generateStaticParams() {
  return STATES_2026.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const state = getStateBySlug(slug);
  if (!state) return {};

  return {
    title: `${state.name} 2026 Tax, Take-Home Pay & Relocation Cost Guide`,
    description: `2026 ${state.name} income tax, effective property tax (${formatPercent(state.effectivePropertyTaxRate, 2)}), average homeowners insurance (${formatCurrency(state.avgHomeInsuranceAnnual)}/yr), and true monthly net savings calculator.`,
    alternates: { canonical: canonicalUrl(`/states/${state.slug}`) },
  };
}

const INCOME_TIERS = [75000, 100000, 150000, 250000];

export default async function StateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const state = getStateBySlug(slug);
  if (!state) notFound();

  const defaultCounterpart =
    state.code === "TX" ? "CA" : state.code === "FL" ? "NY" : "TX";

  const tierRows = INCOME_TIERS.map((salary) => {
    const preTax401k = Math.min(24500, Math.round(salary * 0.1));
    const rentSnap = calculateStateSnapshot({
      stateCode: state.code,
      filingStatus: "single",
      baseSalary: salary,
      annualBonusRsu: 0,
      preTax401k,
      includeLocalCityTax: false,
      housingMode: "rent",
      downPaymentPercent: 20,
      mortgageRatePercent: 6.5,
      baselineNonHousingMonthly: 2000,
    });
    const buySnap = calculateStateSnapshot({
      stateCode: state.code,
      filingStatus: "single",
      baseSalary: salary,
      annualBonusRsu: 0,
      preTax401k,
      includeLocalCityTax: false,
      housingMode: "buy",
      downPaymentPercent: 20,
      mortgageRatePercent: 6.5,
      baselineNonHousingMonthly: 2000,
    });

    return {
      salary,
      preTax401k,
      stateAndPayrollTax:
        rentSnap.stateIncomeTax +
        rentSnap.stateSurchargeTax +
        rentSnap.totalMandatoryPayrollTax,
      effectiveTotalTaxRate: rentSnap.effectiveTotalTaxRate,
      monthlyTakeHome: rentSnap.monthlyTakeHomeCash,
      rentSurplus: rentSnap.monthlyCashSurplus,
      buySurplus: buySnap.monthlyCashSurplus,
    };
  });

  const relatedComparisons = getComparisonsForState(state.code);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: state.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: canonicalUrl("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: "States",
        item: canonicalUrl("/states"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: state.name,
        item: canonicalUrl(`/states/${state.slug}`),
      },
    ],
  };

  const taxLabel =
    state.taxType === "none"
      ? "0% Income Tax"
      : state.taxType === "flat" && state.flatRate
        ? `${formatPercent(state.flatRate, 2)} Flat Tax`
        : "Progressive Brackets";

  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Breadcrumb + Header */}
      <header className="space-y-4">
        <nav className="text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-emerald-700">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/states" className="hover:text-emerald-700">
            States
          </Link>{" "}
          / <span className="font-semibold text-slate-800">{state.name}</span>
        </nav>

        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
            <ShieldCheck className="h-3.5 w-3.5" />
            Verified Tax Year {state.taxYear} &middot; {state.majorMetroLabel}
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
            {state.name} ({state.code}) 2026 Tax &amp; Relocation Reality
          </h1>
          <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {state.taxSummary}
          </p>
        </div>

        {/* 4 Scannable Stat Pills */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
            <p className="text-[11px] font-semibold uppercase text-slate-500">
              Income Tax (2026)
            </p>
            <p className="mt-1 text-base font-extrabold text-slate-900">
              {taxLabel}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
            <p className="text-[11px] font-semibold uppercase text-slate-500">
              Eff. Property Tax
            </p>
            <p className="mt-1 text-base font-extrabold tabular-nums text-slate-900">
              {formatPercent(state.effectivePropertyTaxRate, 2)}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
            <p className="text-[11px] font-semibold uppercase text-slate-500">
              Avg. Home Insurance
            </p>
            <p className="mt-1 text-base font-extrabold tabular-nums text-slate-900">
              {formatCurrency(state.avgHomeInsuranceAnnual)}/yr
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-xs">
            <p className="text-[11px] font-semibold uppercase text-slate-500">
              BEA Price Parity
            </p>
            <p className="mt-1 text-base font-extrabold tabular-nums text-slate-900">
              {state.beaRppIndex}{" "}
              <span className="text-xs font-normal text-slate-400">
                (U.S.=100)
              </span>
            </p>
          </div>
        </div>
      </header>

      {/* Pre-loaded Interactive Calculator */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">
          Compare Moving To or From {state.name} Live
        </h2>
        <RelocationCalculator
          initialOriginCode={defaultCounterpart}
          initialDestinationCode={state.code}
        />
      </section>

      {/* 4-Income-Tier Server-Rendered Table */}
      <section className="space-y-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            2026 {state.name} Take-Home Pay &amp; Net Surplus by Salary (Single)
          </h2>
          <p className="text-sm text-slate-600">
            Modeled with 10% pre-tax 401(k) (capped at $24,500), Census ACS
            median rent ({formatCurrency(state.medianGrossRentMonthly)}/mo) vs.
            median home value ({formatCurrency(state.medianHomeValue)}, 20% down
            at 6.5%), and BEA RPP ({state.beaRppIndex}).
          </p>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <th className="px-4 py-3">Annual Salary</th>
                <th className="px-4 py-3 text-right">
                  {state.code} State + Payroll Tax
                </th>
                <th className="px-4 py-3 text-right">Eff. All-Tax Rate</th>
                <th className="px-4 py-3 text-right">Monthly Take-Home</th>
                <th className="px-4 py-3 text-right">Surplus (Renting)</th>
                <th className="px-4 py-3 text-right">Surplus (Buying)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {tierRows.map((row) => (
                <tr key={row.salary} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {formatCurrency(row.salary)}
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">
                    {formatCurrency(row.stateAndPayrollTax)}/yr
                  </td>
                  <td className="px-4 py-3 text-right text-slate-700">
                    {formatPercent(row.effectiveTotalTaxRate)}
                  </td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900">
                    {formatCurrency(row.monthlyTakeHome)}/mo
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-bold ${
                      row.rentSurplus >= 0
                        ? "text-emerald-700"
                        : "text-rose-700"
                    }`}
                  >
                    {formatCurrency(row.rentSurplus)}/mo
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-bold ${
                      row.buySurplus >= 0 ? "text-emerald-700" : "text-rose-700"
                    }`}
                  >
                    {formatCurrency(row.buySurplus)}/mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Conditional State-Specific Analytical Cards */}
      <section className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="text-base font-bold text-slate-900">
            Housing, Property Tax &amp; Insurance Reality
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {state.housingAndInsuranceReality}
          </p>
          <p className="mt-3 rounded-lg bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
            <strong>Homestead / Assessment Rule:</strong>{" "}
            {state.homesteadOrCapRule}
          </p>
        </article>

        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <AlertTriangle className="h-4 w-4 text-amber-600" />
            Key {state.name} Relocation Watchouts
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
            {state.relocationWatchouts.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          {state.mandatoryPayrollTaxes.length > 0 && (
            <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50/70 p-3 text-xs text-amber-950">
              <p className="font-bold">Mandatory Employee Payroll Taxes (2026):</p>
              {state.mandatoryPayrollTaxes.map((pt) => (
                <p key={pt.name} className="mt-1">
                  <strong>{pt.name}:</strong> {pt.note}
                </p>
              ))}
            </div>
          )}

          <div className="mt-4 border-t border-slate-100 pt-3 text-xs">
            <span className="text-slate-500">Official Tax Authority: </span>
            <a
              href={state.officialTaxAgencyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-700 underline"
            >
              {state.officialTaxAgencyName}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </article>
      </section>

      {/* FAQs + Hub-and-Spoke Related Links */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          <h2 className="text-lg font-bold text-slate-900">
            {state.name} Relocation FAQs
          </h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-xs">
            {state.faqs.map((faq) => (
              <details key={faq.question} className="group p-4" open>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-semibold text-slate-900">
                  <span>{faq.question}</span>
                  <span className="text-slate-400 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          <h2 className="text-lg font-bold text-slate-900">
            Related Comparisons &amp; Guides
          </h2>
          <div className="space-y-2">
            {relatedComparisons.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-800 hover:border-emerald-300 hover:bg-emerald-50/40"
              >
                <span>{c.shortTitle}</span>
                <ArrowRight className="h-4 w-4 text-emerald-700" />
              </Link>
            ))}
            <Link
              href={`/guides/${GUIDES_2026[1].slug}`}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-800"
            >
              <span>Guide: {GUIDES_2026[1].shortTitle}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
