import type { MetadataRoute } from "next";

const BASE_URL = "https://relotally.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/rsu-tax-gap-calculator",
    "/no-income-tax-states-reality",
    "/about",
    "/methodology",
    "/data-sources",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/contact",
  ];

  const lastModified = new Date("2026-12-16");

  return staticRoutes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.includes("calculator") || route.includes("reality") ? 0.9 : 0.6,
  }));
}
