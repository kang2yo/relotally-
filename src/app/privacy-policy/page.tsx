import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ReloTally Privacy Policy: 100% browser-local financial calculations with zero storage of user salary or tax inputs, plus transparent advertising cookie disclosures.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 text-sm leading-relaxed text-slate-700">
      <header className="space-y-2 border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
          Privacy Policy
        </h1>
        <p className="text-xs text-slate-500">Last Updated: December 2026</p>
      </header>

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          1. Zero Collection of Calculator Financial Inputs
        </h2>
        <p>
          ReloTally is engineered to protect your financial privacy. Every
          figure you enter into our calculators—including salary, RSU/bonus
          amounts, 401(k) contributions, filing status, rent, and home prices—is
          processed <strong>100% locally inside your web browser</strong>. We do
          not transmit, log, store, or sell your financial inputs on any server
          or database.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          2. Server Logs &amp; Aggregate Analytics (Google Analytics 4)
        </h2>
        <p>
          Like standard websites, our hosting provider may automatically process
          basic technical request metadata (such as anonymized IP address,
          browser type, referring URL, and page timestamps) strictly for
          security, abuse prevention, and aggregate performance monitoring.
        </p>
        <p>
          ReloTally also uses <strong>Google Analytics 4 (GA4)</strong> to
          understand aggregate site traffic—such as which state guides and
          relocation comparisons visitors find most useful. We configure
          analytics with IP anonymization and never transmit your personal
          salary, RSU, 401(k), or housing calculator inputs to Google Analytics.
          You can opt out at any time using the{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline"
          >
            Google Analytics Opt-out Browser Add-on
          </a>
          .
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          3. Third-Party Advertising &amp; Cookies (Google AdSense)
        </h2>
        <p>
          ReloTally may display advertisements served by third-party advertising
          partners, including Google AdSense. Third-party vendors, including
          Google, use cookies to serve ads based on a user&apos;s prior visits
          to this website or other websites. Google&apos;s use of advertising
          cookies enables it and its partners to serve ads to users based on
          their visit to this site and/or other sites on the Internet.
        </p>
        <p>
          You may opt out of personalized advertising at any time by visiting{" "}
          <a
            href="https://www.google.com/settings/ads"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline"
          >
            Google Ads Settings
          </a>{" "}
          or{" "}
          <a
            href="https://www.aboutads.info/choices/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-emerald-700 underline"
          >
            aboutads.info
          </a>
          . Visitors in the EEA, UK, and applicable U.S. jurisdictions (such as
          California under CCPA/CPRA) may manage cookie preferences directly via
          our consent controls.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          4. External Links
        </h2>
        <p>
          Our pages link to official government agencies (e.g., IRS.gov,
          Census.gov, BEA.gov, and state tax departments) for verification. We
          are not responsible for the privacy practices of external websites.
        </p>

        <h2 className="text-lg font-bold text-slate-900">
          5. Contact Regarding Privacy
        </h2>
        <p>
          If you have any privacy questions or requests, please reach out via
          our Contact page.
        </p>
      </section>
    </div>
  );
}
