/**
 * Regression for the /track crash found in the 2026-12-16 mobile recette: the page dereferenced
 * orderingChannels.find(...)! for Uber Eats, DoorDash and Skip at module load, but Po Poulet has NO confirmed
 * marketplace storefront (orderingChannels is empty on purpose, PP-03 in docs/BLOCAGES.md). The compiled server logged
 * "Error in renderToReadableStream: TypeError: Cannot read properties of undefined (reading 'trackingUrl')".
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { orderingChannels, type OrderingChannelConfig } from "@/config/external-presence";
import { marketplaceTrackMeta, trackChoices } from "../track-providers";

const SRC = new URL("../../", import.meta.url).pathname;

function sourceFiles(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      if (name === "__tests__" || name === "node_modules") continue;
      sourceFiles(path, out);
    } else if (/\.(ts|tsx)$/.test(name) && !/\.test\.|routeTree\.gen/.test(name)) {
      out.push(path);
    }
  }
  return out;
}

const uberEats: OrderingChannelConfig = {
  id: "uber_eats",
  name: "Uber Eats",
  orderingUrl: "https://example.test/order",
  supportUrl: "https://example.test/support",
  trackingUrl: "https://example.test/track",
  logo: null,
  labelEn: "Uber Eats",
  labelFr: "Uber Eats",
};

describe("/track provider choices", () => {
  it("offers only Po Poulet Direct and Phone while no marketplace storefront is confirmed", () => {
    expect(orderingChannels).toHaveLength(0);
    expect(trackChoices().map((c) => c.key)).toEqual(["ppp_direct", "phone"]);
    expect(trackChoices([]).map((c) => c.key)).toEqual(["ppp_direct", "phone"]);
  });

  it("never throws when a marketplace is missing, and exposes no link for it", () => {
    expect(() => marketplaceTrackMeta([])).not.toThrow();
    expect(marketplaceTrackMeta([])).toEqual({});
  });

  it("adds a marketplace choice only for a configured channel, with that channel's tracking URL", () => {
    expect(trackChoices([uberEats]).map((c) => c.key)).toEqual([
      "ppp_direct",
      "phone",
      "uber_eats",
    ]);
    expect(marketplaceTrackMeta([uberEats]).uber_eats?.appUrl).toBe("https://example.test/track");
    expect(marketplaceTrackMeta([uberEats]).doordash).toBeUndefined();
    expect(marketplaceTrackMeta([uberEats]).skip).toBeUndefined();
  });

  it("keeps the original button and card labels (Skip button, Skip the Dishes card)", () => {
    const skip: OrderingChannelConfig = { ...uberEats, id: "skip", name: "Skip" };
    const choice = trackChoices([skip]).find((c) => c.key === "skip");
    expect(choice?.en).toBe("Skip");
    expect(marketplaceTrackMeta([skip]).skip?.labelEn).toBe("Skip the Dishes");
  });
});

describe("registries that are empty or pending by design", () => {
  // orderingChannels is empty until Matt confirms store URLs (PP-03); the NDG location can disappear if Matt decides it
  // must not be displayed (PP-02 / BMBD config). Looking either one up with a non-null assertion crashes the page.
  it("is never dereferenced with a non-null assertion", () => {
    const offenders: string[] = [];
    for (const file of sourceFiles(SRC)) {
      const text = readFileSync(file, "utf8");
      text.split("\n").forEach((line, i) => {
        if (/(orderingChannels|restaurantLocations)\.find\(.*\)!/.test(line)) {
          offenders.push(`${file.slice(SRC.length)}:${i + 1}: ${line.trim()}`);
        }
      });
    }
    expect(offenders).toEqual([]);
  });
});
