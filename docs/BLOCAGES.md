## Mise à jour de reprise — 2026-12-11 23:40 EST

### PP-07 — la vitrine est désormais active, mais le SHA live n'est toujours pas prouvé

Le constat de 14:30 EST (« page d'attente / lien On2Go ») est dépassé. La racine publique montre maintenant la vitrine Po Poulet et annonce 193 articles, avec cueillette/livraison et deux emplacements. Cela prouve qu'une vitrine est servie sur le domaine, **pas** qu'il s'agit du build de la PR #2. Les contrôles web des routes de santé et de menu n'ont retourné aucune réponse exploitable ni code HTTP constaté. Le code branché contient ces routes; SHA de production inconnu.

La branche/PR #2 reste OPEN / DRAFT et non fusionnée au HEAD e4944579f73c4020fcefb7adff02867e6ad89fcb. Runs du même HEAD : push 48859874299 et pull_request 48859885017, tous deux COMPLETED / SUCCESS; chaque étape verify est verte, notamment PostgreSQL/migrations, tests, tests durables, build et smoke local. Ces runs ne publient rien.

Le fichier data/menu.json contient 198 produits uniques, mais la preuve de la source statique est maintenant exacte : cloverItemMap contient 176 affectations site uniques; les 176 identifiants sont présents dans le snapshot Clover et marqués available=true. Les 22 autres fiches n'ont pas de mapping et withClover les rend indisponibles; menuRepository les filtre. Cette branche peut donc exposer au plus 176 fiches, alors que popoulet.ca en annonce 193. Ce n'est pas explicable par le seul filtre de disponibilité de cette branche. Le domaine sert un autre build/catalogue ou une autre source; obtenir son SHA et son catalogue runtime avant toute correction. Le logo public/brand/po-poulet-logo.png est présent sur la branche (blob 8096917be387b4ef38f2c2c8ea1eb4f882cd6cc4, 2 553 564 octets); classer l'ancien blocage « binaire absent » comme dépassé, sans conclure sur son rendu live.

Le WORKLOG contient toujours une assertion « cible Coolify localisée (DNS) ». Aucun identifiant d'application, FQDN, record/IP, mapping vers PostgreSQL, sauvegarde ou rollback n'est disponible pour vérifier cette assertion. Le développeur/opérateur autorisé doit fournir ces éléments et conduire la publication; aucune action vers une cible supposée ni configuration PPP héritée.

### Accès / opérations externes

Google Drive est indisponible dans les outils utilisables parce que le plugin est DISABLED_BY_ADMIN / NOT_AVAILABLE; aucune modification ni connexion alternative. Clover n'a pas de connecteur disponible ici et le MFA est sous le contrôle de Matt; aucun secret lu, aucune fiche recréée. Les portails Uber/Skip/Google/Apple nécessitent les sessions appropriées; aucune écriture ou envoi externe. DoorDash 27982486 reste explicitement interdit de lien.

**Aucune fusion, déploiement, commande, achat, paiement, changement de compte/email, secret, reset, déconnexion ou courriel n'a eu lieu.** Le statut général reste PARTIEL / NON FINALISÉ tant que le SHA live et les gates externes ne sont pas prouvés. — Attribution ChatGPT @ ChatGPT, 2026-12-11 23:40 EST.

---

# Blocages et décisions en attente — Po Poulet (popoulet.ca)

## Mise à jour PP-07 — contrôle public du 2026-12-11 à 14:30 EST

Le domaine principal sert encore une page d'attente « Notre nouveau site arrive bientôt » et un lien On2Go. Aucun SHA public n'est visible; les routes `/healthz` et `/menu` ne fournissent pas de réponse exploitable dans le contrôle web de cette date. La PR #2 est toujours OPEN / DRAFT. CI verte sur le candidat ne signifie pas déploiement.

La ligne active du WORKLOG Taktak mentionne une cible Coolify « localisée (DNS) », mais sans record DNS, FQDN, IP, ID de ressource/application Coolify ni correspondance avec la base PostgreSQL. Le statut PP-07 reste donc **bloqué / non certifié** tant que le développeur responsable ne confirme pas précisément la cible. Aucune configuration PPP héritée ne sera utilisée.

Vérification de l'arbre GitHub à la tête `359e34c` : seul workflow `verify-branch.yml`; aucun workflow de déploiement; aucun `Dockerfile` à la racine. La chaîne Bun/Nitro est testée en CI locale à runner, pas sur Coolify. Ne pas dire « Dockerfile prêt » comme fait actuel sans l'ajouter et le tester dans un changement distinct.

Les runs `48801854563` (push) et `48801857786` (PR) sont SUCCESS sur le SHA de code candidat `359e34c`. Le HEAD PR/branche ultérieur `7c7f4f4` est documentaire seulement; ses runs `48859554848` et `48859564572` étaient en cours au dernier contrôle. Aucun changement de main, aucune fusion ni publication. Prochaine action de déploiement : obtenir l'identifiant de ressource Coolify, la correspondance DNS et la preuve de PostgreSQL/sauvegarde/rollback du développeur de Matt; après son déploiement autorisé, vérifier le SHA exact via `/healthz` et le corroborer avec `/menu` et le catalogue mobile.


## Réconciliation des blocages — état au 2026-12-10 17:36 EST

Cette section prévaut sur les lignes historiques plus anciennes ci-dessous lorsqu'elles indiquent encore qu'une décision ou un travail de code est en attente. Elle ne vaut **pas** preuve de production.

| Point | État courant vérifié | Ce qui reste |
|---|---|---|
| PP-05 / PP-18 — alerte fraude | **Code fait** selon `TASK_QUEUE.md` : snippet officiel Po Poulet intégré depuis le fichier de marque, sur connexion, inscription, paiement et confirmation. | Vérifier le rendu sur le vrai domaine après déploiement; la CI ne remplace pas cette recette. |
| PP-08 — GA4 | **Code fait** selon `DECISIONS.md` et `TASK_QUEUE.md` : GA4 ne se charge qu'après consentement distinct préalable, choix horodaté et révocable. | Recette publique de la bannière et de la révocation une fois le site déployé. |
| PP-12 — prix | **Décision et code faits** : ramassage web ×1,15; livraison web ×1,20. | Vérifier les montants sur un environnement marchand autorisé sans commande réelle. |
| PP-14 — livraison | **Décision et code faits** : frais fixes 5,00 $, 12 FSA, rayon 6 km, NDG seulement (règle PPP maître reprise). | Recette de production et validation opérationnelle avant activation. |
| PP-15 — logo/photos | Logo approuvé par Matt et fichier `public/brand/po-poulet-logo.png` présent dans l'arbre de la branche de PR. | Affichage du logo en production non vérifié; 138/198 fiches ont un visuel contrôlé, 60 n'en ont aucun et quatre attendent leur photo principale. |
| PP-06 — Clover / paiement | Code présent; CI utilise PostgreSQL 16 éphémère. Aucun paiement réel et aucune base de production attestés. | Compte marchand et paramètres sécurisés posés par le propriétaire dans la cible Po Poulet; recette contrôlée distincte. Ne pas envoyer de secrets dans le chat. |
| PP-07 — déploiement | PR #2 ouverte en brouillon; aucun SHA public confirmé; page d'attente publique. Déploiement délégué au développeur de Matt. | Identifiant exact de l'application Coolify Po Poulet, base PostgreSQL, sauvegarde/rollback et coordination du développeur. |
| PP-16 — 19 articles marchands | 19 identifiants et prix de base présents dans l'inventaire On2GO; 19 absents de la vitrine observée; zéro groupe rattaché dans le relevé; 13 valeurs de variantes encore sans preuve. | Authentification Clover par Matt, rattachements des variantes, taxes des 19 et publication contrôlée. Aucun doublon à créer. |
| PP-03 — liens de plateforme | DoorDash 27982486 explicitement interdit; lien client 41946420 non vérifié; boutique Uber Eats Po Poulet non trouvée; magasin Skip NDG non rapproché. | Export/portail marchand authentifié et confirmation d'identité; ne pas deviner ni publier de lien. |
| PP-04 — visuels | 134 visuels principaux + quatre images de gâteau entier contrôlés; 60 fiches sans image; manifeste et originaux Po Poulet du 23 octobre manquants. | Retrouver les sources originales approuvées et vérifier chaque fiche/portion/variante. |
| PP-02, PP-09, PP-10, PP-11, PP-17 | Décisions ou sources métier encore absentes : statut/adresse Hochelaga, portée 198 articles, format du prix de base, dessert manquant, API mobile héritée. | Décision de Matt/Pierre ou donnée maître correspondante. |
| Données cuisine/allergènes | Factures Sysco rapprochées à dix références et 56 fiches candidates; recettes, portion et marque servie non confirmées. Aucun tableau allergène fiable dans le catalogue. | Validation cuisine et matrice allergènes officielle; ne rien inventer. |
| Fiches locales | Code aux horaires 11 h–23 h; Google NDG affichait encore 16 h–3 h au contrôle du 10 décembre. Apple Maps : aucune fiche Po Poulet trouvée publiquement. | Mise à jour dans les comptes Google/Apple autorisés; action externe non faite. |

Le domaine `popoulet.ca` affiche encore la page d'attente. Tant que l'application cible, PostgreSQL LIVE, les réglages Clover et le déploiement délégué ne sont pas certifiés, **ne pas annoncer 100 % ni activer le paiement**.


Signé : Taktak — 2026-12-05. Règle du groupe : conflit entre sources = STOP et demande à Matt, jamais deviner. Chaque ligne indique ce que le site fait en attendant.

| Code | Sujet | Conflit / blocage | Ce que le site fait | Décision requise |
|---|---|---|---|---|
| PP-01 | Heures NDG (6280 av. Somerled) | Résolu par la décision de Matt du 2026-12-06 : 11:00–23:00, tous les jours, pour Po Poulet NDG. Les anciennes fiches 16:00–3:00 ne prévalent pas sur cette décision. | Le code affiche 11:00–23:00 pour NDG. | Aucune décision supplémentaire ; corriger les fiches externes seulement avec autorisation d'envoi. |
| PP-02 | Hochelaga (3583 rue Sainte-Catherine E) | Statut : fiche maître = « en pause / fermé, ne pas utiliser » (conflit pause vs fermé non tranché) ; fichier des blocages = déménagement vers 5839 Jean-Talon E. Code postal : H1W 2E6 (COMPANY-INFORMATION, fiche annuaire) contre H1W 3E4 (README et issue nº 1). | Emplacement non publié (`published:false` dans `data/company.json`). Code postal du README retiré. | Matt ou Pierre : ouvert, en pause ou fermé ? Bon code postal ? |
| PP-03 | Liens de commande DoorDash et Uber Eats | Aucune URL publique vérifiée dans les sources lues (magasins DoorDash 27982486 et 41946420 connus, URL non confirmées). | Boutons absents ; commande par téléphone. `orderLinks` dans `data/company.json` à remplir. | URL publiques confirmées. |
| PP-04 | Photos officielles | [138 sur 198](PHOTO_MAPPING_REVIEW.csv) ont au moins un visuel vérifié, dont quatre uniquement pour Gâteau Complet. | 60 fiches sont entièrement sans visuel et quatre attendent encore leur photo principale. | Retrouver les originaux du 23 octobre et contrôler la portion et la variante des 64 photos principales restantes. |
| PP-05 | Snippet d'alerte fraude officiel de la marque | Le paquet officiel (Drive 1CJJbQtG2Vgi5cYjKo9ixXF85J00ThTQa, zip de 28 snippets) n'est pas lisible depuis cette session. | `src/fraud-alert.html` dérive du composant takatak.ca du 2026-10-30, texte personnalisé Po Poulet, intégré sur /commander. | Remplacer par `alerte-fraude-popoulet.html` du zip si différent. |
| PP-06 | Commande en ligne avec paiement (Clover) | Le code de commande, le stockage PostgreSQL durable et les tests d'intégration existent maintenant. Les clés Clover LIVE et la configuration de production restent hors dépôt et ne sont pas vérifiées. | La CI utilise PostgreSQL temporaire ; aucun paiement réel n'est activé ni testé. | Matt : clés LIVE déposées par le propriétaire dans Coolify, autorisation de recette et compte marchand prêt. |
| PP-07 | Déploiement | Contabo : serveur revenu le 2026-12-05 ; réparation et déploiements délégués au développeur de Matt (ne pas relancer). Brief nº 1 : ne pas déployer. | Aucun déploiement. `Dockerfile` prêt, jamais exécuté. Livraison par PR, non fusionnée. | Matt : fusionner et déployer quand il le décide. |
| PP-08 | Analytique GA4 (G-7BFBQEJ4DP) | Décision requise de Matt avant d'activer GA4 ou un outil de suivi facultatif. Aucun GA4, pixel publicitaire ou analytics tiers n'est connecté. | La bannière globale de faux consentement a été retirée ; aucun suivi facultatif n'est chargé. Les préférences marketing ne sont pas persistées et les courriels d'offres sont désactivés. | Matt : oui/non pour GA4 ; si oui, consentement distinct préalable, preuve du choix et révocation à implémenter avant chargement. |
| PP-09 | Portée du menu | Le catalogue maître v3 contient 198 fiches (pizza, tacos, sous-marins, etc.) ; DoorDash NDG de référence a 173 items. | Les 198 fiches affichées, comme le flux Merchant Po Poulet. | Matt : confirmer que les 198 vont sur popoulet.ca. |
| PP-10 | Prix « dès » | Pour les produits avec formats (pizza, poutine…), le catalogue donne un prix de base et des formats d'affiche ; le format du prix de base n'est pas nommé (ex. Pizza Napolitaine : base 10,00 $, puis 10" 13,99 $). | Affichage « dès 10,00 $ » + formats listés. Aucun prix modifié. | Matt : nommer le format du prix de base. |
| PP-11 | **RÉSOLU 2026-12-12 (données)** | L'en-tête « Desserts (17) » ne liste que 16 fiches ; le total reste 198. | Le 17e dessert est « Cheesecake CHOCOLAT CHIPS » (Clover `XKXMJ1EQ0XT9T`, 8,25 $) : `available=false` dans l'instantané Clover du 2026-10-29 et marqué « Retrait » dans `docs/CLOVER_ECART_NET_20.csv` (absent de l'inventaire Clover actuel). Les 16 fiches affichées sont correctes ; « (17) » est un en-tête périmé. Aucun changement de code. | Aucune. — Taktak (Claude) |
| PP-12 | Prix du site vs règle v3 | Clover = prix d'affiche. La règle v3 donne plateformes ×1,20 et ramassage app ×1,15 (Matt), mais la règle 3 dit ramassage = affiche. | Le site affiche et facture les prix Clover/affiche. Les multiplicateurs sont codés (`src/lib/price-rules.ts`), non appliqués au paiement. | Matt : le ramassage web est-il à ×1,15 ou à l'affiche ? |
| PP-13 | Heures NDG (résolution) | Décision de Matt du 2026-12-06 : 11:00–23:00 partout, y compris Po Poulet NDG. | Le code de la succursale NDG et Saint-Léonard utilise 11:00–23:00 ; descriptions SEO ajustées pour ne promettre que le ramassage. | Aucun blocage interne ; corrections de fiches externes nécessitent l'accord d'envoi de Matt. |
| PP-14 | Livraison par le site | Zones FSA et frais hérités de PPP non confirmés par le propriétaire. | Livraison directe désactivée ; les descriptions SEO annoncent maintenant le ramassage seulement. | Matt : zones et frais de livraison, avant activation. |
| PP-15 | Logo et photos web officiels | Le Drive contient Logo Po-Poulet suggestion.png (fichier visuellement inspecté, personnage poulet en uniforme bleu et lettrage Po Poulet). Le nom du fichier le marque comme suggestion ; approbation finale de Matt non trouvée. Photos de plats approuvées pour le site toujours non confirmées. | Logo candidat conservé dans Drive, non intégré au site ; aucune photo de plat publiée. | Matt : confirmer ou refuser le logo candidat ; fournir/autoriser les photos web finales. |
| PP-16 | Articles v3 nº 4–22 du marchand On2GO.ca | [Relevé du 10 décembre](CLOVER_LIVE_19.csv) : 19 identifiants confirmés au prix v3, dont huit 14 po distincts des 7 po. Les 13 valeurs de variantes de cinq articles restent à vérifier. | Aucun des 19 identifiants observé sur le menu public Clover. Les trois promotions nº 1–3 sont réservées au téléphone. Gâteau Oréo reste à 7,99 $. | Vérifier les rattachements des variantes et la publication dans la vitrine. Les 19 articles existent déjà. |
| PP-17 | Application mobile MontrealHub | L'API mobile (`/api/mobile/v1`) vient du clone ; il n'y a pas d'application Po Poulet. `public/app-return.html` retiré. | API conservée telle quelle, non liée depuis le site. | Matt : la garder ou la retirer. |
| PP-18 | Fraude (issue nº 1) | Le brief exige le snippet officiel « appel en cours » Po Poulet sur les pages sensibles. Le paquet de snippets Drive n'a pas pu être inspecté et l'issue demande le snippet propre à la marque. | Aucun snippet générique ne sera substitué ; pas de prétendue couverture des pages login/paiement/confirmation. | Obtenir le snippet Po Poulet officiel et l'intégrer/tester sur les pages sensibles. |

## En attente d'un « oui » de Matt (aucun envoi fait)

- Courriel de corrections Pages Jaunes v2 (prêt, attend « envoie »).
- Les liens du site sur les fiches Yellow Pages sont faux (NDG → pppmtl.com/marques/pouletpoulet, SL → pppmtl.com/marques/bolon) ; la fiche Google Maps NDG affiche clover.com au lieu de popoulet.ca. Corrections aux plateformes = envois externes, non faits.


## Mise à jour technique — 2026-12-08
- CI du HEAD a2279cd4 : run 47994693148 SUCCESS (301 tests, build, migrations PostgreSQL de test et 14 tests PostgreSQL réels réussis).
- Modifications en cours de certification sur la tête ultérieure : politiques de confidentialité FR/EN/ES, page de demandes, liens de pied de page, suppression du formulaire d'inscription marketing inerte, retrait de la bannière analytique trompeuse, test de régression des disclosures et descriptions SEO ramassage seulement.
- Benchmark concurrent Jack Le Coq documenté dans docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md.
- Aucun déploiement ni paiement LIVE ; les clés, la recette, le snippet fraude officiel, les photos/logo officiels et 22 articles Clover restent des dépendances externes.


## Suivi technique — 2026-12-09 13:17 EST
- CI du HEAD précédent fc83888a : push 48010679715 et PR 48010688845 FAILURE. Diagnostic du job 147287604886 : installation, PostgreSQL/migrations et typecheck PASS ; tests 304/305 PASS, échec unique dans src/lib/__tests__/privacy-pages.test.ts : assertion de casse « l'identité… » contre HTML « L'identité… » ; intégration PostgreSQL durable et build ignorés après échec.
- Correctif sur taktak/site-v1 : commit 578b7af8936869c67d8560cfa376522f351a1168, assertion rendue insensible à la casse avec toLowerCase(), le contenu exact reste vérifié. Après push, aucun run push/pull_request n'était encore retourné ; PR #2 DRAFT, mergeable=false lors du contrôle. CI verte non acquise.
- À faire : vérifier le déclenchement/retour CI exact du commit 578b7af ; réparer tout échec, certifier test PostgreSQL durable + build. Ensuite contrôler catalogue/22 articles Clover, prix par canal et parcours commande ; aucun changement de prix ni activation LIVE sans preuve et approbation propriétaire.
- Aucune fusion, aucun déploiement, aucun paiement ou envoi externe. Interdiction DoorDash Po Poulet NDG respectée. — signé : ChatGPT @ ChatGPT · 2026-12-09 13:17 EST


## Vérification CI et reprise — 2026-12-09 17:15 EST
- PR #2 tête vérifiée : a8f2966309c0deb3193c381f734e4780a34f8937, branche taktak/site-v1, DRAFT, ouverte, non fusionnée. Elle inclut le correctif de test 578b7af8936869c67d8560cfa376522f351a1168.
- Run #52 push 48372326847 / job 148547600537 : SUCCESS. Run #53 pull_request 48372339046 / job 148547646150 : SUCCESS. Logs des deux jobs relus : bun install, PostgreSQL/migrations, typecheck, 38 fichiers tests (305/305 PASS), tests commandes durables PostgreSQL (7/7 PASS), build client/SSR/Nitro PASS. Aucun log d'erreur.
- Audit code : data/menu.json compte 198 articles, catégorie Desserts déclarée 17 / présente 16 ; docs/CLOVER_ADD_ITEMS.csv contient 22 lignes à traiter dans Clover. Images produit null. Benchmark Jack Le Coq déjà documenté.
- Blocages persistants : comparer dessert manquant à la source maître et aux identifiants Clover ; créer les 22 articles nécessite accès marchand autorisé ; photos plats et logo final nécessitent assets et approbation ; liens Uber Eats/Skip à vérifier ; PostgreSQL et clés Clover LIVE, compte marchand, cible hébergement et recette client à certifier. Pas de preuve de production.
- Aucun changement Clover, paiement, transaction, fusion, déploiement ou envoi externe. La PR reste DRAFT. Interdiction DoorDash Po Poulet NDG strictement respectée. — signé : ChatGPT @ ChatGPT · 2026-12-09 17:15 EST

## Mise à jour — 2026-12-10 01:45 EST (oui à tout de Matt)
- Décisions Matt 01:26 EST : OUI À TOUT, exécuter les 11 points, ne plus demander point par point (voir docs/DECISIONS.md).
- PP-12 RÉSOLU (code) : ramassage web ×1,15, livraison web ×1,20 — déjà appliqués (cart.ts, orders.ts) ; commentaire périmé corrigé. Tests prix verts.
- PP-14 RÉSOLU : zones/frais = PPP maître (5,00 $ fixe, 12 FSA, 6 km, NDG) — vérifiés identiques à pppmtl.com main le 2026-12-10.
- PP-01/PP-13 (code) RÉSOLU : NDG 11:00–23:00 dans data/company.json + locations.ts ; corrections Google/Apple RESTENT (navigateur, « oui » acquis).
- PP-05/PP-18 RÉSOLU (code) : snippet officiel Po Poulet lisible et intégré (public/fraud-alert-popoulet.html verbatim + src/components/fraud-alert.tsx sur connexion/inscription/paiement/confirmation, snooze 30 j, TakatakScamWarning). Tests 5/5.
- PP-08 RÉSOLU (code) : GA4 G-7BFBQEJ4DP OUI avec consentement distinct préalable Loi 25 (choix horodaté, révocable « Gérer les témoins ») ; privacy.html FR/EN/ES mise à jour ; tests 6/6. GA4 ne se charge qu'après acceptation.
- PP-15 PARTIEL : logo officiel approuvé et intégré en code (public/brand/po-poulet-logo.png, 800×800 optimisé) — MAIS le binaire n'a pas pu être poussé par le connecteur GitHub (refuse le binaire, prouvé par test d'encodage 256 o → 384 o). Fichier prêt dans le clone local (commit a5c51bf) et dans Drive (« Logo Po-Poulet suggestion.png »). PROCHAINE SESSION GIT AVEC ACCÈS PUSH : pousser public/brand/po-poulet-logo.png sur taktak/site-v1, puis vérifier la tête. Photos des plats : 10 premium locales + 73 assiettes Canva, mapping visual_ref à faire (photos réelles seulement).
- PP-03 PARTIEL : DoorDash magasin 27982486 INTERDIT de lier (test brands.test.ts + interdiction interne — ancienne commande NDG). Magasin 41946420 : URL publique à confirmer. Uber Eats : aucune boutique « Po Poulet » trouvée publiquement le 2026-12-10 (les fiches 6280 Somerled sur Uber Eats sont d'autres marques, fermées). Aucun lien mis en ligne.
- PP-06/PP-07 — NOTE PRÉCISE UNIQUE (ce qui manque vraiment) : AUCUNE cible Coolify Po Poulet n'existe dans les notes GitHub/Drive (DEPLOYMENT.md décrit le déploiement PPP, pas Po Poulet). Manquent : (a) la cible Coolify Po Poulet (application + domaine popoulet.ca + PostgreSQL) à créer ; (b) la confirmation par le propriétaire que les clés Clover LIVE (CLOVER_MERCHANT_ID, CLOVER_ECOMM_PRIVATE_KEY, CLOVER_WEBHOOK_SECRET, CLOVER_API_TOKEN) et DATABASE_URL sont posées dans Coolify — le coffre n'a pas été ouvert par cette session, aucune valeur lue ni copiée. Le reste (code, Dockerfile, migrations 0001–0004, CI) est prêt ; le déploiement reste délégué au développeur de Matt (PP-07) et la recette LIVE attend son feu vert.
- PP-11 (tableau d'allergènes réel) : aucune donnée allergène au catalogue v3 (198 fiches, champ image null, pas de champ allergène) — le tableau réel doit venir de la cuisine ; /allergens garde « appeler la cuisine avant de commander », aucune donnée inventée.
- Code poussé : 14 fichiers texte, commit distant 4cec98f5 (+ test d'encodage 20b124a et retrait b25ab7e). Tests locaux 302 réussis / 14 ignorés, tsc propre, build Nitro OK. CI du nouveau HEAD à certifier. Aucun paiement, achat, déploiement ni envoi externe. PR #2 reste DRAFT.

## Vérification publique des liens + correction 2e ronde — 2026-12-10 ~01:58 EST
- Vérification publique (recherche seule, aucune écriture ni connexion) livrée par le sous-agent de vérification :
  - DoorDash NDG 27982486 : page VÉRIFIÉE en direct — https://www.doordash.com/store/Po-Poulet-NDG-Montr-al-27982486/ — menu visible et complet, note 3,2 (20+), heures affichées 16 h 30 – 2 h 55, statut « Temporarily closed » au crawl. Écart d'adresse : DoorDash affiche 6284 av. Somerled (adresse d'O'Crêpe), pas 6280. ⚠️ RESTE INTERDIT DE LIER (test brands.test.ts + interdiction interne) — la vérification ne change pas la règle.
  - Doublon possible à clarifier : une deuxième fiche « Poulet Poulet » au 6280 av. Somerled (heures 11 h 00 – 22 h 40, note 3,9) : https://www.doordash.com/en-GB/store/poulet-24-7-montr%C3%A9al-nord-28719392/ — nom différent, même cuisine ; à clarifier avant de figer les orderLinks.
  - DoorDash 41946420 : NON TROUVÉ publiquement (aucun résultat) ; aucune URL devinée — vérification à faire côté tableau de bord marchand DoorDash.
  - Uber Eats : AUCUNE boutique « Po Poulet » trouvée publiquement (ni NDG ni Saint-Léonard) ; les résultats « Poulet Poulet by Pizza Pizza » sont une autre chaîne — ne pas utiliser. Boutique pilote non publiée/trouvable ; vérifier côté compte Uber Eats.
  - Google Maps NDG : heures 16 h – 3 h CONFIRMÉES (place_id 1206550197985560, 7 j/7) — correction vers 11 h–23 h toujours à faire (navigateur, « oui » acquis). Corroboré par Clover (4:00 PM – 3:00 AM) et DoorDash. La fiche Google classe l'endroit « Dessert Shop » (identité Gâteau Montréal mélangée).
  - Apple Maps : AUCUNE fiche Po Poulet trouvée par recherche publique — vérification directe dans Apple Maps requise.
  - popoulet.ca : répond en direct mais page « coming soon » seulement (« Notre nouveau site arrive bientôt » + lien vers on2go.ca).
- Correction 2e ronde BMBD (2026-12-10) : créer dans Clover les 19 SEULEMENT (nº 4–22) ; les 3 promos ne se créent PAS ; Gâteau Oréo reste à 7,99 $. La consigne initiale du navigateur (22 + Oréo 8,00 $) a été corrigée avant toute création. PP-16 et TASK_QUEUE mis à jour en conséquence. Aucun lien mis en ligne.

## Clover : connexion bloquée par l'authentificateur — 2026-12-10 ~02:08 EST
- Tâche navigateur Clover (marchand On2GO.CA, compte takatak.ca@gmail.com) BLOQUÉE à la connexion : mot de passe accepté, mais Clover exige le code à 6 chiffres de l'application d'authentification — le service de connexion n'a pas pu compléter cette étape (deux tentatives, flux de connexion toujours tenu). RIEN n'a été créé ni modifié : aucun des 19 articles, aucune promo, prix Oréo intact à 7,99 $.
- Il faut le code actuel de l'application d'authentification de Matt pour le compte Clover takatak.ca@gmail.com (ou qu'il le tape lui-même dans l'onglet Clover ouvert). Dès le code fourni, la tâche reprend : vérifier l'inventaire en direct, créer les 19 (nº 4–22), sans doublon.

## Blocages de clôture — 2026-12-13 20:13 HNE

1. **BMBD release gate :** PR #55 (`069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`) OPEN/DRAFT, CI `49179571918` SUCCESS 2/2, review/autorisation écrite requise avant merge. Aucun déploiement.
2. **Coolify :** app partagée BMBD `td7hwku7bjyfq5gb82fotapc`. Dernier credential gate actif #230 échoué avec `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Runs #285/#286/#287 skipped; présence actuelle inconnue. Secret jamais lu ni demandé dans le chat.
3. **SHA LIVE :** le dernier `/healthz` positif exact remonte au 12 décembre et servait `2d547be0f50e200a4da926d0d208ee5696ef772a`; le lecteur web ne donne pas de réponse HTTP fraîche le 13 décembre.
4. **Résidus de marque :** instantané public montre Po Poulet NDG, cuisine et carte Somerled, 2 emplacements, `Appeler BMBD`, 3 promotions téléphoniques BMBD/NDG; PR #55 non déployée.
5. **Catalogue :** accueil 193 vs menu 196; 17 catégories. Le feed Clover n'est pas certifié; 19 articles et 13 variantes à vérifier sans doublon après MFA.
6. **Marketplaces :** 8 écarts Uber; magasin Skip NDG à identifier; DoorDash 27982486 interdit de lien.
7. **Cuisine et visuels :** dernier mapping 138/198, 60 sans visuel, 4 photos principales de parts manquantes; allergènes réels à fournir par cuisine.
8. **Fiches/choix Matt :** Google Business et Apple Maps; PP-02 Hochelaga, PP-09 périmètre 198, PP-10 libellé « dès », PP-17 API mobile. PP-11 est résolu (16 desserts exacts après retrait du Cheesecake CHOCOLAT CHIPS).

Aucun courriel, achat, paiement, commande, modification Clover, secret, reset, DNS, merge ou déploiement effectué.

## Reprise complémentaire — blocages actualisés (2026-12-13)

1. **BMBD PR #55 :** HEAD `50eb7f87c496da6c118fdb54c71c85e14e103910`, OPEN/DRAFT/mergeable. Le logo Po Poulet et le snippet antifraude officiel sont ajoutés, mais aucun run/status CI n'existe pour ce HEAD. Les 2/2 verts appartiennent à l'ancien HEAD `069c9c5`; revue et CI à refaire avant merge.
2. **Coolify :** toujours bloqué par le dernier gate actif connu #230 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les runs suivants sont skipped; état actuel inconnu.
3. **Catalogue :** le périmètre maître 198 est autorisé par « OUI À TOUT »; le public affiche 193 à l'accueil et 196 au menu. Les 3 promotions téléphoniques ne sont pas des produits Clover. Reste à intégrer/réconcilier les 198 sans doublons et sans gonfler les compteurs par les promos.
4. **Clover :** 19 produits déjà présents; 13 variantes/prix/taxes à vérifier par MFA. Ne pas recréer les 19 ni les 3 promotions téléphoniques.
5. **Photos :** 138/198 dernier mapping; 60 visuels et 4 photos principales de parts manquants. Recherche Drive/Library sans nouveaux fichiers image. Cuisine/originaux requis; pas d'images générées.
6. **Marketplaces / fiches :** 8 écarts Uber, Skip non identifié; DoorDash 27982486 interdit. Google Business/Apple Maps et heures 11–23 approuvées mais portail/session propriétaire requis.
7. **Fraude :** snippet officiel intégré au HEAD PR #55, mais non testé/déployé; vérification CI requise. Le navigateur ne peut pas détecter un appel en cours.

Décisions opérationnelles : PP-02 Hochelaga non publié tant que la fiche maître reste en pause/fermée et que l'adresse est contradictoire; PP-09 198 produits approuvés comme périmètre; PP-10 libellé « Dès 10,00 $ » pour base sans format explicite; PP-17 API mobile dormante/non liée. PP-11 reste résolu.
