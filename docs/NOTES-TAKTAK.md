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
