/**
 * Canonical customer-facing business record for the Po Poulet website.
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";

export const pppBusiness = {
  brandName: "Po Poulet",
  locationName: "Notre Dame de Grace",
  shortLocationName: "NDG",
  displayName: "Po Poulet (Notre Dame de Grace)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return "6280 Av. Somerled, Montréal, QC H3X 2B6";
    },
  },

  /** Second address: Saint-Léonard. */
  secondAddress: {
    line1: "5839 Rue Jean-Talon E",
    city: "Montréal",
    province: "QC",
    postalCode: "H1S 1M4",
    country: "Canada",
    get oneLine() {
      return "5839 Rue Jean-Talon E, Montréal, QC H1S 1M4";
    },
  },

  /** One number everywhere (Matt, 2026-12-06): 450-999-4999. */
  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  email: "popoulet.ca@gmail.com" as string | null,

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://popoulet.ca/",

  /** Po Poulet's Google Business Profile is not confirmed yet (PP-05): maps by address only, no invented ids. */
  google: {
    fid: null as string | null,
    ludocid: null as string | null,
    listingUrl: null as string | null,
    reviewsUrl: null as string | null,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Po Poulet, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Po Poulet, 6280 Av. Somerled, Montréal, QC H3X 2B6") +
      "&output=embed",
  },

  /** No rating until a real Google Business Profile is synced. Never reuse Po Poulet's rating. */
  googleProfile: {
    rating: null as number | null,
    reviewCount: null as number | null,
    priceRange: null as string | null,
    lastSyncedAt: null as string | null,
  } satisfies GoogleProfileSnapshot,

  /** Every day 11 h–23 h at both addresses (Matt, 2026-12-06). */
  hours: {
    weekly: {
      monday: [{ opens: "11:00", closes: "23:00" }],
      tuesday: [{ opens: "11:00", closes: "23:00" }],
      wednesday: [{ opens: "11:00", closes: "23:00" }],
      thursday: [{ opens: "11:00", closes: "23:00" }],
      friday: [{ opens: "11:00", closes: "23:00" }],
      saturday: [{ opens: "11:00", closes: "23:00" }],
      sunday: [{ opens: "11:00", closes: "23:00" }],
    },
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** No confirmed Po Poulet social accounts yet: Po Poulet's must never appear here. */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
  },

  legacyExternalMenuUrl: null as string | null,
};

/** Confirmed Po Poulet profiles only. */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

const SCHEMA_DAY: Record<DayKey, string> = {
  monday: "Monday",
  tuesday: "Tuesday",
  wednesday: "Wednesday",
  thursday: "Thursday",
  friday: "Friday",
  saturday: "Saturday",
  sunday: "Sunday",
};

/** schema.org opening hours from the confirmed weekly schedule only (none when hours are unconfirmed). */
export function openingHoursJsonLd(hours: HoursConfig = pppBusiness.hours) {
  if (!hours.weekly) return undefined;
  const specs = (Object.keys(SCHEMA_DAY) as DayKey[]).flatMap((day) =>
    (hours.weekly?.[day] ?? []).map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${SCHEMA_DAY[day]}`,
      opens: slot.opens,
      closes: slot.closes,
    })),
  );
  return specs.length ? specs : undefined;
}

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  const site = pppBusiness.website.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.displayName,
    url: pppBusiness.website,
    logo: `${site}/brand/po-poulet-logo-256.png`,
    image: `${site}/brand/po-poulet-og-1200x630.jpg`,
    hasMenu: `${site}/menu`,
    openingHoursSpecification: openingHoursJsonLd(),
    telephone: pppBusiness.phone.e164,
    priceRange: pppBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Fried Chicken", "Chicken Wings", "Chicken Burgers"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pppBusiness.google.listingUrl ?? pppBusiness.google.directionsUrl,
    sameAs: businessSameAs,
    aggregateRating:
      pppBusiness.googleProfile.rating && pppBusiness.googleProfile.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: pppBusiness.googleProfile.rating,
            reviewCount: pppBusiness.googleProfile.reviewCount,
          }
        : undefined,
  };
}
