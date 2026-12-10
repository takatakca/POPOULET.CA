import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import { isFraudAlertRoute } from "@/components/fraud-alert";

const snippet = readFileSync(new URL("../../../public/fraud-alert-popoulet.html", import.meta.url), "utf8");

describe("official fraud alert snippet (Drive 2026-10-30, verbatim)", () => {
  it("is the Po Poulet brand snippet, not a generic one", () => {
    expect(snippet).toContain("Po Poulet — Sécurité");
    expect(snippet).toContain("Po Poulet ne te demandera");
    expect(snippet).toContain("alerte-fraude-popoulet.html");
  });

  it("points victims to the Canadian Anti-Fraud Centre", () => {
    expect(snippet).toContain("1-888-495-8501");
    expect(snippet).toContain("antifraudcentre-centreantifraude.ca");
  });

  it("exposes the manual trigger and 30-day snooze", () => {
    expect(snippet).toContain("window.TakatakScamWarning");
    expect(snippet).toContain("tk_scam_call_snooze_until");
    expect(snippet).toContain("Ne plus afficher pendant 30 jours");
  });
});

describe("fraud alert route gating (brief: connexion, paiement, confirmation)", () => {
  it("shows on sign-in, sign-up, checkout and order pages", () => {
    expect(isFraudAlertRoute("/account/sign-in")).toBe(true);
    expect(isFraudAlertRoute("/account/sign-up")).toBe(true);
    expect(isFraudAlertRoute("/checkout")).toBe(true);
    expect(isFraudAlertRoute("/orders")).toBe(true);
    expect(isFraudAlertRoute("/orders/POP-123")).toBe(true);
  });

  it("does not show on the home, menu or locations pages", () => {
    expect(isFraudAlertRoute("/")).toBe(false);
    expect(isFraudAlertRoute("/menu")).toBe(false);
    expect(isFraudAlertRoute("/locations")).toBe(false);
    expect(isFraudAlertRoute("/about")).toBe(false);
  });
});
