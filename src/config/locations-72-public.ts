/**
 * Public subset of the shared "72 emplacements centres d'achat" file
 * (ordre de Matt, 2026-12-14 18:22 EST).
 *
 * The shared source file also carries internal tax-administration references,
 * file paths of private working notes, registration statuses and unpublished
 * candidate addresses. None of that may reach a customer's browser, so the site only
 * imports the file produced by `scripts/build-locations-72.ts`, which keeps the public
 * fields of the CONFIRMED entries (name + address) and nothing else. The 5 pending
 * entries have no established address: they are counted, never named or located.
 */

export interface CentreLocation {
  id: number;
  region: string;
  name: string;
  address: string;
  city: string;
  province: string;
  postalCode: string;
}

export interface PublicCentres {
  centres: CentreLocation[];
  pendingCount: number;
}

interface RawLocation {
  id: number;
  region: string;
  name: string;
  address: string | null;
  city: string | null;
  province: string;
  postal_code: string | null;
  status: string;
}

export function toPublicCentres(source: { locations: RawLocation[] }): PublicCentres {
  const centres: CentreLocation[] = [];
  let pendingCount = 0;
  for (const l of source.locations) {
    if (l.status === "confirmed" && l.address && l.city && l.postal_code) {
      centres.push({
        id: l.id,
        region: l.region,
        name: l.name,
        address: l.address,
        city: l.city,
        province: l.province,
        postalCode: l.postal_code,
      });
    } else {
      pendingCount += 1;
    }
  }
  return { centres, pendingCount };
}
