/**
 * Real Clover data on the site's own items. The site keeps its ids, categories, rails, names and wording; each
 * slot gets the price, options and availability of the Clover item named in
 * `src/config/clover-item-map.ts`. Isomorphic (no secrets): the snapshot is the public menu.
 */
import snapshotJson from "./inventory.snapshot.json";
import { cloverItemMap } from "@/config/clover-item-map";
import type { GeneratedItem, ModifierGroup } from "@/data/catalog-types";
import type { CloverInventory, CloverItem } from "@/lib/integration/providers/clover/catalog";
import { siteGroupsFor } from "@/lib/integration/providers/clover/site-groups";

export const cloverSnapshot = snapshotJson as CloverInventory;

const itemsById = new Map(cloverSnapshot.items.map((i) => [i.id, i]));
const slotBySite = new Map(cloverItemMap.map((s) => [s.site, s]));

/** The Clover item id a site item is sold as, or undefined when the slot is not mapped. */
export function cloverSlotFor(siteItemId: string): string | undefined {
  return slotBySite.get(siteItemId)?.clover;
}

/** The Clover item behind a site item, or undefined when the slot is not mapped. */
export function cloverItemForSite(siteItemId: string): CloverItem | undefined {
  const id = cloverSlotFor(siteItemId);
  return id ? itemsById.get(id) : undefined;
}

/** The item's Clover option groups, as the site shows them (see site-groups.ts). */
export function siteModifierGroups(cloverItemId: string): ModifierGroup[] {
  return siteGroupsFor(cloverSnapshot, cloverItemId);
}

/** The old copy promised the kitchen would price the extras; Clover prices them now. */
const PRICED_BY_KITCHEN =
  /\s*(Extras are confirmed and priced by the kitchen\.|Les extras sont confirmés et facturés par la cuisine\.)/g;

export interface CloverMenuFields {
  /** Null = this site slot has no Clover item: it is shown as unavailable and cannot be ordered. */
  cloverItemId: string | null;
  isAvailable: boolean;
}

/** Product photos are assigned during catalog review, including approved Clover images. */
export function withClover<T extends GeneratedItem>(item: T): T & CloverMenuFields {
  const clover = cloverItemForSite(item.id);
  if (!clover) return { ...item, cloverItemId: null, isAvailable: false };
  return {
    ...item,
    price: clover.price / 100,
    compareAtPrice: null,
    descriptionFr: clover.description ?? item.descriptionFr.replace(PRICED_BY_KITCHEN, ""),
    descriptionEn: item.descriptionEn.replace(PRICED_BY_KITCHEN, ""),
    modifierGroups: siteModifierGroups(clover.id),
    cloverItemId: clover.id,
    isAvailable: clover.available,
  };
}
