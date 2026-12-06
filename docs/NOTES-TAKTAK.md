# Notes de travail — site popoulet.ca

Signé : Taktak — 2026-12-05 (soir). Format avant–pendant–après.

## AVANT
- Dépôt : 2 fichiers (README, COMPANY-INFORMATION v3). Une seule issue, nº 1 « Build the brand website — brief » (fermée, sans commentaire, sans code). Aucune PR. Une branche : main.
- Drive lu : fiche maître Po Poulet, liste des 18, blocages et décisions, règles et état de la flotte (2026-12-05 21:58), catalogue maître v3, composant d'alerte fraude.
- Règles retenues : aucun achat ; aucun envoi externe sans « oui » de Matt par item ; LIVE seulement ; aucun WordPress ; MongoDB interdit (PostgreSQL sur Coolify seulement, si une base devient nécessaire) ; lire avant de saisir, conflit = STOP.

## PENDANT
- `scripts/parse-catalogue.py` : catalogue v3 → `data/menu.json` (198 produits, 19 catégories, prix d'affiche = prix en succursale ; plateforme = affiche × 1,20, non affiché).
- `data/company.json` : données canoniques (COMPANY-INFORMATION fait foi). Emplacements : Saint-Léonard publié, NDG publié sans heures, Hochelaga non publié (voir docs/BLOCAGES.md).
- `scripts/build.mjs` : site statique (accueil, menu avec recherche et filtres, emplacements, commander, mentions légales, 404, sitemap, robots, JSON-LD). Aucune dépendance, aucune base de données.
- `scripts/verify.mjs` : contrôle automatique. Chaque prix affiché = prix du catalogue ; téléphone, adresses, NEQ ; absence de « 24/7 », WordPress, Mongo, mode test ; alerte fraude présente sur /commander. Test négatif fait : un prix modifié à la main fait échouer la vérification.
- `Dockerfile` + `nginx.conf` prêts, jamais exécutés.

## APRÈS
- `npm run check` : build OK (6 pages, 198 produits), verify OK.
- Non fait, faute de décision ou d'accès : voir docs/BLOCAGES.md (PP-01 à PP-11).
- Aucun envoi externe, aucun achat, aucun déploiement.
- Prochaine étape naturelle : réponses de Matt sur PP-01, PP-02, PP-03, puis dépôt des photos Canva (PP-04).

---

## Mise à jour 2026-12-06 (clone pppmtl → Po Poulet) — Taktak

### AVANT
- Site statique v1. Ordre de Matt : copie conforme de pppmtl.com, puis changer seulement logo, nom, textes, menu, données.

### PENDANT
- Commit e7f7448 : copie pure du code pppmtl. Commit dc41d85 : identité, catalogue v3 (198 fiches), liens vérifiés seulement.
- Rebranding : nom Po Poulet partout, commandes « POP-… », marque unique (2 cuisines), pages À propos / Franchise / Carrières réduites à des faits (aucune histoire inventée), fichiers PPP (photos, logo, publications, rails DoorDash) retirés ou neutralisés, pages légales Po Poulet / Quadro Holdings Ltée, manifeste.
- Tests : 286 réussis, 14 ignorés ; tsc propre ; build Nitro réussi ; tests de fumée SSR : /, /menu, /offers, /rewards, /order, /contact, /about, /locations, /franchise, /careers répondent 200, téléphone (450) 999-4999 présent, aucun « PPP », « boisson », O'Crêpe ni Montréal-Nord dans le texte visible.

### APRÈS
- Non fait / non vérifié : Clover LIVE (PP-06), liens DoorDash/Uber (PP-03), logo et photos réels (PP-15), livraison (PP-14), prix de ramassage (PP-12), alerte fraude (PP-18), GA4 (PP-08), analyse concurrentielle (voir TASK_QUEUE).
- Le projet n'est PAS « complété à 100 % » : les points ci-dessus dépendent de Matt ou de clés/assets absents.
