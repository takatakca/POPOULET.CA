/**
 * Alerte fraude « appel en cours » — Po Poulet (popoulet.ca).
 *
 * Source officielle : Drive « 2026-10-30 — Alerte fraude appel en cours —
 * TOUS les sites (28 snippets, 18 restaurants).zip », fichier
 * alerte-fraude-popoulet.html, copié verbatim dans
 * public/fraud-alert-popoulet.html. Ce composant en reprend le balisage et
 * le comportement (affichage, snooze 30 jours, signalement, globale
 * window.TakatakScamWarning) sur les pages sensibles seulement :
 * connexion, inscription, paiement, confirmation de commande.
 * Intégré le 2026-12-10 (décision Matt : oui à tout, PP-18 / issue nº 1).
 * Aucun snippet générique substitué ; le texte est celui de la marque.
 */
import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

/** Pages sensibles (brief, issue nº 1) : connexion, paiement, confirmation. */
const SENSITIVE_PATHS = ["/account/sign-in", "/account/sign-up", "/checkout"];

/** Vrai sur les pages sensibles : chemins exacts + toute page de commande (/orders/...). */
export function isFraudAlertRoute(pathname: string): boolean {
  if (SENSITIVE_PATHS.includes(pathname)) return true;
  return pathname === "/orders" || pathname.startsWith("/orders/");
}

const SNOOZE_KEY = "tk_scam_call_snooze_until";

declare global {
  interface Window {
    TakatakScamWarning?: { show: () => void; hide: () => void };
  }
}

export function FraudAlert() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    if (!isFraudAlertRoute(pathname)) return;
    const overlay = document.getElementById("tk-scam-call");
    const snooze = document.getElementById("tk-scam-snooze-check") as HTMLInputElement | null;
    const safe = document.getElementById("tk-scam-safe");
    const close = document.getElementById("tk-scam-x");
    const report = document.getElementById("tk-scam-report");
    const panel = document.getElementById("tk-scam-report-panel");
    if (!overlay || !safe || !close || !report || !panel) return;
    const snoozed = (): boolean => {
      try {
        const until = Number.parseInt(localStorage.getItem(SNOOZE_KEY) ?? "0", 10);
        return Boolean(until) && Date.now() < until;
      } catch {
        return false;
      }
    };
    const show = () => overlay.classList.add("tk-open");
    const hide = () => {
      if (snooze?.checked) {
        try {
          localStorage.setItem(SNOOZE_KEY, String(Date.now() + 30 * 24 * 60 * 60 * 1000));
        } catch {
          /* stockage indisponible : on ferme sans snooze */
        }
      }
      overlay.classList.remove("tk-open");
    };
    safe.addEventListener("click", hide);
    close.addEventListener("click", hide);
    report.addEventListener("click", () => panel.classList.toggle("tk-open"));
    window.TakatakScamWarning = { show, hide };
    if (!snoozed()) show();
    return () => {
      safe.removeEventListener("click", hide);
      close.removeEventListener("click", hide);
      delete window.TakatakScamWarning;
    };
  }, [pathname]);

  if (!isFraudAlertRoute(pathname)) return null;

  return (
    <>
      <style>{`
  .tk-scam-overlay { position: fixed; inset: 0; z-index: 99999; background: rgba(20,20,25,.55); display: none; align-items: flex-end; justify-content: center; font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; }
  .tk-scam-overlay.tk-open { display: flex; }
  .tk-scam-card { background: #fff; color: #141419; width: 100%; max-width: 560px; max-height: 92vh; overflow-y: auto; border-radius: 20px 20px 0 0; padding: 28px 24px 32px; box-sizing: border-box; position: relative; }
  @media (min-width: 640px) { .tk-scam-overlay { align-items: center; } .tk-scam-card { border-radius: 20px; } }
  .tk-scam-close-x { position: absolute; top: 14px; right: 16px; background: none; border: none; font-size: 26px; line-height: 1; color: #141419; cursor: pointer; padding: 6px; }
  .tk-scam-brand { font-size: 12px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; color: #5a2d82; margin: 0 0 10px; }
  .tk-scam-title { font-size: 30px; font-weight: 800; line-height: 1.15; margin: 0 0 14px; }
  .tk-scam-text { font-size: 16.5px; line-height: 1.45; margin: 0 0 12px; }
  .tk-scam-list { margin: 0 0 18px; padding-left: 22px; }
  .tk-scam-list li { font-size: 16.5px; line-height: 1.4; margin-bottom: 7px; }
  .tk-scam-snooze { display: flex; align-items: center; gap: 10px; font-size: 15.5px; margin: 20px 0 16px; cursor: pointer; }
  .tk-scam-snooze input { width: 20px; height: 20px; accent-color: #5a2d82; cursor: pointer; }
  .tk-scam-btn { display: block; width: 100%; border: none; cursor: pointer; border-radius: 999px; padding: 17px 20px; font-size: 17px; font-weight: 700; box-sizing: border-box; text-align: center; }
  .tk-scam-btn-report { background: #4b1d96; color: #fff; margin-bottom: 12px; }
  .tk-scam-btn-safe { background: #eeeef1; color: #141419; }
  .tk-scam-report-panel { display: none; background: #f6f2fb; border: 1px solid #ddd0f2; border-radius: 14px; padding: 16px; margin-bottom: 14px; font-size: 15.5px; line-height: 1.45; }
  .tk-scam-report-panel.tk-open { display: block; }
  .tk-scam-report-panel a { color: #4b1d96; font-weight: 700; }
      `}</style>
      <div className="tk-scam-overlay" id="tk-scam-call" role="alertdialog" aria-modal="true" aria-labelledby="tk-scam-title">
        <div className="tk-scam-card">
          <button className="tk-scam-close-x" id="tk-scam-x" aria-label="Fermer">
            &times;
          </button>
          <p className="tk-scam-brand">Po Poulet — Sécurité</p>
          <h2 className="tk-scam-title" id="tk-scam-title">
            Attends — tu es en appel
          </h2>
          <p className="tk-scam-text">Est-ce que quelqu&apos;un te demande d&apos;agir dans ton compte ou de payer ?</p>
          <p className="tk-scam-text">Les fraudeurs appellent souvent en se faisant passer pour :</p>
          <ul className="tk-scam-list">
            <li>Po Poulet ou un membre de notre équipe</li>
            <li>Ta banque ou ta compagnie de carte de crédit</li>
            <li>Un organisme gouvernemental (ARC, Service Canada)</li>
            <li>Le soutien technique ou un service de sécurité</li>
            <li>Un conseiller en placement ou un gestionnaire de patrimoine</li>
          </ul>
          <p className="tk-scam-text">Raccroche immédiatement s&apos;ils te demandent de :</p>
          <ul className="tk-scam-list">
            <li>Déplacer de l&apos;argent ou faire un paiement</li>
            <li>Partager tes mots de passe, NIP ou codes de sécurité</li>
            <li>Télécharger une application ou partager ton écran</li>
            <li>Agir vite ou subir des conséquences</li>
          </ul>
          <div className="tk-scam-report-panel" id="tk-scam-report-panel">
            <strong>Signale l&apos;appel :</strong> Centre antifraude du Canada —{" "}
            <a href="tel:+18884958501">1-888-495-8501</a> ou{" "}
            <a href="https://www.antifraudcentre-centreantifraude.ca" target="_blank" rel="noopener">
              antifraudcentre-centreantifraude.ca
            </a>
            .
            <br />
            Rappel : Po Poulet ne te demandera <strong>jamais</strong> ton mot de passe, ton NIP ou un code de
            sécurité au téléphone.
          </div>
          <label className="tk-scam-snooze">
            <input type="checkbox" id="tk-scam-snooze-check" />
            Ne plus afficher pendant 30 jours
          </label>
          <button className="tk-scam-btn tk-scam-btn-report" id="tk-scam-report" type="button">
            Signaler un appel frauduleux
          </button>
          <button className="tk-scam-btn tk-scam-btn-safe" id="tk-scam-safe" type="button">
            Je suis en sécurité, fermer
          </button>
        </div>
      </div>
    </>
  );
}
