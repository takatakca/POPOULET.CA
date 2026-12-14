## État vérifié — 2026-12-12 04:40 HNE (Taktak / Claude)

| Élément | État | Preuve |
|---|---|---|
| popoulet.ca | **EN LIGNE, servi par l'app BMBD** | `/healthz` 200 `service=bmbd`, commit `2d547be0` (PR nº 46 de BMBD.CA), apex et www |
| Provenance | Décision Matt 2026-12-11 01:31 (domaines resto → clone BMBD/on2go) | `BMBD.CA/docs/ON2GO-SOUS-DOMAINES-2026-12-11.md` |
| PR nº 2 (cette branche) | Prête, non servie, DRAFT | Code `d966362` + `f26a67f`; Dockerfile vérifié en conteneur |
| Logo sur chaque page | 17 Ko (WebP 256 px) au lieu de 2,5 Mo | `src/config/business-seo.test.ts` |
| JSON-LD | Horaires 11 h–23 h ×7, logo, image, menu | idem |
| PP-11 | Résolu par les données | 17e dessert = Cheesecake CHOCOLAT CHIPS, indisponible puis retiré de Clover |
| Défauts LIVE Po Poulet (côté BMBD) | 7 relevés | `docs/LIVE-AUDIT-2026-12-12.md` § 2 |

— Taktak (Claude), 2026-12-12 04:40 HNE

---

## État vérifié — 2026-12-11 23:40 EST (ChatGPT)

| Élément | État vérifié | Preuve / réserve |
|---|---|---|
| Site public | **Vitrine Po Poulet active**, provenance du build non certifiée | La racine montre le menu, 193 articles, cueillette/livraison et deux emplacements; elle ne montre plus la page « bientôt disponible ». Aucun SHA de production lisible. |
| Routes de santé et menu | Non vérifiées publiquement | Le contrôle web n'a obtenu aucune réponse exploitable et ne fournit aucun code HTTP. Les deux routes existent dans la branche. SHA live inconnu. |
| PR #2 | OPEN / DRAFT / non fusionnée | HEAD e4944579f73c4020fcefb7adff02867e6ad89fcb; base e28d883b7e9ee34da5e53a526a07e2fc0db1b134. |
| CI HEAD e494457 | **2/2 SUCCESS** | Push 48859874299 et PR 48859885017; job verify et toutes étapes vertes, dont PostgreSQL 16, migrations, typecheck, tests, intégration commandes durables, build Node/Nitro et smoke test local. |
| Code vs catalogue | **Écart prouvé : source de branche ≤176; public 193** | Master 198 IDs; cloverItemMap = 176 mappings distincts tous présents/available=true dans le snapshot; 22 non mappés, donc indisponibles avec withClover. La vitrine annonçant 193 ne correspond pas à ce snapshot de branche. SHA de prod inconnu; ne pas toucher au catalogue avant identification du build. |
| Logo de marque | **Fichier présent sur la branche** | public/brand/po-poulet-logo.png, blob 8096917be387b4ef38f2c2c8ea1eb4f882cd6cc4, 2 553 564 octets. Ancienne note « binaire non poussé » dépassée; affichage public non vérifié. |
| Déploiement | Non prouvé | Seul workflow = verify-branch.yml; aucun workflow de déploiement ni Dockerfile racine. Aucune ressource Coolify/DNS/DB/backup/rollback attribuée de façon vérifiable. |
| Accès Drive | Bloqué par configuration de l'application | Plugin Google Drive = DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune pièce ni note Drive lue ou mise à jour. |

**Prochain gate de production :** opérateur/développeur doit identifier l'application Coolify qui sert réellement popoulet.ca, la correspondance DNS, le service PostgreSQL, la sauvegarde et le rollback; puis fournir/autoriser le SHA livré. Après cela seulement, vérifier les routes de santé, menu et catalogue mobile en lecture seule.

**Autres gates :** Clover nécessite MFA de Matt; ne pas recréer les 19 items déjà inventoriés. Variantes et taxes encore à certifier. Huit écarts Uber et profil Skip NDG demandent portail/ID autorisé; DoorDash 27982486 reste interdit. Mapping précédent : 138/198 fiches avec visuel contrôlé, 60 sans visuel et quatre photos principales de parts à compléter; matrice allergènes et recettes doivent venir de la cuisine. Décisions métier PP-02, PP-09, PP-10, PP-11, PP-17 à trancher dans leurs sources officielles. Fiches Google/Apple nécessitent accès propriétaire et autorisation d'écriture.

Aucune fusion, publication, opération marchande, commande, achat, transaction, modification de compte, secret, reset, déconnexion ou courriel dans cette reprise. Attribution horodatée : ChatGPT @ ChatGPT — 2026-12-11 23:40 EST.

---

# État du projet — 2026-12-06

## Vérification du déploiement — 2026-12-11 14:30 EST

| Élément | État courant | Preuve |
|---|---|---|
| Site public | **NON LIVE** | La racine affiche « Notre nouveau site arrive bientôt » et un lien On2Go; aucun SHA Po Poulet n'est visible. |
| `/healthz` et `/menu` | non vérifiés | Le contrôle web ne parvient pas à obtenir de réponse exploitable; une note antérieure indique `/healthz` 404. |
| PR #2 | ouverte / brouillon | HEAD courant `7c7f4f47adf5b831963e7a42ffa74773f96cf331` (documentation seulement); SHA de code applicatif candidat `359e34c4c92359fc024d0868222b4d002ec329d7`; base `e28d883b7e9ee34da5e53a526a07e2fc0db1b134`. |
| CI | candidate verte; documentation en cours de validation | Runs push `48801854563` et PR `48801857786` sur le code `359e34c` : SUCCESS. Runs `48859554848` et `48859564572` sur le commit documentaire `7c7f4f4` encore en cours au dernier relevé. |
| Déploiement GitHub | aucun workflow de déploiement versionné | Le seul workflow trouvé est `.github/workflows/verify-branch.yml`. |
| Coolify / DNS | **non certifié** | Le WORKLOG mentionne une cible localisée via DNS, mais aucun record, IP, nom de ressource ou identifiant d'application n'est enregistré. |
| Artefact de build | à confirmer dans Coolify | Aucun Dockerfile à la racine dans le tree actuel; README et CI documentent Bun/Nitro Node. Configuration Coolify exacte inconnue. |
| Drive | non accessible dans cette session | Aucune connexion Google Drive exposée; aucune pièce Drive lue ou modifiée. |

**Décision :** ne pas marquer le projet LIVE et ne pas fusionner/déployer. Continuer seulement après preuve de l'identité de la ressource Coolify par le développeur responsable, correspondance DNS vérifiée, DB/sauvegarde/rollback et déploiement autorisé. Le SHA de production devra être lu sur le domaine public par `/healthz`, puis corroboré sur le menu et le catalogue mobile.


## État de finalisation — vérifié le 2026-12-10 à 17:36 EST

| Domaine | État | Preuve / réserve |
|---|---|---|
| Identité du dépôt | confirmé | `takatakca/POPOULET.CA`; `main` ne contient que deux fichiers; l'application est sur `taktak/site-v1`. |
| Revue de code | non finalisée | PR #2 ouverte, en brouillon, aucune approbation de déploiement. |
| CI candidate | verte avant cet audit | runs `48640383466` et `48640369306` SUCCESS sur le SHA `dbf0ce09ae05e5db94a2a5a793762b8d5f5e5bf2`; le nouveau commit documentaire doit repasser ses contrôles. |
| Site public | pas le nouveau site | `popoulet.ca` affiche toujours la page d'attente et le lien On2Go; SHA de production inconnu. |
| Clover catalogue | partiel | 19 nouveaux identifiants existent dans l'inventaire, mais aucun des 19 n'est dans la vitrine observée; 13 variantes sans prix marchand attesté; 19 associations fiscales sans preuve. |
| Paiement / stockage | non certifié en production | migrations et tests en PostgreSQL éphémère dans CI; aucune base live ni paiement réel attesté. |
| Visuels | incomplet | 138/198 ont au moins un visuel contrôlé; 60 sans visuel, quatre photos principales de gâteau à compléter; originaux premium absents. |
| Localisation / plateformes | incomplet | Google NDG montre encore les horaires 16 h–3 h; les boutiques publiques DoorDash/Uber/Skip ne sont pas authentifiées pour les liens voulus; aucune fiche Apple trouvée. |
| Sécurité/analytics | code prêt, prod non vérifiée | snippet fraude de marque et GA4 conditionné à un consentement distinct sont intégrés selon le suivi technique; recette publique après déploiement. |
| Concurrence | benchmark fait | Jack Le Coq (commande, bilinguisme, formats familiaux et allergènes) documenté et relu. |

**À retenir :** le code candidat a progressé et la CI de son SHA était verte, mais l'état public n'est pas la nouvelle application. Le projet ne peut pas être déclaré 100 % LIVE. Les points résiduels nécessitent l'accès marchand et la décision d'hébergement du propriétaire/développeur, des données de cuisine et plusieurs décisions métier.


## État du 10 décembre après 13 h 05 HNE

138/198 fiches avec une illustration vérifiée dans le brouillon, dont 134 photos principales et quatre visuels spécifiques au choix Gâteau Complet. 60 fiches restent entièrement à illustrer. Les [prix des 13 variantes](CLOVER_VARIANTES_13.csv) sont transcrits du maître, leur application chez le marchand reste à confirmer. [Neuf JPG historiques](PHOTO_RECOLTE_23_OCTOBRE_PARTIEL.csv) ont été récupérés. Les 10 originaux Po Poulet et les huit affiches du 23 octobre restent recherchés. Clover 0/19 certifié en production, attribution Coolify et révision servie encore ouvertes. [Preuves et état des contrôles](PREMIUM_AND_CLOVER_REVIEW.md).

## État au 10 décembre après 12 h 19 HNE

134/198 photos vérifiées. Le [relevé Clover](CLOVER_LIVE_19.csv) confirme 19/19 articles au prix de base et les huit paires de sous-marins 7/14 po. Les variantes de cinq articles et leur publication dans la vitrine restent ouvertes. Le 10 décembre, la route publique de Po Poulet `/healthz` a renvoyé HTTP 404. La cible Coolify, la révision servie et la recette de production restent à confirmer. Les états ci-dessous sont historiques.


| Élément | Existe | Confirmé fonctionnel |
|---|---|---|
| Code cloné de pppmtl, rebrandé | oui | tests 286/14 ignorés, tsc propre, build Nitro OK |
| Pages (/, /menu, /offers, /rewards, /order, /contact, /about, /locations, /franchise, /careers) | oui | SSR local : 200, téléphone présent, aucune fuite PPP dans le texte visible |
| Catalogue v3 (198 fiches, 19 catégories) | oui | généré par script, testé |
| Paiement Clover LIVE | code hérité | NON vérifié (clés absentes) |
| Base PostgreSQL | code hérité | NON vérifié (aucun déploiement) |
| Déploiement Coolify/Contabo | non | NON (délégué au développeur de Matt) |
| Logo et photos réels | logo candidat dans Drive, marqué « suggestion » ; photos web approuvées non confirmées | logo non intégré ; photos non publiées, approbation Matt requise |

Le projet n'est pas « complété à 100 % » : voir docs/BLOCAGES.md.

## État vérifié — 2026-12-08 (continuation ChatGPT)

| Élément | Existe | Confirmé fonctionnel |
|---|---|---|
| Auth TAKATAK OIDC côté serveur | oui | vérification OIDC/PKCE/JWKS présente ; compte persistant Po Poulet désactivé |
| Commandes PostgreSQL durables | oui | CI PostgreSQL 16 temporaire : migrations 0001–0004 ; 14 tests PG réels réussis sur HEAD a2279cd4 |
| CI du HEAD a2279cd4 | oui | run 47994693148 SUCCESS ; 301 tests et build réussis |
| Bulle d'aide flottante | oui | composant monté dans le shell Po Poulet ; CI du HEAD a2279cd4 réussie ; recette visuelle mobile encore requise |
| Politique de confidentialité | oui | réécrite FR/EN/ES pour refléter les fonctionnalités réellement activées |
| Demandes d'accès/rectification/suppression | instructions publiques | PAS de portail ou de workflow automatisé ; contact support@takatak.ca et vérification d'identité manuelle requise |
| GA4 / pixels / analytics tiers | non connectés | aucun suivi facultatif chargé ; consentement non demandé pour une fonction inactive |
| Inscription aux courriels d'offres | désactivée | formulaire inerte retiré ; consentement marketing persistant non implémenté |
| Descriptions des succursales | oui | heures 11:00–23:00 conformément à la décision Matt du 2026-12-06 ; ramassage seulement annoncé |
| Analyse concurrentielle | oui | Jack Le Coq documenté dans docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md |

Le nouveau code après le HEAD a2279cd4 (privacy disclosures, footer, SEO pickup-only et tests) attend la CI exacte du HEAD courant. Le dernier HEAD connu doit être relu dans PR #2 et le run GitHub Actions correspondant avant toute certification.

## Non certifié / dépendances restantes

- Clover LIVE : secrets absents/non vérifiés, aucune transaction réelle.
- PostgreSQL LIVE : seules les bases éphémères CI sont certifiées ; aucun test de restauration réelle.
- Déploiement Po Poulet : aucun environnement Coolify/Contabo certifié ; DEPLOYMENT.md interdit d'utiliser les cibles héritées PPP.
- Logo et photos officielles : toujours provisoires/manquants ; seuls les exports officiels fournis par Matt peuvent être publiés.
- DoorDash/Uber Eats : liens publics vérifiés non fournis ; 22 articles du catalogue toujours absents de Clover.
- Livraison directe : désactivée jusqu'à confirmation des zones et frais par Matt.
- Snippet anti-fraude : paquet/snippet Po Poulet officiel non accessible ; aucune substitution générique.
- Droits Loi 25 : traitement automatisé avec identité vérifiée et autorité TAKATAK non implémenté ; la page explique maintenant la demande manuelle sans fausse promesse.
- Consentement GA4 : activation dépend du oui de Matt ; aucun tracker facultatif n'est actuellement chargé.
- Vérification visuelle mobile, test des parcours navigateur FR/EN/ES, recette serveur et restauration réelle à faire.
- PR #2 reste brouillon ; aucune fusion, aucun déploiement, aucun courriel TERMINÉ.

- 2026-12-08 : le fichier Drive « Logo Po-Poulet suggestion.png » a été ouvert et inspecté visuellement ; il reste candidat et n'a pas été publié sans approbation explicite.

## Vérification publique du 10 décembre

La page publique popoulet.ca affiche encore l’annonce « Notre nouveau site arrive bientôt ». /healthz et /menu n’ont pas produit de réponse exploitable dans cette vérification, donc SHA LIVE inconnu. Le code du brouillon expose /healthz (service, commit), et la documentation prévient que les paramètres Coolify hérités sont ceux de PPP. La cible Po Poulet reste à obtenir avant toute recette LIVE. Côté visuels, les pages alternatives de pizzas sont des affiches avec prix ou des menus, et le poulet popcorn isolé n’est pas une preuve d’un combo. Aucun nouveau visuel conforme retrouvé ; 131/198. Le manifeste nominatif et le lot original ne sont pas retrouvés dans les sources accessibles. Un test CI vérifie la concordance source/catalogue généré et la signature WebP de chaque fichier référencé. Clover reste 0/19 LIVE en attente du relevé Matt. PR nº 2 brouillon.

## État de reprise — 2026-12-13 20:13 HNE

| Élément | État vérifié | Verdict |
|---|---|---|
| `popoulet.ca` | Instantané public : accueil 193 articles, menu 17 catégories / 196 produits, deux emplacements dont NDG, résidus `Appeler BMBD` et promo BMBD NDG | Accessible, mais marque/catalogue incohérents; pas de SHA frais |
| Production | Dernier `/healthz` exact connu le 12 décembre : `service=bmbd`, SHA `2d547be0f50e200a4da926d0d208ee5696ef772a` | Historique seulement; SHA actuel non certifié |
| Po Poulet PR #2 | OPEN/DRAFT, HEAD `52f5c6fea28091e720ca01892e68f75e259754b2`; CI push/PR SUCCESS | Candidate autonome non servie |
| BMBD PR #55 | OPEN/DRAFT, HEAD `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`; CI #348 SUCCESS 2/2 | Correctif marque/checkout prêt, non fusionné/non publié |
| Clover / canaux | 19 articles à certifier LIVE, 13 variantes, 8 écarts Uber, ID Skip non confirmé | Bloqué par MFA et portails propriétaires |
| Visuels / cuisine | 138/198 avec visuel vérifié au dernier mapping; 60 sans visuel, 4 photos de parts; matrice allergènes absente | Bloqué par originaux et cuisine |

**Verdict : NON FINALISÉ / NON CERTIFIÉ 100 % LIVE.** Voir `docs/FINALISATION-2026-12-13.md` pour les preuves, le benchmark et l'ordre de reprise.

## Mise à jour — 2026-12-13, reprise complémentaire

| Élément | État |
|---|---|
| PR #55 BMBD | OPEN/DRAFT, HEAD `50eb7f87c496da6c118fdb54c71c85e14e103910`, mergeable; logo Po Poulet + alerte fraude officielle ajoutés |
| CI PR #55 | Aucun run/status pour le nouveau HEAD; les anciens 2/2 concernent seulement `069c9c5`; **NON VÉRIFIÉ** |
| Alerte fraude | Snippet officiel du ZIP Drive intégré en composant React sur `/account`, `/checkout`, `/orders/:id`; pas de détection réelle d'appel |
| Logo | WebP 256, PNG 256 et OG 1200×630 ajoutés; header, marque, favicon, OG et API mobile adaptés |
| Catalogue | L'ordre « OUI À TOUT » valide le périmètre maître de 198 produits; la production BMBD affiche encore 193 accueil / 196 menu (3 promos téléphoniques) |
| Décisions PP-02/10/17 | Hochelaga reste non publié; prix variable affiché « Dès 10,00 $ » sans inventer de format; API mobile gardée dormante et non liée |

Le site public n'a pas changé : les correctifs de PR #55 ne sont ni fusionnés ni déployés. Verdict global : NON FINALISÉ / NON CERTIFIÉ 100 % LIVE.
