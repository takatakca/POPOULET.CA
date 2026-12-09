import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const privacy = readFileSync(new URL("../../../public/privacy.html", import.meta.url), "utf8");
const deletion = readFileSync(new URL("../../../public/data-deletion.html", import.meta.url), "utf8");

describe("public privacy disclosures", () => {
  it("states the actual analytics state in all three languages", () => {
    expect(privacy).toContain("GA4, les pixels publicitaires et les services d'analytique facultatifs ne sont pas connectés");
    expect(privacy).toContain("GA4, advertising pixels and optional analytics services are not connected");
    expect(privacy).toContain("GA4, los píxeles publicitarios y los servicios de analítica opcional no están conectados");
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
