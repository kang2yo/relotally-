export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://relotally.com"
).replace(/\/+$/, "");

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? SITE_URL : `${SITE_URL}${normalized}`;
}
