import { describe, expect, it } from "vitest";
import { faqEntries } from "@/data/support";

/**
 * The FAQ / help centre is rendered on /faq, /support and /help. Its ground rule
 * (see the header of support.ts) is that every fact traces to project config or is
 * a truthful "not confirmed yet" fallback. These patterns are brand residues from the
 * pppmtl clone or other brands; none of them may reach a Po Poulet customer.
 */
const RESIDUE: Array<[string, RegExp]> = [
  ["PPP", /\bPPP\b/],
  ["Pizzeria", /pizzeria/i],
  ["boisson (the word is « breuvage »)", /\bboissons?\b/i],
  ["O'Crêpe (6284, other brand)", /o['’]?\s?cr[eê]pe/i],
  ["Montréal-Nord (no such Po Poulet location in config)", /montr[ée]al[- ]nord|montreal-nord/i],
  ["514-458 (old phone)", /514[-. ]?458/],
  ["pppmtl", /pppmtl/i],
  ["DoorDash 27982486 (forbidden store)", /27982486/],
];

describe("FAQ / help content has no brand residue", () => {
  it("keeps unique ids", () => {
    const ids = faqEntries.map((entry) => entry.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(RESIDUE)("has no %s", (_label, pattern) => {
    const offenders = faqEntries
      .filter((entry) =>
        [
          entry.id,
          entry.questionEn,
          entry.questionFr,
          entry.answerEn,
          entry.answerFr,
          entry.ctaEn ?? "",
          entry.ctaFr ?? "",
          entry.tags.join(" "),
        ].some((text) => pattern.test(text)),
      )
      .map((entry) => entry.id);
    expect(offenders).toEqual([]);
  });
});
