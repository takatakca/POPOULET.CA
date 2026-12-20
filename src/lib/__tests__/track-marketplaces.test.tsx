import { renderToStaticMarkup } from "react-dom/server";
import { beforeAll, describe, expect, it, vi } from "vitest";
import { resolveBrandId } from "@/config/brands";
import { BrandProvider } from "@/context/brand";
import { Route } from "@/routes/track";

vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/support/direct-order-lookup", () => ({ DirectOrderLookup: () => null }));
vi.mock("@/config/site", () => ({ canonicalUrl: (path: string) => path }));
vi.mock("@/lib/brand/facts", () => ({ itemForClover: () => null }));
vi.mock("@/lib/analytics", () => ({ trackExternalOrder: vi.fn(), trackProviderSelected: vi.fn() }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({ t: (en: string) => en, tr: (key: string) => key }),
  useSelectedRestaurantLocation: () => ({ id: "fixture" }),
}));

describe("marketplaces offered in order tracking", () => {
  const Page = Route.options.component!;
  beforeAll(async () => {
    await Page.preload?.();
  });

  function choices(host: string) {
    const html = renderToStaticMarkup(
      <BrandProvider brandId={resolveBrandId(host)}>
        <Page />
      </BrandProvider>,
    );
    return Array.from(html.matchAll(/<button\b[^>]*>([^<]+)<\/button>/g), ([, label]) => label);
  }

  it.each(["popoulet.ca", "www.popoulet.ca"])("omits unconfirmed marketplaces on %s", (host) => {
    expect(choices(host)).toEqual(["PPP Direct", "Phone"]);
  });

  it("shows only the confirmed marketplace for another franchise brand", () => {
    expect(choices("bmbd.ca")).toEqual(["PPP Direct", "Phone", "Uber Eats"]);
  });

  it("keeps the original registered marketplaces on PPP", () => {
    expect(choices("pppmtl.com")).toEqual(["PPP Direct", "Phone", "Uber Eats", "DoorDash", "Skip"]);
  });
});
