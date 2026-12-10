import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import choiceImages from "../../data/menu-choice-images.json";
import { siteGroupsFor } from "@/lib/integration/providers/clover/site-groups";
import { cloverSnapshot } from "./clover/overlay";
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

it("limits reviewed option photos to the exact Clover item, group and modifier", () => {
  const published = cloverSnapshot.items.flatMap((item) =>
    siteGroupsFor(cloverSnapshot, item.id).flatMap((group) =>
      group.choices
        .filter((choice) => choice.image)
        .map((choice) => ({
          itemId: item.id,
          groupId: group.id,
          slug: choice.id,
          image: choice.image,
        })),
    ),
  );
  expect(published).toHaveLength(choiceImages.length);
  for (const row of choiceImages) {
    const rawGroup = cloverSnapshot.modifierGroups.find((group) => group.id === row.groupId);
    const modifier = rawGroup?.modifiers.find((choice) => choice.id === row.modifierId);
    expect(modifier?.available).toBe(true);
    expect(published).toContainEqual({
      itemId: row.itemId,
      groupId: row.groupId,
      slug: modifier?.slug,
      image: row.image,
    });
    const file = readFileSync(new URL(`../../public${row.image}`, import.meta.url));
    expect(file.toString("ascii", 0, 4)).toBe("RIFF");
    expect(file.toString("ascii", 8, 12)).toBe("WEBP");
  }
});
