/**
 * Editorial directory of every place Po Poulet can be found online.
 *
 * Strictly derived from `external-presence.ts` and `locations.ts` — no URL,
 * rating or review text is invented here. Records tied to the old
 * Montréal-Nord / Léger identity are marked `status: "legacy"` and must never
 * be presented as current NDG truth.
 */

import { externalPresence } from "@/config/external-presence";
import { pppBusiness } from "@/config/business";
import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";

export type PresenceCategory = "social" | "review" | "directory" | "ordering" | "legacy";
export type PresenceStatus = "active" | "legacy" | "unverified";
export type PresenceIconKey =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "google"
  | "yelp"
  | "tripadvisor"
  | "birdeye"
  | "resto-en-ligne"
  | "trustindex"
  | "too-good-to-go"
  | "order-online"
  | "setmore"
  | "linktree"
  | "uber-eats"
  | "doordash"
  | "skip"
  | "yellow-pages"
  | "cylex"
  | "apple-maps";

export interface PresenceRecord {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  /** "brand" or a `RestaurantLocation.id`. */
  locationScope: "brand" | string;
  status: PresenceStatus;
  blurbEn: string;
  blurbFr: string;
  iconKey: PresenceIconKey;
}

/** Verified Po Poulet records only (Drive: « 00 — FICHE MAÎTRE — Po Poulet », 2026-10-26 to 2026-11-06). */
export const presenceDirectory: PresenceRecord[] = [
  {
    id: "social-facebook-ndg",
    name: "Facebook (NDG)",
    category: "social",
    url: externalPresence.social.facebookNdg,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Po Poulet NDG on Facebook.",
    blurbFr: "Po Poulet NDG sur Facebook.",
    iconKey: "facebook",
  },
  {
    id: "social-tiktok",
    name: "TikTok",
    category: "social",
    url: externalPresence.social.tiktok,
    locationScope: "brand",
    status: "active",
    blurbEn: "Po Poulet on TikTok (@popouletmontreal).",
    blurbFr: "Po Poulet sur TikTok (@popouletmontreal).",
    iconKey: "tiktok",
  },
  {
    id: "review-google-ndg",
    name: "Google Maps (NDG)",
    category: "review",
    url: externalPresence.discovery.google,
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Po Poulet NDG on Google Maps.",
    blurbFr: "Po Poulet NDG sur Google Maps.",
    iconKey: "google",
  },
  {
    id: "review-tripadvisor-sl",
    name: "TripAdvisor (Saint-Léonard)",
    category: "review",
    url: "https://www.tripadvisor.com/Restaurant_Review-g155032-d34761150-Reviews-Po_Poulet_Saint_Leonard-Montreal_Quebec.html",
    locationScope: "loc-saint-leonard",
    status: "active",
    blurbEn: "Po Poulet Saint-Léonard on TripAdvisor.",
    blurbFr: "Po Poulet Saint-Léonard sur TripAdvisor.",
    iconKey: "tripadvisor",
  },
  {
    id: "review-yelp-sl",
    name: "Yelp (Saint-Léonard)",
    category: "review",
    url: "https://www.yelp.ca/biz/po-poulet-montréal-2",
    locationScope: "loc-saint-leonard",
    status: "unverified",
    blurbEn: "Po Poulet Saint-Léonard on Yelp (claimed 2026-11-06, pending moderation).",
    blurbFr: "Po Poulet Saint-Léonard sur Yelp (réclamée le 2026-11-06, en attente de modération).",
    iconKey: "yelp",
  },
  {
    id: "review-yelp-ndg",
    name: "Yelp (NDG)",
    category: "review",
    url: "https://www.yelp.ca/biz/po-poulet-montréal-3",
    locationScope: NDG_LOCATION_ID,
    status: "unverified",
    blurbEn: "Po Poulet NDG on Yelp (claimed 2026-11-06, pending moderation).",
    blurbFr: "Po Poulet NDG sur Yelp (réclamée le 2026-11-06, en attente de modération).",
    iconKey: "yelp",
  },
  {
    id: "directory-yellowpages-sl",
    name: "Yellow Pages (Saint-Léonard)",
    category: "directory",
    url: "https://www.yellowpages.ca/bus/Quebec/Montreal/Po-Poulet-Saint-Leonard/105498607.html",
    locationScope: "loc-saint-leonard",
    status: "active",
    blurbEn: "Po Poulet Saint-Léonard in the Yellow Pages.",
    blurbFr: "Po Poulet Saint-Léonard dans les Pages Jaunes.",
    iconKey: "yellow-pages",
  },
  {
    id: "directory-yellowpages-ndg",
    name: "Yellow Pages (NDG)",
    category: "directory",
    url: "https://www.yellowpages.ca/bus/Quebec/Montreal/Po-Poulet-NDG/104652274.html",
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Po Poulet NDG in the Yellow Pages.",
    blurbFr: "Po Poulet NDG dans les Pages Jaunes.",
    iconKey: "yellow-pages",
  },
  {
    id: "directory-cylex-sl",
    name: "Cylex (Saint-Léonard)",
    category: "directory",
    url: "https://www.cylex-canada.ca/company/po-poulet-25194178.html",
    locationScope: "loc-saint-leonard",
    status: "active",
    blurbEn: "Po Poulet Saint-Léonard on Cylex.",
    blurbFr: "Po Poulet Saint-Léonard sur Cylex.",
    iconKey: "cylex",
  },
  {
    id: "directory-cylex-ndg",
    name: "Cylex (NDG)",
    category: "directory",
    url: "https://www.cylex-canada.ca/company/po-poulet-25194173.html",
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Po Poulet NDG on Cylex.",
    blurbFr: "Po Poulet NDG sur Cylex.",
    iconKey: "cylex",
  },
  {
    id: "directory-apple-maps-ndg",
    name: "Apple Maps (NDG)",
    category: "directory",
    url: "https://maps.apple.com/place?place-id=I21F114CAD126A22F",
    locationScope: NDG_LOCATION_ID,
    status: "active",
    blurbEn: "Po Poulet NDG on Apple Maps.",
    blurbFr: "Po Poulet NDG sur Apple Plans.",
    iconKey: "apple-maps",
  },
];

export function presenceByCategory(category: PresenceCategory) {
  return presenceDirectory.filter((p) => p.category === category);
}

export function activePresence() {
  return presenceDirectory.filter((p) => p.status !== "legacy");
}

export function legacyPresence() {
  return presenceDirectory.filter((p) => p.status === "legacy");
}

/** Records that are current AND actually have a destination to send people to. */
export function livePresence(category?: PresenceCategory) {
  return presenceDirectory.filter(
    (p) => p.status !== "legacy" && !!p.url && (!category || p.category === category),
  );
}

/** Factual counts for the page header — derived, never hardcoded. */
export function presenceCounts() {
  const live = livePresence();
  return {
    total: live.length,
    social: live.filter((p) => p.category === "social").length,
    ordering: live.filter((p) => p.category === "ordering").length,
    reviews: live.filter((p) => p.category === "review" || p.category === "directory").length,
  };
}

/** Short, human location context for a record ("NDG", "Montréal-Nord"…). */
export function presenceLocationLabel(record: PresenceRecord): string | null {
  if (record.locationScope === "brand") return null;
  return restaurantLocations.find((l) => l.id === record.locationScope)?.neighborhood ?? null;
}
