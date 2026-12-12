// Po Poulet: no merchandising rails yet. The pppmtl file listed PPP's DoorDash "Most Ordered" placements and
// PPP's declared category counts; none of that belongs to Po Poulet, so it was removed. Add real Po Poulet
// placements here only from verified sales data (a "Most Ordered" rail needs real order counts).

/** Items surfaced in a "Most Ordered" rail. Empty until real Po Poulet sales data exists. */
export const mostOrderedItemIds: string[] = [];

/** Items surfaced in a "Featured Items" rail. Empty. */
export const featuredItemIds: string[] = [];

/** Per-category counts declared by an external storefront. None for Po Poulet (the catalogue is the source). */
export const declaredCategoryCounts: Record<string, number> = {};

/** External storefront the catalogue was extracted from. None: the source is master menu v3. */
export const sourceStorefront = {
  name: "Po Poulet — menu maître v3",
  address: "6280 Av Somerled, Montréal, QC",
  storeSlug: "popoulet",
  url: "https://popoulet.ca",
  note: "Catalogue generated from master menu v3 (scripts/build-catalog.py). No third-party storefront is imported.",
} as const;
