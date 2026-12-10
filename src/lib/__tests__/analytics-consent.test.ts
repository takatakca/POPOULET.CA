import { describe, expect, it } from "vitest";

import {
  ANALYTICS_CONSENT_KEY,
  GA4_MEASUREMENT_ID,
  clearAnalyticsConsent,
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type ConsentStorage,
} from "@/lib/analytics-consent";

function memoryStorage(): ConsentStorage & { dump: () => Record<string, string> } {
  const store: Record<string, string> = {};
  return {
    getItem: (key) => store[key] ?? null,
    setItem: (key, value) => {
      store[key] = value;
    },
    removeItem: (key) => {
      delete store[key];
    },
    dump: () => store,
  };
}

describe("GA4 consent (Loi 25, decision Matt 2026-12-10)", () => {
  it("uses the verified GA4 measurement id", () => {
    expect(GA4_MEASUREMENT_ID).toBe("G-7BFBQEJ4DP");
  });

  it("starts undecided: nothing may load", () => {
    expect(readAnalyticsConsent(memoryStorage())).toBeNull();
  });

  it("records an acceptance with its date (proof) and clears any earlier revocation", () => {
    const storage = memoryStorage();
    const record = writeAnalyticsConsent(true, "2026-12-10T06:30:00.000Z", storage);
    expect(record).toEqual({ granted: true, consentedAt: "2026-12-10T06:30:00.000Z", revokedAt: null });
    expect(readAnalyticsConsent(storage)).toEqual(record);
    expect(JSON.parse(storage.dump()[ANALYTICS_CONSENT_KEY]!).granted).toBe(true);
  });

  it("records a refusal with its date and keeps it distinct from an acceptance", () => {
    const storage = memoryStorage();
    writeAnalyticsConsent(true, "2026-12-10T06:30:00.000Z", storage);
    const record = writeAnalyticsConsent(false, "2026-12-10T07:00:00.000Z", storage);
    expect(record).toEqual({ granted: false, consentedAt: null, revokedAt: "2026-12-10T07:00:00.000Z" });
    expect(readAnalyticsConsent(storage)?.granted).toBe(false);
  });

  it("revocation clears the stored decision so the banner reopens", () => {
    const storage = memoryStorage();
    writeAnalyticsConsent(true, "2026-12-10T06:30:00.000Z", storage);
    clearAnalyticsConsent(storage);
    expect(readAnalyticsConsent(storage)).toBeNull();
  });

  it("ignores a corrupted stored value instead of crashing", () => {
    const storage = memoryStorage();
    storage.setItem(ANALYTICS_CONSENT_KEY, "not-json");
    expect(readAnalyticsConsent(storage)).toBeNull();
  });
});
