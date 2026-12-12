import { describe, expect, it } from "vitest";
import { restaurantLocations } from "@/config/locations";
import { buildStoryTimeline } from "./story-timeline";

describe("Po Poulet story timeline", () => {
  it("shows the two Po Poulet kitchens with the registry's statuses", () => {
    const timeline = buildStoryTimeline(restaurantLocations);
    expect(timeline.map(({ place }) => place.en)).toEqual(["NDG", "Saint-Léonard"]);
    expect(timeline.map(({ status }) => status)).toEqual(["present", "present"]);
    expect(timeline.find((entry) => entry.place.en === "NDG")?.note.en).toBe("Open now");
  });

  it("reacts to future lifecycle changes without changing the page copy", () => {
    const changed = restaurantLocations.map((entry) =>
      entry.id === "loc-saint-leonard"
        ? { ...entry, lifecycleStatus: "temporarily_closed" as const }
        : entry,
    );
    expect(buildStoryTimeline(changed).find((e) => e.place.en === "Saint-Léonard")).toMatchObject({
      status: "paused",
      note: { en: "Temporarily closed", fr: "Fermé temporairement" },
    });
  });

  it("fails instead of silently inventing a milestone when location data is missing", () => {
    expect(() => buildStoryTimeline([])).toThrow("Missing Po Poulet story location");
  });
});
