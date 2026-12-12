import { currentOrigin } from "@/lib/brand/current";

/** Po Poulet address (the default and only brand): `src/config/brands.ts`. */
export const SITE_URL = "https://popoulet.ca";

/**
 * Absolute URL on the site the visitor is on: the brand picked by the domain (`src/config/brands.ts`), e.g.
 * "/menu" -> "https://popoulet.ca/menu" on popoulet.ca.
 */
export function canonicalUrl(path: string): string {
  const origin = currentOrigin();
  if (path === "/" || path === "") return `${origin}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${origin}${normalized}`;
}
