import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const privacy = readFileSync(new URL("../../../public/privacy.html", import.meta.url), "utf8");
const deletion = readFileSync(new URL("../../../public/data-deletion.html", import.meta.url), "utf8");

describe("public privacy disclosures", () => {
  it("states the GA4 consent rule in all three languages", () => {
    expect(privacy).toContain("Google Analytics 4 (GA4, identifiant G-7BFBQEJ4DP) ne se charge que si vous l'acceptez expressément");
    expect(privacy).toContain("Google Analytics 4 (GA4, ID G-7BFBQEJ4DP) loads only if you expressly accept it");
    expect(privacy).toContain("Google Analytics 4 (GA4, identificador G-7BFBQEJ4DP) solo se carga si usted lo acepta expresamente");
    expect(privacy).toContain("Gérer les témoins");
    expect(privacy).toContain("Manage cookies");
    expect(privacy).toContain("Gestionar las cookies");
  });

  it("does not promise an automated account deletion workflow", () => {
    expect(deletion).toContain("Il n'existe pas encore de fonction libre-service");
    expect(deletion).toContain("does not yet have a self-service function");
    expect(deletion).toContain("todavía no dispone de una función de autoservicio");
    expect(deletion).not.toMatch(/within 30 days|dans un délai de 30 jours|en un plazo de 30 días/i);
  });

  it("keeps master TAKATAK identity authority explicit", () => {
    expect(privacy).toContain("l'identité principale est gérée par TAKATAK");
    expect(deletion.toLowerCase()).toContain("l'identité principale, lorsqu'une connexion takatak est utilisée, relève de takatak");
  });

  it("provides a privacy contact and linked request page", () => {
    expect(privacy).toContain("mailto:support@takatak.ca");
    expect(privacy).toContain("/data-deletion.html");
    expect(deletion).toContain("mailto:support@takatak.ca");
  });
});
