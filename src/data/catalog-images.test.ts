import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { generatedItems } from "./catalog.generated";

const source = JSON.parse(
  readFileSync(new URL("../../data/menu.json", import.meta.url), "utf8"),
) as { items: Array<{ id: string; image: string | null }> };

it("publishes every verified catalog photo as a locally available WebP", () => {
  const sourcePhotos = source.items.map(({ id, image }) => ({ id, image: image ?? "" }));
  expect(generatedItems.map(({ id, image }) => ({ id, image }))).toEqual(sourcePhotos);

  const paths = new Set(sourcePhotos.map(({ image }) => image).filter(Boolean));
  expect(paths.size).toBeGreaterThan(0);
  for (const path of paths) {
    expect(path).toMatch(/^\/menu\/(popoulet|clover)\/[\w-]+\.webp$/);
    const file = readFileSync(new URL(`../../public${path}`, import.meta.url));
    expect(file.toString("ascii", 0, 4), path).toBe("RIFF");
    expect(file.toString("ascii", 8, 12), path).toBe("WEBP");
  }
});
