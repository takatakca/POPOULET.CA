import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone } from "lucide-react";
import { SimplePage } from "@/components/layout/simple-page";
import { usePPP } from "@/context/ppp-store";
import { pppBusiness } from "@/config/business";
import { openLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";

const TITLE = "Allergens | Po Poulet";
const DESC =
  "Allergen and nutrition details are not published item by item. Call Po Poulet before ordering if you have an allergy.";

export const Route = createFileRoute("/allergens")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: canonicalUrl("/allergens") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/allergens") }],
  }),
  component: AllergensPage,
});

function AllergensPage() {
  const { t } = usePPP();
  return (
    <SimplePage>
      <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
        {t("Allergens", "Allergènes")}
      </p>
      <h1 className="mt-2 font-display text-5xl uppercase leading-[0.9] sm:text-7xl">
        {t("Allergic? Call first.", "Allergique ? Appelez d'abord.")}
      </h1>
      <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
        {t(
          "Allergen and nutrition details are not published item by item yet. If you have a food allergy or a dietary restriction, call the kitchen before ordering and ask what is in your dish. Our kitchens handle several allergens (such as gluten, milk, eggs, sesame, soy, fish and nuts) and cross-contact is possible, so we cannot promise an allergen-free meal.",
          "Les détails d'allergènes et de valeur nutritive ne sont pas encore publiés article par article. En cas d'allergie alimentaire ou de restriction, appelez la cuisine avant de commander et demandez ce que contient votre plat. Nos cuisines manipulent plusieurs allergènes (comme le gluten, le lait, les œufs, le sésame, le soya, le poisson et les noix) et un contact croisé est possible : nous ne pouvons pas promettre un repas sans allergène.",
        )}
      </p>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {openLocations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4 text-sm">
            <p className="font-display text-lg uppercase">{l.displayName}</p>
            <p className="text-muted-foreground">
              {l.address}, {l.city}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={pppBusiness.phone.href}
          className="inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-sm uppercase tracking-widest text-primary-foreground focus-ppp"
        >
          <Phone className="h-4 w-4" /> {pppBusiness.phone.display}
        </a>
        <Link
          to="/faq"
          className="inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
        >
          {t("FAQ", "FAQ")}
        </Link>
      </div>
    </SimplePage>
  );
}
