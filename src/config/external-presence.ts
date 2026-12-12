/**
 * Single customer-facing registry of every external Po Poulet destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

/**
 * Po Poulet marketplace storefronts: NONE confirmed yet (PP-03 in docs/BLOCAGES.md). The popoulet links (Uber Eats,
 * DoorDash, Skip) belong to Po Poulet and must never appear here. Add a channel only when Matt provides the store URL.
 */
export const orderingChannels: OrderingChannelConfig[] = [];

/**
 * Po Poulet external presence: every field is `null` until Matt confirms it. Never reuse Po Poulet's accounts or pages
 * (Facebook, Instagram, TikTok, X, Google, Birdeye, order.online...), and never invent one.
 */
export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: null as string | null,
    skip: null as string | null,
  },
  social: {
    facebook: null as string | null,
    /** Page NDG (id 110497128431808, fiche maître 2026-10-26). */
    facebookNdg: "https://www.facebook.com/110497128431808" as string | null,
    instagram: null as string | null,
    /** @popouletmontreal, created 2026-10-26 (fiche maître). */
    tiktok: "https://www.tiktok.com/@popouletmontreal" as string | null,
    x: null as string | null,
  },
  discovery: {
    /** Google Maps, NDG listing (fiche maître, balayage 2026-11-05). Saint-Léonard has no listing yet. */
    google:
      "https://www.google.com/maps/place/Po+Poulet+Montreal+(Notre+Dame+De+Grace)/@45.4706363,-73.6353467,17z" as
        string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  /** Old Po Poulet identities (Montréal-Nord / Hochelaga) are not Po Poulet's: none kept. */
  legacy: {
    yelpMontrealNord: null as string | null,
    trustindexMontrealNord: null as string | null,
    tripadvisorLegacy: null as string | null,
    tooGoodToGoMontrealNord: null as string | null,
    orderOnlineHochelaga: null as string | null,
    setmoreMontrealNord: null as string | null,
  },
};

/** Brand social profiles safe to publish in structured data (confirmed ones only). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => !!u);
