import type { MetadataRoute } from "next";
import { STATES_2026 } from "@/data/states";
import { COMPARISONS_2026 } from "@/data/comparisons";
import { GUIDES_2026 } from "@/data/guides";
import { SITE_URL } from "@/lib/siteUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-16");

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified, changeFrequency: "weekly", priority: 1.0 },
    {
      url: `${SITE_URL}/states`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/compare`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guides`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    {
      url: `${SITE_URL}/rsu-tax-gap-calculator`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/no-income-tax-states-reality`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const stateRoutes: MetadataRoute.Sitemap = STATES_2026.map((s) => ({
    url: `${SITE_URL}/states/${s.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const comparisonRoutes: MetadataRoute.Sitemap = COMPARISONS_2026.map((c) => ({
    url: `${SITE_URL}/compare/${c.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const guideRoutes: MetadataRoute.Sitemap = GUIDES_2026.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const trustRoutes: MetadataRoute.Sitemap = [
    "/about",
    "/methodology",
    "/data-sources",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/contact",
  ].map((p) => ({
    url: `${SITE_URL}${p}`,
    lastModified,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [
    ...coreRoutes,
    ...stateRoutes,
    ...comparisonRoutes,
    ...guideRoutes,
    ...trustRoutes,
  ];
}
