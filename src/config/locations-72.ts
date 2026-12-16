/**
 * 72 emplacements centres d'achat (ordre de Matt, 2026-12-14).
 * 67 confirmés avec adresse sont affichés; les 5 en attente n'ont pas d'adresse établie
 * et ne sont ni nommés ni localisés (jamais inventer ni publier une adresse candidate).
 * Données : src/data/locations-72.public.json, produit par scripts/build-locations-72.ts.
 */
import data from "@/data/locations-72.public.json";
import type { CentreLocation, PublicCentres } from "@/config/locations-72-public";

const publicData = data as PublicCentres;

export type { CentreLocation };

/** Seuls les emplacements confirmés avec adresse sont affichables. */
export const confirmedCentres: CentreLocation[] = publicData.centres;

/** Nombre d'emplacements en attente (masqués, sans adresse publiée). */
export const pendingCentresCount: number = publicData.pendingCount;
