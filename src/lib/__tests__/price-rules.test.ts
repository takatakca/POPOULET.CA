import { describe, expect, it } from "vitest";
import { priceFor, priceWithSupplement, SUPPLEMENTS } from "@/lib/price-rules";
import { generatedItems } from "@/data/catalog.generated";

describe("price rules (catalogue v3 + Matt)", () => {
  it("applies ×1.20 on delivery and ×1.15 on pickup, rounded to the cent", () => {
    expect(priceFor(14.99, "delivery")).toBe(17.99); // matches the v3 platform price of the 3-piece meal
    expect(priceFor(14.99, "pickup")).toBe(17.24);
    expect(priceFor(14.99, "store")).toBe(14.99);
    expect(priceFor(13.99, "delivery")).toBe(16.79); // v3: 6 MCX combo 13,99 → 16,79
  });

  it("adds the flat supplements after the multiplier", () => {
    expect(SUPPLEMENTS).toEqual({ duo: 2.5, trio: 5, combo: 7 });
    expect(priceWithSupplement(10, "delivery", "trio")).toBe(17);
    expect(priceWithSupplement(10, "store", "duo")).toBe(12.5);
  });

  it("keeps fixed supplements across both web channels", () => {
    expect(priceWithSupplement(14.99, "pickup", "duo")).toBe(19.74);
    expect(priceWithSupplement(14.99, "delivery", "duo")).toBe(20.49);
    expect(priceWithSupplement(14.99, "pickup", "trio")).toBe(22.24);
    expect(priceWithSupplement(14.99, "delivery", "combo")).toBe(24.99);
  });

  it("keeps the 198 v3 sheets, the poster price, and the word « breuvage »", () => {
    expect(generatedItems).toHaveLength(198);
    expect(generatedItems.every((i) => i.price === i.posterPrice)).toBe(true);
    expect(/boisson/i.test(JSON.stringify(generatedItems))).toBe(false);
  });

  it("offers DUO / TRIO / COMBO on main dishes only, at the flat supplements", () => {
    const withFormule = generatedItems.filter((i) =>
      i.modifierGroups.some((g) => g.id === "formule"),
    );
    expect(withFormule.length).toBeGreaterThan(0);
    for (const item of withFormule) {
      const g = item.modifierGroups.find((x) => x.id === "formule")!;
      expect(g.required).toBe(false);
      expect(g.choices.map((c) => c.priceDelta)).toEqual([2.5, 5, 7]);
    }
    const poutine = generatedItems.find((i) => i.id === "poutine-classique")!;
    expect(poutine.modifierGroups.some((g) => g.id === "formule")).toBe(false);
  });
});
