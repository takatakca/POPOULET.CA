import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { cloverItemMap } from "../src/config/clover-item-map.ts";
import inventory from "../src/data/clover/inventory.snapshot.json" with { type: "json" };
import { cloverPhotoIds } from "../src/data/clover/photos.generated.ts";
import approvedPhotos from "../src/data/popoulet-approved-photos.json" with { type: "json" };

const offers = new Map([
  ["off-3mcx", "3-mcx-frites-sauce-salade-de-chou-pepsi"],
  ["off-4mcx", "4-mcx-frites-sauce-salade-de-chou-pepsi"],
  ["off-poutine", "poutine-classique"],
]);
const unavailable = new Set(["service-traiteur-noel", "cheesecake-chocolat-chips", "clean-water"]);
const cloverPhotos = new Set(cloverPhotoIds);
const reviewedPhotos = new Map(Object.entries(approvedPhotos.photos));

function reviewedItems() {
  // The generated catalogue imports bundled images, so read its item declarations without executing it.
  const file = new URL("../src/data/catalog.generated.ts", import.meta.url);
  const source = ts.createSourceFile(
    file.pathname,
    readFileSync(file, "utf8"),
    ts.ScriptTarget.Latest,
  );
  const declaration = source.statements
    .filter(ts.isVariableStatement)
    .flatMap((statement) => [...statement.declarationList.declarations])
    .find(({ name }) => ts.isIdentifier(name) && name.text === "generatedItems");
  assert.ok(declaration?.initializer && ts.isArrayLiteralExpression(declaration.initializer));
  const ids = declaration.initializer.elements.map((item) => {
    assert.ok(ts.isObjectLiteralExpression(item));
    const id = item.properties.find(
      (property) =>
        ts.isPropertyAssignment(property) &&
        (ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)) &&
        property.name.text === "id",
    );
    assert.ok(
      id && ts.isStringLiteral(id.initializer),
      "Generated item must have a literal site ID",
    );
    return id.initializer.text;
  });
  assert.equal(ids.length, 176, "Expected 176 generated menu entries");
  assert.equal(new Set(ids).size, ids.length, "Generated IDs must be unique");

  const slots = new Map(cloverItemMap.map(({ site, clover }) => [site, clover]));
  const inventoryById = new Map(inventory.items.map((item) => [item.id, item]));
  assert.equal(slots.size, cloverItemMap.length, "Reviewed site IDs must be unique");

  return new Map(
    ids.map((id) => {
      const clover = slots.get(id);
      const item = inventoryById.get(clover);
      assert.ok(item, "Missing reviewed Clover identity: " + id);
      assert.equal(item.available, !unavailable.has(id), "Unexpected availability: " + id);
      return [id, item];
    }),
  );
}

const expected = reviewedItems();

export async function checkMobileCatalog(catalog, origin, get, usePoPouletPhotos = false) {
  assert.equal(catalog.site, origin);
  assert.equal(catalog.brands[0]?.id, "popoulet");
  assert.equal(catalog.checkout.card, false);

  const fetched = new Set();
  async function checkPhoto(url, expectedPath, id) {
    const photo = new URL(url);
    assert.equal(photo.origin, origin, id);
    if (expectedPath) {
      assert.equal(photo.href, origin + expectedPath, id);
    } else {
      assert.match(photo.pathname, /^\/assets\/[a-z0-9_.-]+\.(?:jpg|jpeg|png|webp)$/i, id);
      assert.equal(photo.href, origin + photo.pathname, id);
    }
    if (fetched.has(photo.pathname)) return;

    // The request always goes to the same isolated compiled server.
    const asset = await get(photo.pathname);
    assert.equal(asset.status, 200, "Photo unavailable: " + id);
    assert.match(asset.headers.get("content-type") ?? "", /^image\//i, id);
    if (photo.pathname.endsWith(".webp")) {
      assert.match(asset.headers.get("content-type") ?? "", /^image\/webp\b/i, id);
    }
    assert.ok((await asset.arrayBuffer()).byteLength > 0, "Empty photo: " + id);
    fetched.add(photo.pathname);
  }

  const items = new Map();
  const appliedPhotos = new Set();
  for (const item of catalog.items) {
    const row = expected.get(item.id);
    assert.ok(row, "Unmapped catalogue item: " + item.id);
    assert.ok(row.available, "Unavailable catalogue item: " + item.id);
    assert.ok(!items.has(item.id), "Duplicate catalogue item: " + item.id);
    items.set(item.id, item);
    assert.equal(item.price, row.price / 100, item.id);
    assert.equal(item.orderable, true, item.id);

    const approved = usePoPouletPhotos ? reviewedPhotos.get(row.id) : undefined;
    if (approved) {
      assert.match(approved, /^\/menu\/popoulet\/[a-z0-9-]+\.webp$/i, item.id);
      appliedPhotos.add(row.id);
    }
    const photoPath =
      approved ?? (cloverPhotos.has(row.id) ? "/menu/clover/" + row.id + "-1200.webp" : null);
    await checkPhoto(item.image, photoPath, item.id);
    assert.equal(item.thumb, item.image.replace(/-1200\.webp$/, "-400.webp"), item.id);
    await checkPhoto(item.thumb, photoPath?.replace(/-1200\.webp$/, "-400.webp"), item.id);
  }
  assert.deepEqual(
    new Set(items.keys()),
    new Set([...expected.keys()].filter((id) => !unavailable.has(id))),
  );
  if (usePoPouletPhotos) {
    assert.equal(reviewedPhotos.size, 119, "Expected 119 approved Po Poulet images");
    assert.deepEqual(appliedPhotos, new Set(reviewedPhotos.keys()));
  }

  assert.deepEqual(catalog.offers.map(({ id }) => id).sort(), [...offers.keys()].sort());
  for (const offer of catalog.offers) {
    const itemId = offers.get(offer.id);
    const row = expected.get(itemId);
    const item = items.get(itemId);
    assert.ok(row && item, "Missing reviewed offer/item: " + offer.id);
    const photoPath = cloverPhotos.has(row.id) ? "/menu/clover/" + row.id + "-1200.webp" : null;
    await checkPhoto(offer.image, photoPath, offer.id);
    assert.equal(offer.price, item.price, offer.id);
  }
}
