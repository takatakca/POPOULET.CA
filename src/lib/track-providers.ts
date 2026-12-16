/**
 * What a customer can pick on /track ("How did you order?").
 *
 * Marketplace choices (Uber Eats, DoorDash, Skip) exist ONLY for channels present in `orderingChannels`, and Po Poulet
 * has no confirmed storefront yet (PP-03 in docs/BLOCAGES.md), so today /track offers Po Poulet Direct and Phone only.
 * A channel appears here automatically once Matt provides its store URL in `external-presence.ts`. Never fall back to a
 * generic link, another brand's link, or the forbidden DoorDash store 27982486.
 */
import { orderingChannels, type OrderingChannelConfig } from "@/config/external-presence";

export type MarketplaceProvider = "uber_eats" | "doordash" | "skip";
export type TrackProvider = "ppp_direct" | "phone" | MarketplaceProvider;

export interface TrackChoice {
  key: TrackProvider;
  en: string;
  fr: string;
}

export interface MarketplaceTrackMeta {
  labelEn: string;
  labelFr: string;
  /** Where the customer tracks the order on that marketplace (the channel's trackingUrl). */
  appUrl: string;
}

const MARKETPLACES: readonly MarketplaceProvider[] = ["uber_eats", "doordash", "skip"];

/** Button label on /track and the longer name used in the explanation card. */
const LABELS: Record<MarketplaceProvider, { button: string; card: string }> = {
  uber_eats: { button: "Uber Eats", card: "Uber Eats" },
  doordash: { button: "DoorDash", card: "DoorDash" },
  skip: { button: "Skip", card: "Skip the Dishes" },
};

export function marketplaceTrackMeta(
  channels: readonly OrderingChannelConfig[] = orderingChannels,
): Partial<Record<MarketplaceProvider, MarketplaceTrackMeta>> {
  const meta: Partial<Record<MarketplaceProvider, MarketplaceTrackMeta>> = {};
  for (const id of MARKETPLACES) {
    const channel = channels.find((c) => c.id === id);
    if (channel) {
      meta[id] = {
        labelEn: LABELS[id].card,
        labelFr: LABELS[id].card,
        appUrl: channel.trackingUrl,
      };
    }
  }
  return meta;
}

export function trackChoices(
  channels: readonly OrderingChannelConfig[] = orderingChannels,
): TrackChoice[] {
  const meta = marketplaceTrackMeta(channels);
  return [
    { key: "ppp_direct", en: "Po Poulet Direct", fr: "Po Poulet Direct" },
    { key: "phone", en: "Phone", fr: "Téléphone" },
    ...MARKETPLACES.filter((id) => meta[id]).map((id) => ({
      key: id,
      en: LABELS[id].button,
      fr: LABELS[id].button,
    })),
  ];
}
