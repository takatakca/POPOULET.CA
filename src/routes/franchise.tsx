import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { SimplePage } from "@/components/layout/simple-page";
import { usePPP } from "@/context/ppp-store";
import { pppBusiness } from "@/config/business";
import { openLocations } from "@/config/locations";
import { canonicalUrl } from "@/config/site";

const TITLE = "Franchise | Po Poulet";
const DESC = "Interested in Po Poulet? Contact us by phone or e-mail.";

export const Route = createFileRoute("/franchise")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonicalUrl("/franchise") },
    ],
    links: [{ rel: "canonical", href: canonicalUrl("/franchise") }],
  }),
  component: Page,
});

function Page() {
  const { t } = usePPP();
  return (
    <SimplePage>
      <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
        {t("Franchise", "Franchise")}
      </p>
      <h1 className="mt-2 font-display text-5xl uppercase leading-[0.9] sm:text-7xl">
        {t("Talk to us.", "Parlez-nous.")}
      </h1>
      <p className="mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base">
        {t(
          "Interested in Po Poulet? Call or write to us and we will answer you directly. There is no online application yet.",
          "Po Poulet vous intéresse ? Appelez-nous ou écrivez-nous et nous vous répondrons directement. Il n'y a pas encore de formulaire en ligne.",
        )}
      </p>
      <ul className="mt-8 grid gap-3 sm:grid-cols-2">
        {openLocations.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <p className="flex items-center gap-2 font-display text-lg uppercase">
              <MapPin className="h-4 w-4 text-primary" /> {l.displayName}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {l.address}, {l.city}, {l.province} {l.postalCode}
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />{" "}
              {t("Every day, 11 a.m. – 11 p.m.", "Tous les jours, de 11 h à 23 h")}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={pppBusiness.phone.href}
          className="inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
        >
          <Phone className="h-4 w-4" /> {pppBusiness.phone.display}
        </a>
        {pppBusiness.email && (
          <a
            href={`mailto:${pppBusiness.email}`}
            className="inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest hover:border-primary focus-ppp"
          >
            <Mail className="h-4 w-4" /> {pppBusiness.email}
          </a>
        )}
        <Link
          to="/order"
          className="inline-flex items-center gap-2 bg-primary px-5 py-3 font-display text-sm uppercase tracking-widest text-primary-foreground focus-ppp"
        >
          {t("Order now", "Commander")}
        </Link>
      </div>
    </SimplePage>
  );
}
