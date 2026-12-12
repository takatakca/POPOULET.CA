import { createFileRoute } from "@tanstack/react-router";
import { PPPHeader } from "@/components/layout/ppp-header";
import { PPPFooter } from "@/components/layout/ppp-footer";
import { MobileOrderBar } from "@/components/layout/mobile-order-bar";
import { LocationSheet } from "@/components/layout/location-sheet";
import { SearchOverlay } from "@/components/search/search-overlay";
import { Hero } from "@/components/home/hero";
import { MostOrdered } from "@/components/home/most-ordered";
import { OffersGrid } from "@/components/home/offers-grid";
import { CategoryExplorer } from "@/components/home/category-explorer";
import { CartPanel } from "@/components/order/cart-panel";
import { Rewards } from "@/components/home/rewards";
import { DealBanner } from "@/components/marketing/deal-banner";
import { StickyOrderCTA } from "@/components/layout/sticky-order-cta";
import { AccountModule } from "@/components/home/account-module";
import { AppPreview } from "@/components/home/app-preview";
import { GiftCardBlock } from "@/components/home/gift-card-block";
import { OrderYourWay } from "@/components/home/order-your-way";
import { FreshFromPPP } from "@/components/home/fresh-from-ppp";
import { WhatPeopleSay } from "@/components/home/what-people-say";
import { NeedHelp } from "@/components/home/need-help";
import { LocationsSection } from "@/components/home/locations-section";
import { LocationStrip } from "@/components/home/location-strip";
import { StoryBand } from "@/components/home/story-band";
import { PromoTicker } from "@/components/marketing/promo-ticker";
import { FranchiseCareers } from "@/components/home/franchise-careers";
import { OrderSheet } from "@/components/layout/order-sheet";
import { usePPP } from "@/context/ppp-store";
import { businessJsonLd, pppBusiness } from "@/config/business";
import { canonicalUrl } from "@/config/site";
import { useBrand } from "@/context/brand";
import { currentBrand, currentOrigin } from "@/lib/brand/current";
import { brandJsonLd } from "@/lib/brand/schema";
import { itemForClover } from "@/lib/brand/facts";
import { FranchiseShell } from "@/components/franchise/franchise-shell";
import { BrandStorePage } from "@/components/franchise/brand-store";
import { brandSeo } from "@/lib/brand/facts";
import type { Brand } from "@/config/brands";

/** Home of a franchise domain: the brand's store page, its schema.org and its own canonical address. */
function franchiseHomeHead(brand: Brand) {
  const { title, description } = brandSeo(brand);
  const image = itemForClover(brand.heroItems[0] ?? "")?.image;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: canonicalUrl("/") },
      ...(image ? [{ property: "og:image", content: `${currentOrigin()}${image}` }] : []),
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(brandJsonLd(brand)) }],
  };
}

export const Route = createFileRoute("/")({
  head: () => {
    const brand = currentBrand();
    return brand.id === "popoulet" ? pppHomeHead() : franchiseHomeHead(brand);
  },
  component: Index,
});

function pppHomeHead() {
  return {
    meta: [
      // French first (Québec), English kept for the anglophone NDG clientele.
      { title: "Po Poulet | Poulet frit · Fried Chicken — NDG & Saint-Léonard" },
      {
        name: "description",
        content:
          "Poulet frit, ailes, croquettes, burgers et menu complet — fried chicken, wings and burgers. 6280 av. Somerled (NDG) et 5839 Jean-Talon E (Saint-Léonard). Tous les jours, 11 h à 23 h.",
      },
      { property: "og:title", content: "Po Poulet | Poulet frit · NDG · Saint-Léonard" },
      {
        property: "og:description",
        content:
          "Poulet frit, ailes, trios et menu complet à emporter — NDG et Saint-Léonard, tous les jours de 11 h à 23 h.",
      },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "fr_CA" },
      { property: "og:locale:alternate", content: "en_CA" },
      { property: "og:image", content: canonicalUrl("/brand/po-poulet-og-1200x630.jpg") },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Po Poulet" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: canonicalUrl("/brand/po-poulet-og-1200x630.jpg") },
      { property: "og:url", content: canonicalUrl("/") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/") }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(businessJsonLd()) }],
  };
}

function Index() {
  const brand = useBrand();
  if (brand.id !== "popoulet") {
    return (
      <FranchiseShell>
        <BrandStorePage brand={brand} origin={currentOrigin()} />
      </FranchiseShell>
    );
  }
  return <PPPIndex />;
}

function PPPIndex() {
  return (
    <div id="top" className="min-h-screen bg-background pb-16 lg:pb-0">
      <PromoTicker />
      <PPPHeader />
      <main>
        <Hero />
        <MostOrdered />
        <OffersGrid />
        <DealBanner />
        <CategoryExplorer />
        <OrderYourWay />
        <Rewards />
        <AccountModule />
        <GiftCardBlock />
        <LocationsSection />
        <LocationStrip />
        <StoryBand />
        <WhatPeopleSay />
        <FreshFromPPP />
        <NeedHelp />
      </main>
      <PPPFooter />
      <MobileOrderBar />
      <StickyOrderCTA />
      <SearchOverlay />
      <LocationSheet />
      <OrderSheet />
      <CartPanel />
    </div>
  );
}
