import { statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { businessJsonLd, openingHoursJsonLd } from "./business";

const publicFile = (path: string) => new URL(`../../public${path}`, import.meta.url);

describe("Po Poulet search and share metadata", () => {
  it("publishes the confirmed 11:00–23:00 daily hours, and nothing when hours are unconfirmed", () => {
    const hours = openingHoursJsonLd();
    expect(hours).toHaveLength(7);
    for (const slot of hours ?? []) {
      expect(slot).toMatchObject({ opens: "11:00", closes: "23:00" });
    }
    expect(openingHoursJsonLd({ weekly: null } as never)).toBeUndefined();
  });

  it("points the Restaurant JSON-LD at assets that exist", () => {
    const ld = businessJsonLd();
    expect(ld.hasMenu).toBe("https://popoulet.ca/menu");
    for (const url of [ld.logo, ld.image]) {
      const path = new URL(url).pathname;
      expect(statSync(publicFile(path)).size).toBeGreaterThan(0);
    }
  });

  it("keeps the logo shown on every page light (the 2000 px original stays for print only)", () => {
    expect(statSync(publicFile("/brand/po-poulet-logo-256.webp")).size).toBeLessThan(60_000);
    expect(statSync(publicFile("/brand/po-poulet-og-1200x630.jpg")).size).toBeLessThan(300_000);
  });
});
