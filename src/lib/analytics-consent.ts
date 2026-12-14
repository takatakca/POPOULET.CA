/**
 * GA4 consent (Loi 25) — Po Poulet.
 *
 * Décision Matt 2026-12-10 (oui à tout) : GA4 OUI, mais jamais chargé sans
 * consentement distinct préalable. Règles :
 * - rien ne se charge tant que la personne n'a pas accepté (défaut = refus) ;
 * - le choix est horodaté (preuve) et révocable à tout moment depuis le pied
 *   de page (« Gérer les témoins ») ;
 * - le refus ne bloque rien d'autre sur le site.
 * Mesure : G-7BFBQEJ4DP (compte vérifié, admin matt@takatak.ca).
 */

export const GA4_MEASUREMENT_ID = "G-7BFBQEJ4DP";

export const ANALYTICS_CONSENT_KEY = "popoulet-analytics-consent";

export interface AnalyticsConsentRecord {
  granted: boolean;
  consentedAt: string | null;
  revokedAt: string | null;
}

export interface ConsentStorage {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
  removeItem: (key: string) => void;
}

function browserStorage(): ConsentStorage | null {
  try {
    if (typeof globalThis.localStorage === "undefined") return null;
    return globalThis.localStorage;
  } catch {
    return null;
  }
}

/** Décision enregistrée, ou null si la personne n'a pas encore choisi. */
export function readAnalyticsConsent(storage: ConsentStorage | null = browserStorage()): AnalyticsConsentRecord | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(ANALYTICS_CONSENT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AnalyticsConsentRecord;
    if (typeof parsed.granted !== "boolean") return null;
    return parsed;
  } catch {
    return null;
  }
}

/** Enregistre un choix horodaté (preuve). L'acceptation efface une révocation antérieure. */
export function writeAnalyticsConsent(
  granted: boolean,
  now: string,
  storage: ConsentStorage | null = browserStorage(),
): AnalyticsConsentRecord {
  const record: AnalyticsConsentRecord = granted
    ? { granted: true, consentedAt: now, revokedAt: null }
    : { granted: false, consentedAt: null, revokedAt: now };
  try {
    storage?.setItem(ANALYTICS_CONSENT_KEY, JSON.stringify(record));
  } catch {
    /* stockage indisponible : le choix vaut pour la session seulement */
  }
  return record;
}

/** Efface la décision enregistrée (la bannière se rouvre). */
export function clearAnalyticsConsent(storage: ConsentStorage | null = browserStorage()): void {
  try {
    storage?.removeItem(ANALYTICS_CONSENT_KEY);
  } catch {
    /* rien à effacer */
  }
}
