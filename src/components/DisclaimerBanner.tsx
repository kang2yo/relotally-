import Link from "next/link";
import { ShieldAlert } from "lucide-react";

export function DisclaimerBanner() {
  return (
    <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
      <div className="flex items-start gap-2.5">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong className="font-semibold">
            Educational Estimate Only — Not Tax, Legal, or Financial Advice:
          </strong>{" "}
          ReloTally calculations run 100% locally in your browser using 2026 IRS
          statutory brackets, state revenue tables, and U.S. Census / BEA public
          benchmarks. Actual tax liability, county property assessments, and
          insurance quotes vary by individual circumstance and ZIP code. Consult
          a licensed CPA or financial advisor before making relocation or tax
          decisions.{" "}
          <Link
            href="/disclaimer"
            className="font-semibold underline hover:text-amber-800"
          >
            Read full disclaimer
          </Link>{" "}
          &middot;{" "}
          <Link
            href="/methodology"
            className="font-semibold underline hover:text-amber-800"
          >
            View methodology
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
