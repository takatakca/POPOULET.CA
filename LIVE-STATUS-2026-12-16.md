# Po Poulet — état LIVE du 16 décembre 2026

## Session Claude (Opus 5.5) — ÉCRAN 5 — relance « CONTINUE / FINALISATION » du 2026-12-16 08:04 HNE — CLAIM (clos : voir « Clôture » ci-dessous)

**Relu avant toute écriture :** `README.md` et `LIVE-STATUS-2026-12-14.md` (main `adc59b6`, inchangé depuis le 14 déc. 09:07 HNE); branche `taktak/site-v1` (PR #2, tête `2fbe7f1`) : `WORKLOG.md`, `docs/REPRISE-2026-12-14.md`, `docs/REPRISE-2026-12-15.md`; branche `clone-pppmtl-2026-12-14` (PR #3, tête `9a84407`) : `docs/CLONE-PPPMTL-2026-12-14.md`; BMBD.CA `main` `cbeecd5` (note « Fleet Supervisor 2026-12-16 06:04 EST »); Drive dossier « Po Poulet » (dernière note : « 2026-12-14 — Po Poulet — Reprise (AVANT) — signé Taktak.md ») et « 00 — FICHE MAÎTRE — Po Poulet ».

**Verrous respectés (lignes `active` sans clôture dans le WORKLOG de `taktak/site-v1`) :**
- écran 3 (2026-12-14 22:15 HNE) : patchs BMBD « bulle d'aide, fenêtre d'inscription, titres FR » — non repris ici.
- écran 7 (2026-12-15 18:20 HNE) : re-vérification tête/CI des PR #2 et #3, build/fumée locaux et audit de fuites — non repris ici; aucune écriture sur les branches des PR #2 et #3.

**Décisions réservées à Matt respectées :** aucun secret, déploiement, fusion (dont BMBD PR #76), DNS, courriel, téléversement/publication, reset, achat, création de compte, déconnexion, mot de passe ou code.

**Périmètre de cette session :** (1) état LIVE réel (curl GET seulement) et DNS TXT; (2) maintenance de ma propre BMBD PR #76 (sitemap) contre le `main` actuel, CI verte, sans fusion; (3) aperçu local de ce que `main` + #76 servirait pour popoulet.ca; (4) notes signées GitHub + Drive.

**Déjà vérifié (13:05Z) :** `/healthz` = 200 `{"status":"ok","service":"bmbd","commit":"fea42c0d65ad962fe8734bd994b183201f8bbcb3"}` sur popoulet.ca, www.popoulet.ca, popoulet.on2go.ca, bmbd.ca, www.bmbd.ca. Détails et restant exact : section de clôture à suivre.

## Clôture — ÉCRAN 5 — 2026-12-16 ~08:15 HNE — NON FINALISÉ : reste bloqué par des décisions de Matt et par deux verrous d'autres écrans

### Fait et vérifié

**1. Production réelle (curl, GET seulement; 2 passes identiques 13:05:56Z et 13:11:12Z, 20 URL, mêmes codes et mêmes tailles)**

- `/healthz` = 200 `{"status":"ok","service":"bmbd","commit":"fea42c0d65ad962fe8734bd994b183201f8bbcb3"}` sur popoulet.ca, www.popoulet.ca, popoulet.on2go.ca, bmbd.ca et www.bmbd.ca. **Delta depuis le 14 déc. :** la production est passée de `2d547be0` à `fea42c0d` (constaté pour la première fois par l'écran 3 le 14 déc. à 22:15 HNE).
- Corrigé en ligne : accueil, `/menu`, `/order`, `/locations`, `/locations/saint-leonard`, `/about`, `/support`, `/faq`, `/gift-cards` sans « NDG », « Somerled », « 6280 » ni « BMBD »; `/locations/ndg` = **404**; compteur 193 sur l'accueil et le menu; sélecteur EN / FR / ES présent; `/locations` montre Saint-Léonard et la section « Nos 72 emplacements en centres d'achat » (ordre de Matt du 14 déc.).
- Toujours faux en ligne :
  - `/sitemap.xml` annonce encore `https://popoulet.ca/locations/ndg`, qui répond 404 (corrigé par BMBD PR #76, non fusionnée);
  - titres anglais sur des pages `fr-CA` : `/menu` « Full menu | Po Poulet Montréal », `/order` « Order online | Po Poulet — Pickup & Delivery », `/locations` « Po Poulet Locations | Montréal & Area », `/about` « About Po Poulet | Montréal »;
  - `/privacy.html` = politique « MontrealHub · Bin Molle & Bin Dure » (nomme Pierre Lévesque, mais vise l'application MontrealHub et bmbd.ca); aucun lien vers elle dans le HTML de l'accueil;
  - `/terms` = 404; `/api/public/clover-menu` = 503;
  - aucune bulle d'aide, aucune fenêtre d'inscription;
  - en-têtes de `/` : CSP `frame-ancestors 'self'`, Referrer-Policy, nosniff, X-Frame-Options; aucun HSTS ni Permissions-Policy.

**2. DNS TXT (dns.google + Cloudflare, 13:10:01Z)** : popoulet.ca et www.popoulet.ca n'ont que `facebook-domain-verification=…` et SPF; **`google-site-verification` toujours absent**. A = 209.145.49.63; NS = ns1–ns4.mysecurecloudhost.com (Mochahost).

**3. CI / CD (API GitHub)**

- BMBD.CA `main` = `cbeecd5b` (documentaire). Code arrivé sur `main` depuis le build servi `fea42c0d` : #79 (formatage), #82 et `2ffb36db` (métadonnées FR **de BMBD seulement** : `src/lib/brand/public-page-seo.ts` ne traduit que `brand.id === "bmbd"`).
- Dernière tentative de publication applicative : Deploy #598 sur `2ffb36db` = FAILURE, « Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret ».
- Audit booléen « BMBD Coolify credential presence — read-only », tentative 16 (11:55:08Z) : `BMBD_COOLIFY_API_TOKEN_PRESENT=false`. Les runs « Deploy BMBD to Coolify » #635–#640 sont `skipped` ou « documentation-only » : rien n'est publié.
- POPOULET.CA : PR #2 OPEN / DRAFT, tête `2fbe7f1`; PR #3 (« Clone pppmtl exact → Po Poulet + 72 adresses ») OPEN, tête `9a84407`, CI `verify` **FAILURE** (15 déc. 03:29Z) — les deux relèvent du verrou de l'écran 7, non touchées ici.

**4. Ma BMBD PR #76 (sitemap) — tenue à jour, toujours non fusionnée**

- Branche mise à jour avec `main` `cbeecd5` par un commit de fusion : `cf7459b9b106ef73fe580acf4268179cb1c20b15` (aucun conflit; diff avec `main` = 2 fichiers de la PR). Les 72 emplacements (#78) passent par `locations-72.ts` et n'entrent pas dans le sitemap.
- Local sur `cf7459b` : typecheck OK, lint 0 erreur, **424 tests réussis / 14 ignorés**, `scripts/test_bmbd_deploy.py` OK, build Node OK.
- CI : PPPMTL CI #680 / `49804306465` SUCCESS 2/2; Coolify #640 `skipped` (pull_request). PR #76 : `mergeable=true`, `clean`, DRAFT. Description de la PR complétée (section « Mise à jour — 2026-12-16 »).

**5. Aperçu local de `main` + #76 servi pour Host popoulet.ca** (serveur Node local, arrêté ensuite) : `/sitemap.xml` sans `/locations/ndg` (`/locations/saint-leonard` seul); `/locations/ndg` 404; aucun résidu NDG/BMBD; 193 articles. Restent après une publication de ce code : titres anglais de `/menu`, `/order`, `/locations`, `/about`; `/privacy.html` MontrealHub; `/terms` 404; pas de bulle d'aide, de fenêtre d'inscription, ni de lien « Confidentialité » sur l'accueil.

### Restant exact

**Décisions et gestes réservés à Matt (ou à l'administrateur) :**
1. Configurer le secret Actions `BMBD_COOLIFY_API_TOKEN` (ou `COOLIFY_TOKEN` / `COOLIFY_API_TOKEN`) directement dans GitHub. Sans lui, rien de ce qui est sur `main` depuis `fea42c0d` ni dans #76 ne peut être publié.
2. Autoriser la fusion de BMBD PR #76 (verte, `clean`). La fusion est un commit applicatif : une fois le secret présent, elle déclenche la publication; il faudra ensuite prouver le commit servi sur les hôtes Po Poulet.
3. Poser le TXT `google-site-verification` de popoulet.ca chez Mochahost (jeton du 23 oct. à confirmer, paquet BIZDEV Drive du 14 déc.), puis Search Console → réclamation Merchant Center 5882470697 → source `image_link` Po Poulet.
4. Fixer le montant du rabais nouveau client de Po Poulet (« Rabais non confirmé » dans les notes) : la fenêtre d'inscription ne peut pas être faite sans ce montant.
5. Approuver une politique de confidentialité propre à Po Poulet (brouillon FR/EN sur la branche de la PR #2, commit `9cc6fd347`) et un texte `/terms`; trancher avec la PR BMBD #52 (pages légales par marque, Café Bolon).
6. Clover : identifiants et état d'exécution (`/api/public/clover-menu` 503), MFA; HSTS / Permissions-Policy à l'edge Coolify; décider du sort de POPOULET.CA PR #2 et PR #3 (le site reste servi par l'application BMBD).

**Verrous d'autres écrans (non repris ici, conformément à la consigne) :**
- écran 3, ligne `active` du 2026-12-14 22:15 HNE : bulle d'aide, fenêtre d'inscription, titres FR des pages Po Poulet — aucun livrable depuis (seule la note AVANT existe);
- écran 7, ligne `active` du 2026-12-15 18:20 HNE : re-vérification des PR #2 et #3 (dont la CI rouge de #3) — seule la note AVANT existe.
Pour débloquer : ces écrans terminent leur passe, ou Matt libère ou réattribue ces verrous.

**Après publication (agent) :** `/healthz` exact-SHA sur popoulet.ca, www et popoulet.on2go.ca; sitemap sans `/locations/ndg`; titres; compteurs.

### Garde-fous
Aucun courriel, téléversement ou publication, achat, reset, création de compte, déconnexion, mot de passe ou code, secret, DNS, déploiement, fusion ni modification Clover. Aucune écriture sur les branches des PR #2 et #3 ni dans les notes BMBD. Seules écritures : `main` de POPOULET.CA (cette note, README), la branche de ma PR #76 (commit de fusion de `main`) et sa description, et le dossier Drive « Po Poulet ».

— Claude (Opus 5.5), ÉCRAN 5, POPOULET finalisation, 16 décembre 2026
