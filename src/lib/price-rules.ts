/**
 * Po Poulet price rules (catalogue produits maître v3 + Matt, 2026-12-06). Pure, no I/O.
 *
 * - `poster` = the in-store (affiche) price. It is the price held by the Clover register.
 * - Delivery apps (DoorDash / Uber Eats) = poster x 1.20; app pickup = poster x 1.15.
 * - Supplements are flat, never multiplied: DUO +2.50 $ (breuvage only), TRIO +5.00 $ (petite frite + breuvage),
 *   COMBO +7.00 $ (petite poutine + breuvage), added to a main dish only.
 *
 * The website charges what Clover charges (hosted checkout, one register).
 * Decision Matt 2026-12-10 (oui à tout, loi catalogue maître v3) : ramassage
 * web = affiche x 1,15, livraison web = affiche x 1,20 — appliqué au panier
 * (src/lib/cart.ts), au devis et au Hosted Checkout / Interac
 * (src/lib/integration/providers/clover/*) via le canal de la commande.
 * Mêmes articles et mêmes prix partout.
 */
export const DELIVERY_MULTIPLIER = 1.2;
export const PICKUP_MULTIPLIER = 1.15;
export const SUPPLEMENTS = { duo: 2.5, trio: 5, combo: 7 } as const;
export type PriceChannel = "store" | "pickup" | "delivery";

const round2 = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Price of a poster price on a channel, in dollars rounded to the cent. */
export function priceFor(poster: number, channel: PriceChannel): number {
  if (channel === "delivery") return round2(poster * DELIVERY_MULTIPLIER);
  if (channel === "pickup") return round2(poster * PICKUP_MULTIPLIER);
  return round2(poster);
}

/** Poster price + a formula supplement (flat), on a channel: the supplement is added after the multiplier. */
export function priceWithSupplement(
  poster: number,
  channel: PriceChannel,
  formula?: keyof typeof SUPPLEMENTS,
): number {
  return round2(priceFor(poster, channel) + (formula ? SUPPLEMENTS[formula] : 0));
}
