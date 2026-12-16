import type { Metadata } from "next";
import { Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Data Corrections",
  description:
    "Contact ReloTally to report a state tax bracket update, local payroll tax change, or data correction.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-8 text-sm leading-relaxed text-slate-700">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Contact &amp; Data Corrections
        </h1>
        <p className="text-base text-slate-600">
          Spotted a newly enacted state tax change, local payroll rate update,
          or benchmark discrepancy? Let us know so we can verify against the
          official agency release and update our dataset.
        </p>
      </header>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Mail className="h-5 w-5" />
          </span>
          <div className="space-y-2">
            <h2 className="text-base font-bold text-slate-900">
              Editorial &amp; Data Verification Desk
            </h2>
            <p className="text-slate-600">
              For statutory tax rate updates, data source inquiries, privacy
              requests, or general feedback, please email:
            </p>
            <p className="font-mono text-sm font-semibold text-emerald-800">
              contact@relotally.com
            </p>
            <p className="text-xs text-slate-500">
              Please include a link to the official state revenue bulletin or
              government dataset when reporting a rate correction. Note: We
              cannot provide individual tax, legal, or financial advice via
              email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
