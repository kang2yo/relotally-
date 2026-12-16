import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/siteUrl";

const GA_MEASUREMENT_ID = "G-P51D1VKHFN";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default:
      "ReloTally — 2026 U.S. State Relocation & True Monthly Net Savings Calculator",
    template: "%s | ReloTally",
  },
  description:
    "Compare what you actually keep after relocating between U.S. states. Factors in 2026 IRS brackets, state & local payroll taxes (CA SDI, NYC, WA Cares), property tax, homeowners insurance, and RSU 22% withholding gaps.",
  metadataBase: new URL(SITE_URL),
  other: {
    "google-adsense-account": "ca-pub-7781952746043189",
  },
  openGraph: {
    type: "website",
    siteName: "ReloTally",
    title:
      "ReloTally — 2026 U.S. State Relocation & True Monthly Net Savings Calculator",
    description:
      "Don't trust flawed cost-of-living multipliers. Compare true monthly net savings across U.S. states with property tax, homeowners insurance, mandatory payroll taxes, and RSU tax gaps.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7781952746043189"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-slate-50/40 text-slate-900 antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA_MEASUREMENT_ID}', {
              anonymize_ip: true
            });
          `}
        </Script>
        <SiteHeader />
        <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
