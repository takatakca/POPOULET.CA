import { describe, expect, it } from "vitest";
import {
  BRANDS,
  DEFAULT_BRAND_ID,
  GROUP_PHONE,
  KITCHENS,
  isPreviewHost,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
  formatTime,
  hoursText,
  listKitchens,
  defaultKitchen,
} from "@/config/brands";
import { brandSeo, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

const popoulet = BRANDS.find((b) => b.id === "popoulet")!;

/**
 * Po Poulet clone of popoulet.ca. Source of the facts below: Matt's directive of 2026-12-06 (relayed by Taktak):
 * 6280 Somerled NDG + 5839 Jean-Talon E Saint-Léonard, 450-999-4999, 11 h–23 h, the word "breuvage".
 */
describe("Po Poulet registry (one brand only)", () => {
  it("carries Po Poulet only: no other brand's data in this repo", () => {
    expect(BRANDS.map((b) => b.id)).toEqual(["popoulet"]);
    expect(DEFAULT_BRAND_ID).toBe("popoulet");
    expect(popoulet.domain).toBe("popoulet.ca");
    expect(popoulet.name).toBe("Po Poulet");
    const text = JSON.stringify(BRANDS) + JSON.stringify(KITCHENS);
    for (const other of [
      "ooeuf",
      "ocrepe",
      "O’Crêpe",
      "O'Crêpe",
      "6284",
      "pipita",
      "mythos",
      "nutrishake",
      "ppp",
    ]) {
      expect(text.toLowerCase(), other).not.toContain(other.toLowerCase());
    }
  });

  it("lists exactly the two Po Poulet addresses (NDG 6280 Somerled, Saint-Léonard 5839 Jean-Talon E)", () => {
    expect(listKitchens(popoulet)).toEqual(["ndg", "st-leonard"]);
    expect(defaultKitchen(popoulet)).toBe("ndg");
    expect(KITCHENS.ndg.street).toContain("6280");
    expect(KITCHENS.ndg.street).toContain("Somerled");
    expect(KITCHENS.ndg.street).not.toContain("6284");
    expect(KITCHENS["st-leonard"].street).toBe("5839 Rue Jean-Talon E");
    expect(Object.keys(KITCHENS).sort()).toEqual(["ndg", "st-leonard"]);
  });

  it("is open 11 h–23 h every day at both addresses (the NDG 16 h–3 h exception is PPP's, not ours)", () => {
    expect(KITCHENS.ndg.hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(KITCHENS["st-leonard"].hours).toEqual({ opens: "11:00", closes: "23:00" });
    expect(hoursText(KITCHENS.ndg, "fr")).toBe("Tous les jours, de 11 h à 23 h");
  });

  it("uses 450-999-4999 everywhere", () => {
    expect(GROUP_PHONE).toEqual({ display: "(450) 999-4999", e164: "+14509994999" });
    const all = [
      llmsTxt(popoulet),
      JSON.stringify(brandJsonLd(popoulet)),
      JSON.stringify(brandSeo(popoulet)),
    ].join(" ");
    expect(all).toContain("+14509994999");
  });

  it("never links DoorDash store 27982486 (older Po Poulet NDG order), nor any live delivery link yet", () => {
    expect(JSON.stringify(BRANDS)).not.toContain("27982486");
    for (const k of popoulet.kitchens) for (const l of k.orderLinks) expect(l.live).toBe(false);
  });

  it("says « breuvage », never « boisson », in the brand texts", () => {
    const text = [
      JSON.stringify(BRANDS),
      llmsTxt(popoulet),
      JSON.stringify(brandJsonLd(popoulet)),
    ].join(" ");
    expect(/boisson/i.test(text)).toBe(false);
  });

  it("never claims 24-hour opening, nor ghost / virtual / delivery-only kitchens", () => {
    const never =
      /24\s*h\b|24\s*\/\s*7|24-7|24 heures|24 hours|jour et nuit|day and night|ghost|virtu|delivery[- ]only|livraison seulement|cuisine fantôme/i;
    const text = [
      JSON.stringify(popoulet),
      llmsTxt(popoulet),
      JSON.stringify(brandSeo(popoulet)),
      JSON.stringify(brandJsonLd(popoulet)),
    ].join(" ");
    expect(never.test(text)).toBe(false);
  });

  it("keeps the SEO title ≤ 60 and the description ≤ 155 characters", () => {
    const seo = brandSeo(popoulet);
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.title).toContain("Po Poulet");
    expect(seo.description.length).toBeLessThanOrEqual(155);
  });
});

describe("domain → brand", () => {
  it("reads the brand from the host, with Po Poulet as the fallback", () => {
    expect(resolveBrandId("popoulet.ca")).toBe("popoulet");
    expect(resolveBrandId("www.popoulet.ca")).toBe("popoulet");
    expect(resolveBrandId("POPOULET.CA:443")).toBe("popoulet");
    expect(resolveBrandId("")).toBe("popoulet");
    expect(resolveBrandId("evil.example.com")).toBe("popoulet");
    expect(resolveBrandId("popoulet.ca.evil.example.com")).toBe("popoulet");
  });

  it("reads preview hosts (Coolify sslip.io, localhost)", () => {
    expect(resolveBrandId("popoulet-ca.31-220-96-134.sslip.io")).toBe("popoulet");
    expect(isPreviewHost("popoulet-ca.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("preview.popoulet.ca")).toBe(true);
    expect(isPreviewHost("popoulet.ca")).toBe(false);
  });
});

describe("links and time", () => {
  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
    expect(orderLinkUrl({ platform: "doordash", store: "34525477", live: true }, "fr")).toBe(
      "https://www.doordash.com/fr-CA/store/34525477/",
    );
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("11:00", "fr")).toBe("11 h");
    expect(formatTime("23:00", "fr")).toBe("23 h");
    expect(formatTime("23:00", "en")).toBe("11:00 PM");
  });
});
