import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { GUIDES_2026, getGuideBySlug } from "@/data/guides";
import { canonicalUrl } from "@/lib/siteUrl";
import { DisclaimerBanner } from "@/components/DisclaimerBanner";

export function generateStaticParams() {
  return GUIDES_2026.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: canonicalUrl(`/guides/${guide.slug}`) },
  };
}

export default async function GuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const otherGuides = GUIDES_2026.filter((g) => g.slug !== guide.slug).slice(
    0,
    3,
  );

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    dateModified: "2026-12-16",
    author: { "@type": "Organization", name: "ReloTally" },
    publisher: { "@type": "Organization", name: "ReloTally" },
    mainEntityOfPage: canonicalUrl(`/guides/${guide.slug}`),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <header className="space-y-3 border-b border-slate-200 pb-6">
        <nav className="text-xs font-medium text-slate-500">
          <Link href="/" className="hover:text-emerald-700">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/guides" className="hover:text-emerald-700">
            Guides
          </Link>{" "}
          / <span className="font-semibold text-slate-800">{guide.category}</span>
        </nav>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <span className="rounded bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-800">
            {guide.category}
          </span>
          <span>{guide.readMinutes} min read</span>
          <span>&middot;</span>
          <span>{guide.updatedLabel}</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          {guide.title}
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          {guide.summary}
        </p>
      </header>

      {/* Scannable Key Takeaways Box */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5">
        <h2 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
          Key Takeaways (30-Second Summary)
        </h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-800">
          {guide.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Article Sections */}
      <article className="space-y-7 text-sm leading-relaxed text-slate-700">
        {guide.sections.map((sec) => (
          <section key={sec.heading} className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">{sec.heading}</h2>
            {sec.body.map((para) => (
              <p key={para}>{para}</p>
            ))}
            {sec.callout && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 text-xs font-medium text-amber-950">
                {sec.callout}
              </div>
            )}
          </section>
        ))}
      </article>

      {/* CTA to Live Tool */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <p className="text-xs font-bold uppercase text-slate-500">
          Test With Your Real Numbers
        </p>
        <Link
          href={guide.relatedToolHref}
          className="mt-1 inline-flex items-center gap-1.5 text-base font-bold text-emerald-700 hover:underline"
        >
          {guide.relatedToolLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* FAQs */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">
          Frequently Asked Questions
        </h2>
        <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
          {guide.faqs.map((faq) => (
            <details key={faq.question} className="p-4" open>
              <summary className="cursor-pointer text-sm font-semibold text-slate-900">
                {faq.question}
              </summary>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* More Guides */}
      <section className="space-y-3 border-t border-slate-200 pt-6">
        <h2 className="text-base font-bold text-slate-900">Related Guides</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {otherGuides.map((g) => (
            <Link
              key={g.slug}
              href={`/guides/${g.slug}`}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-xs font-bold text-slate-800 hover:border-emerald-300 hover:text-emerald-800"
            >
              {g.shortTitle} &rarr;
            </Link>
          ))}
        </div>
      </section>

      <DisclaimerBanner />
    </div>
  );
}
