/**
 * Bannière de consentement GA4 (Loi 25). GA4 (G-7BFBQEJ4DP) ne se charge
 * qu'après acceptation explicite ; le refus ne bloque rien. Le choix est
 * horodaté (preuve) et révocable depuis le pied de page (« Gérer les
 * témoins »), qui rouvre cette bannière. Décision Matt 2026-12-10.
 */
import { useCallback, useEffect, useState } from "react";

import { usePPP } from "@/context/ppp-store";
import {
  GA4_MEASUREMENT_ID,
  clearAnalyticsConsent,
  readAnalyticsConsent,
  writeAnalyticsConsent,
  type AnalyticsConsentRecord,
} from "@/lib/analytics-consent";

export const ANALYTICS_CONSENT_REOPEN_EVENT = "popoulet:analytics-consent:reopen";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function loadGa4() {
  if (typeof document === "undefined" || window.gtag) return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = (...args: unknown[]) => {
    window.dataLayer?.push(args);
  };
  window.gtag("js", new Date());
  window.gtag("consent", "default", { analytics_storage: "denied" });
  window.gtag("consent", "update", { analytics_storage: "granted" });
  window.gtag("config", GA4_MEASUREMENT_ID, { anonymize_ip: true });
}

function unloadGa4() {
  if (typeof document === "undefined") return;
  try {
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
  } catch {
    /* GA4 absent : rien à révoquer côté tag */
  }
  for (const name of ["_ga", "_ga_" + GA4_MEASUREMENT_ID.slice(2), "_gat", "_gid"]) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  }
}

export function AnalyticsConsentBanner() {
  const { t } = usePPP();
  const [decision, setDecision] = useState<AnalyticsConsentRecord | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const stored = readAnalyticsConsent();
    setDecision(stored);
    if (stored?.granted) loadGa4();
    else if (!stored) setOpen(true);
  }, []);

  const choose = useCallback((granted: boolean) => {
    const record = writeAnalyticsConsent(granted, new Date().toISOString());
    setDecision(record);
    setOpen(false);
    if (granted) loadGa4();
    else unloadGa4();
  }, []);

  const manage = useCallback(() => {
    clearAnalyticsConsent();
    setDecision(null);
    setOpen(true);
  }, []);

  useEffect(() => {
    const onManage = () => manage();
    window.addEventListener(ANALYTICS_CONSENT_REOPEN_EVENT, onManage);
    return () => window.removeEventListener(ANALYTICS_CONSENT_REOPEN_EVENT, onManage);
  }, [manage]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label={t("Cookies and analytics", "Témoins et analytique", "Cookies y analítica")}
      className="fixed inset-x-0 bottom-0 z-[65] border-t border-border bg-card p-4 shadow-lg sm:p-5"
    >
      <p className="text-sm font-semibold">
        {t(
          "May we measure visits with Google Analytics (GA4)?",
          "Pouvons-nous mesurer les visites avec Google Analytics (GA4) ?",
          "¿Podemos medir las visitas con Google Analytics (GA4)?",
        )}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {t(
          "GA4 only loads if you accept. Refusing changes nothing else on the site, and you can change your mind anytime from the footer.",
          "GA4 ne se charge que si vous acceptez. Refuser ne change rien d'autre sur le site, et vous pouvez changer d'avis à tout moment depuis le pied de page.",
          "GA4 solo se carga si aceptas. Rechazar no cambia nada más en el sitio, y puedes cambiar de opinión en cualquier momento desde el pie de página.",
        )}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => choose(true)}
          className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus-ppp"
        >
          {t("Accept analytics", "Accepter l'analytique", "Aceptar la analítica")}
        </button>
        <button
          type="button"
          onClick={() => choose(false)}
          className="inline-flex items-center justify-center rounded-md border border-border px-4 py-2 text-sm font-medium focus-ppp"
        >
          {t("Refuse", "Refuser", "Rechazar")}
        </button>
      </div>
      {decision && (
        <p className="mt-2 text-xs text-muted-foreground">
          {decision.granted
            ? t(
                `Analytics accepted on ${decision.consentedAt ?? ""}.`,
                `Analytique acceptée le ${decision.consentedAt ?? ""}.`,
                `Analítica aceptada el ${decision.consentedAt ?? ""}.`,
              )
            : t(
                `Analytics refused on ${decision.revokedAt ?? ""}.`,
                `Analytique refusée le ${decision.revokedAt ?? ""}.`,
                `Analítica rechazada el ${decision.revokedAt ?? ""}.`,
              )}
        </p>
      )}
    </div>
  );
}

/** Bouton de pied de page : rouvre la bannière pour revoir ou révoquer le choix. */
export function AnalyticsConsentManageButton() {
  const { t } = usePPP();
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(ANALYTICS_CONSENT_REOPEN_EVENT))}
      className="underline underline-offset-4 hover:text-foreground focus-ppp"
    >
      {t("Manage cookies", "Gérer les témoins", "Gestionar las cookies")}
    </button>
  );
}
