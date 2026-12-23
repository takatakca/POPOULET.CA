/**
 * Builds src/data/locations-72.public.json from the shared 72-locations file.
 *
 *   bun scripts/build-locations-72.ts /path/to/locations-72.json
 *
 * The shared file is NOT stored in this repository (it holds internal tax-administration
 * references and unpublished candidate addresses). Only the public subset is written.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { toPublicCentres } from "../src/config/locations-72-public";

const sourcePath = process.argv[2];
if (!sourcePath) {
  console.error("usage: bun scripts/build-locations-72.ts <shared locations-72.json>");
  process.exit(1);
}

const source = JSON.parse(readFileSync(sourcePath, "utf8")) as Parameters<
  typeof toPublicCentres
>[0];
const output = toPublicCentres(source);
const target = new URL("../src/data/locations-72.public.json", import.meta.url);
writeFileSync(target, JSON.stringify(output, null, 2) + "\n");
console.log(
  `${output.centres.length} confirmed centres written, ${output.pendingCount} pending kept out.`,
);
