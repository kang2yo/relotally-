import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { GUIDES_2026 } from "@/data/guides";
import { canonicalUrl } from "@/lib/siteUrl";

export const metadata: Metadata = {
  title: "2026 U.S. Relocation, State Tax & Paycheck Guides",
  description:
    "Factual, data-backed 2026 guides covering cost-of-living math fallacies, 0% income tax homeowner traps, the RSU 22% withholding gap, mid-year relocation checklists, and mandatory payroll taxes.",
  alternates: { canonical: canonicalUrl("/guides") },
};

export default function GuidesHubPage() {
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800">
          <BookOpen className="h-3.5 w-3.5" />
          2026 Factual Relocation Reference Library
        </span>
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Relocation Tax &amp; Paycheck Guides
        </h1>
        <p className="max-w-3xl text-sm text-slate-600 sm:text-base">
          Plain-English breakdowns of the exact statutory rules, hidden
          withholdings, and housing costs that standard relocation calculators
          miss.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        {GUIDES_2026.map((g) => (
          <Link
            key={g.slug}
            href={`/guides/${g.slug}`}
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all hover:border-emerald-300 hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="rounded bg-slate-100 px-2 py-0.5 font-semibold text-slate-700">
                  {g.category}
                </span>
                <span className="text-slate-400">
                  {g.readMinutes} min read &middot; {g.updatedLabel}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold leading-snug text-slate-900 group-hover:text-emerald-800">
                {g.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {g.summary}
              </p>
            </div>

            <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
              Read Guide
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
