import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Building2, Home, ShieldCheck } from "lucide-react";
import { COMPARISONS_2026, getComparisonBySlug } from "@/data/comparisons";
import { getStateByCode } from "@/data/states";
import { compareRelocation } from "@/lib/taxEngine";
import { formatCurrency, formatSignedCurrency } from "@/lib/format";
import { canonicalUrl } from "@/lib/siteUrl";
import { RelocationCalculator } from "@/components/RelocationCalculator";

export function generateStaticParams() {
  return COMPARISONS_2026.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const matchup = getComparisonBySlug(slug);
  if (!matchup) return {};

  return {
    title: matchup.title,
    description: matchup.headlineInsight,
    alternates: { canonical: canonicalUrl(`/compare/${matchup.slug}`) },
  };
}

const TIERS = [75000, 100000, 150000, 250000];

export default async function ComparisonDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const matchup = getComparisonBySlug(slug);
  if (!matchup) notFound();

  const origin = getStateByCode(matchup.originCode);
  const dest = getStateByCode(matchup.destCode);

  const tierRows = TIERS.map((salary) => {
    const preTax401k = Math.min(24500, Math.round(salary * 0.1));
    const base = {
      filingStatus: "single" as const,
      baseSalary: salary,
      annualBonusRsu: 0,
      preTax401k,
      downPaymentPercent: 20,
      mortgageRatePercent: 6.5,
      baselineNonHousingMonthly: 2000,
    };

    const rent = compareRelocation(
      {
        ...base,
        stateCode: origin.code,
        includeLocalCityTax: Boolean(matchup.includeOriginNyc),
        housingMode: "rent",
      },
      { ...base, stateCode: dest.code, includeLocalCityTax: false, housingMode: "rent" },
    );

    const buy = compareRelocation(
      {
        ...base,
        stateCode: origin.code,
        includeLocalCityTax: Boolean(matchup.includeOriginNyc),
        housingMode: "buy",
      },
      { ...base, stateCode: dest.code, includeLocalCityTax: false, housingMode: "buy" },
    );

    return {
      salary,
      annualTaxSavings: rent.annualTaxSavings,
      rentDelta: rent.monthlyCashSurplusDelta,
      buyDelta: buy.monthlyCashSurplusDelta,
      hiddenHomeDelta: buy.monthlyHiddenHomeCostSavings,
    };
  });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: matchup.faqs.map((f) => ({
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
        name: "Compare",
        item: canonicalUrl("/compare"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: matchup.shortTitle,
        item: canonicalUrl(`/compare/${matchup.slug}`),
      },
    ],
  };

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

      <header className="space-y-3">
        <nav className="text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-emerald-700">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/compare" className="hover:text-emerald-700">
            Compare
          </Link>{" "}
          /{" "}
          <span className="font-semibold text-slate-800">
            {matchup.shortTitle}
          </span>
        </nav>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <ShieldCheck className="h-3.5 w-3.5" />
          2026 Side-by-Side Relocation Analysis
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          {matchup.title}
        </h1>
        <p className="max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {matchup.headlineInsight}
        </p>
      </header>

      {/* Pre-loaded Live Calculator */}
      <RelocationCalculator
        initialOriginCode={origin.code}
        initialDestinationCode={dest.code}
        initialOriginNycTax={Boolean(matchup.includeOriginNyc)}
      />

      {/* Rent vs. Buy Takeaway Cards */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-emerald-800">
            <Building2 className="h-4 w-4" />
            If You Rent in {dest.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {matchup.renterTakeaway}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-amber-800">
            <Home className="h-4 w-4" />
            If You Buy in {dest.name}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            {matchup.buyerTakeaway}
          </p>
        </div>
      </section>

      {/* 4-Income-Tier Comparison Table */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">
          {origin.name} &rarr; {dest.name} Net Savings by Salary Tier (2026)
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-500">
                <th className="px-4 py-3">Salary (Single)</th>
                <th className="px-4 py-3 text-right">Annual Tax Savings</th>
                <th className="px-4 py-3 text-right">Renting Delta</th>
                <th className="px-4 py-3 text-right">Buying Delta</th>
                <th className="px-4 py-3 text-right">PropTax + Ins. Delta</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 tabular-nums">
              {tierRows.map((row) => (
                <tr key={row.salary} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-bold text-slate-900">
                    {formatCurrency(row.salary)}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      row.annualTaxSavings >= 0
                        ? "text-emerald-700"
                        : "text-rose-700"
                    }`}
                  >
                    {formatSignedCurrency(row.annualTaxSavings)}/yr
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">
                    {formatSignedCurrency(row.rentDelta)}/mo
                  </td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900">
                    {formatSignedCurrency(row.buyDelta)}/mo
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      row.hiddenHomeDelta >= 0
                        ? "text-emerald-700"
                        : "text-rose-700"
                    }`}
                  >
                    {formatSignedCurrency(row.hiddenHomeDelta)}/mo
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Key Factual Differences + State Deep-Dive Links */}
      <section className="grid gap-6 lg:grid-cols-12">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs lg:col-span-7">
          <h2 className="text-base font-bold text-slate-900">
            Key Statutory &amp; Cost Differences
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
            {matchup.keyDifferences.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
            <h3 className="text-sm font-bold text-slate-900">FAQs</h3>
            {matchup.faqs.map((faq) => (
              <details key={faq.question} className="rounded-lg bg-slate-50 p-3" open>
                <summary className="cursor-pointer text-xs font-bold text-slate-900">
                  {faq.question}
                </summary>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </article>

        <aside className="space-y-3 lg:col-span-5">
          <h2 className="text-base font-bold text-slate-900">
            Explore Individual State Guides
          </h2>
          <Link
            href={`/states/${origin.slug}`}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-sm font-bold text-slate-900 hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <span>2026 {origin.name} Tax &amp; Cost Guide</span>
            <ArrowRight className="h-4 w-4 text-emerald-700" />
          </Link>
          <Link
            href={`/states/${dest.slug}`}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 text-sm font-bold text-slate-900 hover:border-emerald-300 hover:bg-emerald-50/40"
          >
            <span>2026 {dest.name} Tax &amp; Cost Guide</span>
            <ArrowRight className="h-4 w-4 text-emerald-700" />
          </Link>
          <Link
            href="/no-income-tax-states-reality"
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs font-semibold text-slate-700 hover:border-emerald-300 hover:text-emerald-800"
          >
            <span>View 20-State Visual Homeowner Burden Chart</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </aside>
      </section>
    </div>
  );
}
