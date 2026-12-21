import { describe, expect, it } from "vitest";
import { mobileCatalog } from "@/lib/mobile/mobile-api.server";

describe("Po Poulet mobile photos", () => {
  const flags = { onlineOrdering: false, interac: false };
  const popoulet = mobileCatalog("https://www.popoulet.ca", flags);
  const shared = mobileCatalog("https://pppmtl.com", flags);

  it("serves the reviewed WebPs and leaves the shared menu photos in place", () => {
    const matches = popoulet.items.filter((item) =>
      item.image.startsWith("https://www.popoulet.ca/menu/popoulet/"),
    );
    expect(matches).toHaveLength(119);
    expect(new Set(matches.map((item) => item.image)).size).toBe(119);
    for (const item of matches) expect(item.thumb).toBe(item.image);
    expect(shared.items.some((item) => item.image.includes("/menu/popoulet/"))).toBe(false);
  });

  it("preserves the menu and keeps items without a Clover assignment out of the response", () => {
    expect(popoulet.items.map(({ id, price, orderable }) => ({ id, price, orderable }))).toEqual(
      shared.items.map(({ id, price, orderable }) => ({ id, price, orderable })),
    );
    const ids = new Set(popoulet.items.map((item) => item.id));
    for (const id of ["cheesecake-chocolat-chips", "clean-water", "service-traiteur-noel"]) {
      expect(ids.has(id), id).toBe(false);
    }
  });
});
