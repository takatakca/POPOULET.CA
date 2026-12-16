import { describe, expect, it } from "vitest";
import publicFile from "@/data/locations-72.public.json";
import { confirmedCentres, pendingCentresCount } from "@/config/locations-72";
import { toPublicCentres } from "@/config/locations-72-public";

const PENDING_IDS = [6, 32, 60, 63, 68];

describe("72 emplacements centres d'achat (ordre de Matt 2026-12-14)", () => {
  it("affiche 67 centres confirmés et garde 5 emplacements en attente hors de vue", () => {
    expect(confirmedCentres).toHaveLength(67);
    expect(pendingCentresCount).toBe(5);
    for (const c of confirmedCentres) {
      expect(c.name.length).toBeGreaterThan(0);
      expect(c.address.length).toBeGreaterThan(0);
      expect(c.city.length).toBeGreaterThan(0);
      expect(c.postalCode).toMatch(/^[A-Z]\d[A-Z] \d[A-Z]\d/);
    }
  });

  it("ne contient aucun des 5 emplacements en attente", () => {
    const ids = new Set(confirmedCentres.map((c) => c.id));
    expect(ids.size).toBe(confirmedCentres.length);
    for (const id of PENDING_IDS) expect(ids.has(id)).toBe(false);
  });

  it("ne publie que des champs publics (jamais de référence fiscale, de source privée ni d'adresse candidate)", () => {
    const allowed = new Set(["id", "region", "name", "address", "city", "province", "postalCode"]);
    for (const c of confirmedCentres) {
      expect(Object.keys(c).filter((key) => !allowed.has(key))).toEqual([]);
    }
    expect(Object.keys(publicFile).sort()).toEqual(["centres", "pendingCount"]);
    const text = JSON.stringify(publicFile).toLowerCase();
    for (const token of ["rq_", "tvq", "candidate", "revenu", "source_url", "~/", "workspace"]) {
      expect(text).not.toContain(token);
    }
  });

  it("toPublicCentres écarte une entrée en attente et une entrée confirmée sans code postal", () => {
    const result = toPublicCentres({
      locations: [
        {
          id: 1,
          region: "Montréal",
          name: "Centre A",
          address: "1, rue A",
          city: "Montréal",
          province: "Québec",
          postal_code: "H1A 1A1",
          status: "confirmed",
        },
        {
          id: 2,
          region: "Montréal",
          name: "Centre B",
          address: null,
          city: null,
          province: "Québec",
          postal_code: null,
          status: "pending",
        },
        {
          id: 3,
          region: "Laval",
          name: "Centre C",
          address: "3, rue C",
          city: "Laval",
          province: "Québec",
          postal_code: null,
          status: "confirmed",
        },
      ],
    });
    expect(result.centres.map((c) => c.id)).toEqual([1]);
    expect(result.pendingCount).toBe(2);
  });
});
