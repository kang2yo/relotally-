import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms of Use governing access to ReloTally calculators and reference content.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate-700">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Terms of Use
        </h1>
        <p className="text-xs text-slate-500">Effective Date: December 2026</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing or using ReloTally, you agree to these Terms of Use and
          our Financial &amp; Tax Disclaimer. If you do not agree, please
          discontinue use of the website.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          2. Permitted Use &amp; Intellectual Property
        </h2>
        <p>
          You may use ReloTally&apos;s interactive calculators and reference
          guides for personal, non-commercial planning. Underlying government
          tax tables and statistical benchmarks remain U.S. public-domain data;
          ReloTally&apos;s software code, layout, editorial explanations, and
          brand presentation remain the property of ReloTally. Automated
          scraping or abusive request flooding is prohibited.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          3. &ldquo;As-Is&rdquo; Disclaimer of Warranties
        </h2>
        <p>
          ReloTally is provided on an &ldquo;as-is&rdquo; and
          &ldquo;as-available&rdquo; basis without warranties of any kind,
          either express or implied, including warranties of accuracy, fitness
          for a particular tax or financial purpose, or uninterrupted
          availability.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          4. Changes to Terms
        </h2>
        <p>
          We may update these Terms of Use periodically to reflect annual tax
          law updates, feature additions, or regulatory changes. Continued use of
          the website after updates constitutes acceptance of the revised terms.
        </p>
      </section>
    </div>
  );
}
