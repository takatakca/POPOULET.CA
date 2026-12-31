## Contrôle TanStack du 25 décembre 2026

Base validée à `5bd4b6b60ceddfcf8108dc9d92c0a49f8a8ace90`. La branche `fix/tanstack-release-20261225` reprend le correctif de dépendances de la famille PPP. Le contrôle local compare les versions, le verrou et le composant d’erreur avant et après retrait de la seule annotation de type. La CI de la PR doit confirmer la compilation. Le déploiement du domaine et la validation commerciale restent séparés.

## Suivi des commandes selon les plateformes confirmées — 2026-12-20

La route `/track` utilise les plateformes actives de la marque sur le domaine visité. La recette React hors ligne a reproduit les trois choix partenaires affichés sur Po Poulet et vérifié leur retrait. Le vrai formulaire DirectOrderLookup reste accessible. L’option Uber Eats pour BMBD et les trois plateformes enregistrées pour PPP ont également été vérifiées dans cette recette. Quatre tests de rendu couvrent Po Poulet, www, BMBD et PPP.

CI de la PR à consulter pour la vérification du build.

— Codex

---

## Répertoire public des centres — 2026-12-20

Le fichier d'origine et les quatre consommateurs avaient les mêmes blobs Git que dans Pita Libanais avant [le correctif de confidentialité](https://github.com/takatakca/pitalibanais.ca/commit/ff12bca7aa493f3539a80686c0c240031dbb9e36). Les 67 adresses publiées, leur ordre et leurs indicateurs de vérification correspondent exactement à la source. Le JSON livré contient huit champs par centre et un total de cinq emplacements en attente. Le rendu affiche la mention « Adresse à confirmer » sur les dix adresses partiellement vérifiées.

Le fichier complet est retiré de l'arbre courant. Les données de menu et le workflow compilé gardent les mêmes blobs. Le contrôle de concordance est hors ligne.

— Codex

---

## Smoke test du catalogue compilé — 2026-12-20

Le parseur de [la CI `b923391`](https://github.com/takatakca/POPOULET.CA/actions/runs/50673622297/job/156363067910) omettait `pizza-vegetarienne`. Le contrôle lit maintenant 176 identifiants de la source TypeScript et les rapproche de la table et de l'instantané Clover. La recette couvre les 173 articles actifs, les trois offres, les fichiers de photo et les miniatures pour le catalogue partagé et Po Poulet. Elle rejette les identifiants inconnus et les photos mal associées.

Les fichiers WebP Clover de `vege-burger` et `tacos-boeuf-viande-hache` sont absents de l'arbre Git. Le retrait des deux entrées obsolètes rétablit les images de secours existantes. Po Poulet conserve la photo approuvée du burger végé. Aucun prix, aucune disponibilité et aucune association Clover n'a été modifié.

— Codex

---

## Photos du catalogue mobile Po Poulet — 2026-12-20

Les deux hôtes Po Poulet affichent les 119 WebP déjà revus dans [la PR nº 2](https://github.com/takatakca/POPOULET.CA/tree/792bcab95c287534a696b6cef677d22234338d76) dans la réponse locale de `GET /api/mobile/v1/catalog`. Les 119 associations ont été rapprochées par identifiant Clover, dont 12 avec un slug de site différent. Chaque fichier a le même blob Git dans les deux branches. La recette a comparé les réponses hors ligne au code de départ sur Po Poulet, PPP et Mythos. Les 173 articles disponibles, leur prix et leurs conditions de commande sont conservés, et les trois articles sans affectation restent indisponibles.

La [CI de départ sur `340498eb`](https://github.com/takatakca/POPOULET.CA/actions/runs/50670711951/job/156353882854) échoue au smoke test sur `Unmapped catalogue item: pizza-vegetarienne` alors que l'article figure dans le catalogue TypeScript et la table Clover. Le workflow reste sous la revue en cours. Preuve locale seulement, sans lecture de production.

— Codex

---

## Reprise exacte — 2026-12-12 04:40 HNE (Taktak / Claude, écran 3)

**Production prouvée.** `https://popoulet.ca/healthz` et `https://www.popoulet.ca/healthz` → HTTP 200
`{"status":"ok","service":"bmbd","commit":"2d547be0f50e200a4da926d0d208ee5696ef772a"}` (relevé 09:19:43 UTC).
popoulet.ca est donc EN LIGNE mais servi par l'application **BMBD** (`takatakca/BMBD.CA`, PR nº 46 de BMBD),
marque `popoulet`, selon la décision de Matt du 2026-12-11 01:31 HNE (domaines resto servis par le clone
pppmtl/BMBD, alias `popoulet.on2go.ca`). DNS : popoulet.ca, www, coolify.takatak.ca et pppmtl.com → A
`209.145.49.63`. App Coolify nommée par les notes BMBD : `td7hwku7bjyfq5gb82fotapc`. Les « 193 articles »
publics viennent du menu partagé BMBD. Détail et preuves : `docs/LIVE-AUDIT-2026-12-12.md`.

**Cette branche (PR nº 2, DRAFT, non servie).** Code `d966362` (logo 17 Ko au lieu de 2,5 Mo, carte de
partage, horaires JSON-LD, titres FR d'abord, test) et `f26a67f` (`Dockerfile` vérifié localement :
conteneur healthy, `/healthz` 200 avec SHA exact, routes principales 200). Typecheck propre, 307 tests
réussis / 14 ignorés en local. CI GitHub : voir WORKLOG.

**PP-11 résolu par les données Clover du dépôt** (voir BLOCAGES).

**Ce qui demande Matt :** (1) quel build sert popoulet.ca (BMBD aujourd'hui, PR nº 2 prête) ; (2) Po Poulet
NDG affiché ou non (ce dépôt : deux adresses ; config BMBD : Saint-Léonard seulement « par ordre du
propriétaire » ; le LIVE affiche les deux de façon incohérente) ; (3) jeton Coolify BMBD pour redéployer ;
(4) Clover MFA, Google/Apple, portails livraison. Défauts Po Poulet visibles en LIVE (côté BMBD) : bouton
« APPELER BMBD », itinéraire « Bin Molle & Bin Dure, 6280 », titre `/locations` BMBD, pas de logo Po Poulet,
pas de bulle d'aide ni de fenêtre d'inscription, titres anglais sur pages FR.

**Ajout 05:30 HNE.** Correctif BMBD préparé et testé (pas d'accès en écriture à BMBD.CA, refusé) :
`docs/bmbd-patches/2026-12-12-alias-brand-residue.patch` + `docs/bmbd-patches/README.md` — enlève « APPELER BMBD »,
l'itinéraire « Bin Molle & Bin Dure », la bande d'avis Google BMBD et le titre `/locations` BMBD sur popoulet.ca.
Nouveau point Matt : la commande en ligne BMBD n'a qu'un point de préparation (NDG) ; « PO POULET NDG » en découle.

Aucune fusion, aucun déploiement, aucun paiement, aucune signature, aucun changement de compte, aucun courriel.
— Taktak (Claude), 2026-12-12 04:40 HNE

---

## Reprise exacte — vérification du 2026-12-11 23:40 EST (ChatGPT)

**État GitHub certain.** Dépôt `takatakca/POPOULET.CA`, branche `taktak/site-v1`, PR #2 ouverte / DRAFT / non fusionnée. HEAD = `e4944579f73c4020fcefb7adff02867e6ad89fcb`; base = `e28d883b7e9ee34da5e53a526a07e2fc0db1b134`. CI liée à ce HEAD : push [48859874299](https://github.com/takatakca/POPOULET.CA/actions/runs/48859874299) et pull_request [48859885017](https://github.com/takatakca/POPOULET.CA/actions/runs/48859885017), tous deux COMPLETED / SUCCESS. Leur seul job verify et toutes ses étapes passent : installation Bun, PostgreSQL 16 et migrations, typecheck, tests, tests PostgreSQL des commandes durables, build, build Node/Nitro et smoke test local compilé. Ceci prouve le build/test CI uniquement, pas le déploiement.

**État public révisé.** La racine `https://popoulet.ca/` affiche désormais la vitrine Po Poulet et un menu de 193 articles, avec cueillette/livraison et deux emplacements; l'ancienne note « page bientôt disponible + On2Go » est obsolète. Toutefois, le site public ne retourne pas de preuve lisible pour `/healthz` ni `/menu` via le contrôle web de cette reprise. Il n'y a donc ni code HTTP constaté par ce contrôle, ni SHA servi certifié. Les routes `/healthz` et `/menu` existent dans la source de la branche. Ne pas assimiler l'existence des routes ou le succès d'un smoke test local à la réponse LIVE.

**Écart de provenance à résoudre.** Le master data/menu.json contient 198 IDs uniques. Rapprochement exact de la source de cette branche : cloverItemMap contient 176 mappings site distincts, tous présents dans le snapshot Clover du 2026-10-29 et marqués available=true; 22 fiches du master ne sont pas mappées. withClover retourne isAvailable=false sans mapping et menuRepository filtre les indisponibles; cette version statique peut donc servir au plus 176 fiches disponibles. La racine publique en annonce 193. Les 193 ne peuvent pas provenir de ce master + mapping + snapshot exacts de la branche : le domaine sert un autre build/catalogue ou utilise une autre source. Son SHA reste inconnu; ne pas assimiler la vitrine à la PR #2. Le titre et l'emplacement mis en avant sur la racine ne suffisent pas à déterminer le SHA déployé. Obtenir le SHA via `/healthz` sur la vraie application et confronter au HEAD candidat; sinon le développeur d'hébergement doit confirmer la ressource et la publication.

**Correction d'inventaire des actifs.** `public/brand/po-poulet-logo.png` est présent sur la branche actuelle, blob Git SHA `8096917be387b4ef38f2c2c8ea1eb4f882cd6cc4`, taille 2 553 564 octets. Ne plus reporter le binaire comme absent/non poussé; le transfert du fichier est acquis, mais son affichage réel en production et son poids utilisateur restent à vérifier. Le dernier changement de code repéré dans les commits récents est `768947c493022a0e6486a4329bc7010d9bc02a80`; les HEAD successifs depuis celui-ci sont des commits de documentation et/ou données de suivi, pas un nouveau changement fonctionnel repéré.

**Déploiement et accès externes.** Le seul workflow versionné est `.github/workflows/verify-branch.yml` (vérification, pas déploiement); aucun `Dockerfile` à la racine. Une ligne WORKLOG dit que la cible Coolify est « localisée (DNS) », mais aucun identifiant application, FQDN, record/IP ni rattachement PostgreSQL/sauvegarde/rollback ne permet de la certifier. Ne pas déduire la cible des paramètres PPP hérités. Le connecteur Google Drive est désactivé par l'administrateur et non disponible; aucun accès/écriture Drive ne peut être fait dans cette session. Clover reste verrouillé par MFA de Matt; ne pas recréer les 19 articles déjà recensés. Ne pas toucher aux comptes, secrets ou portails marchands.

**Prochaine séquence autorisée, sans opération de production :** (1) développeur responsable : fournir la ressource Coolify exacte, son domaine/DNS, DB, sauvegarde et rollback; (2) propriétaire : authentifier Clover lui-même, puis contrôler les 19 fiches, variantes/taxes et vitrine sans doublon; (3) après déploiement autorisé seulement, vérifier `/healthz` (HTTP 200, status ok, service popoulet et SHA complet), puis `/menu` et `/api/mobile/v1/catalog` en lecture seule; (4) continuer les portails et données cuisine/photos avec leurs sources officielles. DoorDash NDG 27982486 demeure interdit de lien.

Aucune fusion, aucun déploiement, aucune commande, aucun achat, paiement, secret, action Clover, modification de compte, reset, déconnexion ou courriel n'a été effectué. Attribution de cette note : ChatGPT @ ChatGPT — 2026-12-11 23:40 EST.

---

# Passation agent — 2026-12-06 (Taktak)

## Re-vérification du déploiement public — 2026-12-11 14:30 EST (ChatGPT)

**Verdict : NON LIVE confirmé.** La page publique `https://popoulet.ca/` répond avec la marque « Po Poulet — Montréal », le message « Notre nouveau site arrive bientôt » et un lien de commande vers On2Go. Ce n'est pas le site candidat livré par la PR #2. Aucun SHA de production n'est affiché ni exposé par un endpoint vérifiable.

Les ouvertures web en lecture seule de `/healthz` et `/menu` n'ont fourni aucune réponse exploitable le 11 décembre. La note du 10 décembre consignait déjà un `/healthz` HTTP 404. Ne pas convertir l'échec d'accès du navigateur web en un nouveau code HTTP supposé : l'état courant de ces deux routes est **non vérifié**. Aucun triplet `status=ok, service=popoulet, commit=<SHA exact>` n'est obtenu.

**GitHub :** dépôt `takatakca/POPOULET.CA`, branche `taktak/site-v1`, PR #2 OPEN / DRAFT / non fusionnée, tête `359e34c4c92359fc024d0868222b4d002ec329d7`, base `e28d883b7e9ee34da5e53a526a07e2fc0db1b134`. Les runs push `48801854563` et PR `48801857786` sur le SHA applicatif `359e34c` sont SUCCESS. Les runs push `48859554848` et PR `48859564572` sur le HEAD documentaire `7c7f4f4` étaient encore en cours au dernier contrôle (typecheck terminé, tests/build en suite). Le job `verify` a passé Bun install, les quatre migrations sur PostgreSQL 16 éphémère, typecheck, tests, test durable-orders PostgreSQL, build, build Nitro Node et smoke test local (boucle locale 127.0.0.1:4173). Cela ne prouve aucun déploiement public, aucune DB de production ni aucune opération Clover. Le seul workflow présent dans `.github/workflows/` est `verify-branch.yml`; aucun workflow GitHub de déploiement n'est présent dans l'arbre actuel.

**Cible Coolify / DNS :** la première ligne actuelle de `WORKLOG.md` (Taktak, 11 décembre) dit « cible Coolify localisée (DNS) ». Les notes accessibles ne consignent toutefois ni nom de ressource/app Coolify, ni FQDN de prévisualisation, ni type/valeur/TTL du record DNS, ni IP du serveur, ni correspondance entre serveur, ressource, domaine et base PostgreSQL. Cette mention est une piste à documenter, pas une preuve suffisante pour identifier sans ambiguïté la cible Po Poulet. Les cibles Coolify héritées PPP ne sont toujours pas réutilisables sans preuve. La connexion GitHub présente uniquement le dépôt et ses CI, pas une inspection de la ressource Coolify.

**Préparation de déploiement :** le tree GitHub à la tête ci-dessus ne contient pas de `Dockerfile` à la racine; il ne contient qu'un workflow `verify-branch.yml`. Le README documente une exécution Bun/Nitro `node_server`; le chemin effectivement testé reste celui de la CI. La configuration/build exact(e) dans Coolify n'est donc pas prouvée. Les mentions historiques « Dockerfile prêt » ne doivent pas être prises pour une preuve d'artefact présent dans la branche courante.

**Drive :** aucune connexion Google Drive n'est disponible dans cette session. Seules les notes GitHub ont pu être relues et mises à jour; aucune pièce Drive n'a été consultée ou modifiée. Ne pas tenter de connexion ou de récupération de données personnelles depuis le navigateur.

**Sécurité / limites respectées :** aucun secret, MFA, compte marchand, paiement, commande réelle, donnée personnelle, déconnexion, reset, fusion, déploiement ou courriel touché. La PR et le domaine sont laissés intacts.

**Preuves requises pour fermer PP-07 :** identifiant et nom exacts de la ressource Coolify Po Poulet; preuve DNS A/AAAA (nom, valeur, TTL) et correspondance avec l'IP du serveur de cette ressource; domaine configuré dans la ressource; build/deployment log horodaté et SHA du conteneur; DB PostgreSQL dédiée avec preuve de sauvegarde/restauration et retour arrière; puis seulement, une fois le déploiement autorisé et achevé par le responsable, lecture `/healthz` HTTP 200 sans redirection avec `status=ok`, `service=popoulet` et le SHA attendu, puis contrôle `/menu` et `/api/mobile/v1/catalog`.


## Audit de finalisation — 2026-12-10 17:36 EST (ChatGPT)

**Verdict : NON LIVE / NON FINALISÉ.** Le dépôt exact est `takatakca/POPOULET.CA`. `main` ne contient que `README.md` et `COMPANY-INFORMATION.md`. Le site applicatif est sur `taktak/site-v1`, PR #2 ouverte et en brouillon. Au début de cette reprise, la tête de PR était `dbf0ce09ae05e5db94a2a5a793762b8d5f5e5bf2`; la prise en charge documentaire a été inscrite dans `WORKLOG.md` au commit `19533e482d31c7abd0068e39c99ebee3f083b756`. Les mises à jour documentaires de cette reprise sont un changement sans modification applicative.

**CI candidate pré-audit :** workflow `Verify draft branch`, run PR #144 / GitHub Actions `48640383466` SUCCESS et run push `48640369306` SUCCESS sur le SHA de tête indiqué ci-dessus. Le job `verify` a passé l’installation Bun, les quatre migrations sur PostgreSQL 16 éphémère, le typecheck, les tests, les tests de commandes durables sur PostgreSQL, le build Nitro/Node et le smoke test du serveur compilé. Ces contrôles prouvent la révision testée, pas un déploiement ni des parcours de production. Les nouvelles modifications documentaires doivent encore obtenir leur propre CI.

**État public :** la lecture HTTP de `https://popoulet.ca/` le 10 décembre affiche « Notre nouveau site arrive bientôt » et un lien vers On2Go. Les routes `/healthz` et `/menu` n'ont pas fourni de réponse exploitable dans la vérification publique de cette reprise; l'historique du projet consigne également un `/healthz` 404. Aucun SHA applicatif servi n'est établi. La PR reste DRAFT; aucune fusion, bascule DNS ou publication n'a été effectuée.

**Marchand et exploitation :** 19 articles Clover (fiches v3 4 à 22) ont des identifiants et prix de base dans l'inventaire marchand, mais les 19 identifiants restent absents de la vitrine publique et leurs groupes de variantes ne sont pas rattachés. Treize tarifs de variantes de cinq articles restent non attestés. La vitrine montre des associations fiscales TPS/TVQ pour 179/198 fiches; 19 affectations sont encore sans preuve. Huit prix Uber NDG sont en écart du maître v3; la correction passe par le portail marchand. Le magasin Skip NDG n'est pas identifié avec certitude.

**Contenu :** 138/198 fiches ont au moins un visuel contrôlé (134 visuels principaux + quatre visuels de gâteau entier seulement); 60 fiches restent sans visuel et quatre fiches de gâteau attendent encore leur photo principale. Le manifeste nominatif et les originaux Po Poulet du lot du 23 octobre ne sont pas retrouvés. Le logo officiel est présent dans l'arbre de la branche (`public/brand/po-poulet-logo.png`), mais son affichage en production n'est pas vérifiable.

**Benchmark :** Jack Le Coq reste le concurrent documentaire retenu. Le relevé du 8 décembre et la relecture publique du 10 décembre confirment une offre web en français/anglais, un parcours de commande, des options emporter/livraison par canal, des formats familiaux et une page allergènes structurée. Voir `docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md`. Le tableau allergènes Po Poulet ne peut pas être inventé : les données doivent venir de la cuisine.

**Blocage dur :** aucun identifiant de cible/application Coolify Po Poulet n'est consigné dans les notes accessibles; le déploiement est explicitement délégué au développeur de Matt. Le compte Clover exige une authentification à deux facteurs que cette session ne peut pas fournir; aucune opération de marchand n'a été faite. Les secrets Clover/DB doivent rester saisis par le propriétaire directement dans le gestionnaire sécurisé, jamais dans GitHub ni dans le chat. Il faut aussi des preuves de PostgreSQL de production, sauvegarde/restauration et rollback, puis une recette contrôlée autorisée.

**Autres décisions/données non résolues :** PP-02 statut/adresse d'Hochelaga; PP-09 périmètre exact des 198 fiches; PP-10 format associé au prix de base « dès »; PP-11 catégorie Desserts déclarée 17 avec 16 fiches; PP-17 API mobile héritée à garder ou retirer; recettes/portions après rapprochement des factures Sysco; tableau allergènes réel; correction des fiches Google/Apple. La fiche Google NDG montrait encore 16 h–3 h lors du dernier contrôle; le code Po Poulet prévoit 11 h–23 h. Aucune modification externe de fiches n'est effectuée ici.

**Drive :** aucune connexion Google Drive n'est disponible dans cette session; aucune pièce Drive n'a été lue. Les notes GitHub ont servi de source de travail.

**Périmètre de sécurité :** aucune clé ou valeur secrète consultée/copiée, aucun achat, paiement, essai, commande réelle, mutation du marchand, fusion, déploiement ou courriel envoyé. Le seul courriel de clôture est à préparer en brouillon, puis à laisser en attente de l'autorisation distincte de Matt.


## Reprise du 10 décembre 2026 depuis 4e2ffe82

Le contrôle porte sur Po Poulet NDG, 6280 avenue Somerled. Le [registre de taxes par article](CLOVER_TAXES_VITRINE_2026-12-10.csv) couvre les 198 références. La vitrine Clover renvoie individuellement les identifiants de TPS et de TVQ pour 179 articles, dont 50 des 60 fiches à illustrer. L’export d’inventaire Clover et l’onglet Tax Rates du classeur v3 donnent séparément les mêmes noms et taux, TPS 5 % et TVQ 9,975 %. Chaque article affiché renvoie uniquement ces deux identifiants. Les 19 autres références existent dans l’inventaire marchand et leur affectation fiscale reste à vérifier au tableau de bord. Une case vide indique une preuve manquante. Le prélèvement effectif à la caisse exige un reçu ventilé.

Les [huit écarts Uber](UBER_NDG_ECARTS_2026-12-10.csv) sont confirmés sur une seconde lecture de la vitrine en mode livraison, en dollars canadiens. Les 191 identifiants ont retrouvé leur prix au cent près dans les deux relevés. Le montant v3 de chacune des huit fiches concorde avec la base Clover × 1,20. Sept concordent aussi avec DoorDash 41946420. L’assiette Shish Taouk reste sans rapprochement DoorDash dans cette matrice. La colonne de correction est le montant à ajouter au prix Uber pour atteindre le maître v3. Le portail de gestion Uber demande une connexion. Aucune correction marchande appliquée ou certifiée.

L’inventaire du portail Skip signé le 31 octobre nomme un magasin Po Poulet en libre-service, alors hors ligne, avec 175 articles et 17 catégories. Les demandes Saint-Léonard et Hochelaga sont consignées séparément. Le lien d’intégration reçu concerne Hochelaga. L’association entre la fiche du portail, l’adresse NDG et un identifiant marchand actuel reste à établir. Le code NDG-POPOULET présenté dans la documentation technique est un exemple. Aucun lien Skip client activé.

Quatre pages Canva contrôlées restent hors du catalogue. Deux affiches de brochettes portent un prix et le nom d’autres marques, une assiette sur fond blanc comporte des accompagnements, et les six morceaux sont partiellement superposés sur le quatrième visuel. Le catalogue conserve 134 photos principales et quatre photos réservées au gâteau entier. Les pièces de Les Viandes MTL identifient Montréal-Nord ou une autre marque. Les cinq relevés DoorDash d’avril à août 2024 identifient Montréal-Nord. Ils ne documentent aucun des parcours de la caisse NDG. La recette sur les appareils d’origine, le ticket papier, le paiement web et son remboursement restent ouverts. Les tests simulés et les huit captures émulées sont dans le dossier de recette de la passe précédente.

Quatre factures Sysco datées du 27 avril au 7 mai 2026 attestent de livraisons au 6280, avenue Somerled, pour la cuisine partagée Montréal Restaurant Hub. Dix références alimentaires ont été extraites de 12 lignes facturées. Les libellés d’ingrédients du maître permettent de repérer 56 fiches candidates, dont 28 sur le lot de 60. Pour le Samoussa 2(MCX), le groupe Clover « Choix de samoussa (2) » propose bœuf, poulet et légume, les trois saveurs figurant sur la facture du 30 avril. La marque servie, la recette effectivement utilisée, les portions et les prix de vente restent à vérifier par fiche. Les prix d’achat, conditionnements, références et liens sources figurent dans le dossier Drive du projet.

Reprendre avec la session marchand Uber du 6280 pour corriger les huit prix de livraison et relire les huit offres, avec un export Clover des taxes des 19 articles absents de la vitrine, et avec le profil Skip affichant ensemble le nom, l’adresse et l’identifiant. Les justificatifs doivent provenir d’archives expurgées ou d’une caisse de formation. La PR nº 2 reste en brouillon. Son état de CI et la référence du dossier de preuves sont consignés dans les deux journaux. La seconde PR demandée attend son lien.

## Rapprochement du 10 décembre 2026, reprise de 93cae8a4

Le [tableau par produit](RAPPROCHEMENT_CANAUX_2026-12-10.csv) compare les 198 fiches du maître v3 avec le relevé Clover On2GO généré à 14 h 52 HNE, Uber Eats NDG et DoorDash NDG 41946420. Prix en cents canadiens. Une case vide indique une correspondance non établie. Les prix de plateforme sont ceux inscrits au maître v3, qui prévoit des exceptions, dont les trois Bols Choix du Chef. Le prix marchand de base et le prix affiché en livraison ont chacun leur colonne.

| Périmètre | Clover marchand | Uber Eats | DoorDash 41946420 |
|---|---:|---:|---:|
| Catalogue complet | 195 identifiés, 194 prix de base concordants | 191 identifiés, 183 prix concordants | 172 identifiés, 172 prix concordants |
| 60 fiches sans aucun visuel approuvé | 57 identifiées, 57 prix de base concordants | 57 identifiées, 57 prix concordants | 51 identifiées, 51 prix concordants |

Les 195 identifiants Clover sont les 176 déjà reliés par la branche et les [19 articles additionnels identifiés](CLOVER_LIVE_19.csv). Ces 19 ont chacun le prix de base attendu. Aucun de leurs IDs ne figure parmi les 179 IDs relevés sur la vitrine On2GO. Treize prix de variantes restent à prouver. Les huit sous-marins DoorDash décrits « Petit » ne sont pas attribués à une longueur en pouces dans le tableau.

Le rapprochement indépendant avec le classeur d’import de 175 lignes nommées (aucun identifiant dans sa colonne Clover ID) explique l’écart net de 20 avec les 195 identifiants marchands. Il y a 173 correspondances conservées, dont 169 par nom et catégorie normalisés et quatre par variante orthographique de même catégorie. Les 22 entrées comprennent les 19 articles de la liste et les trois Bols Choix du Chef. Deux références présentes au classeur et à l’instantané d’octobre sont absentes du relevé actuel : CLEAN WATER et Cheesecake CHOCOLAT CHIPS. Le détail des 24 mouvements figure dans [la liste des entrées et retraits](CLOVER_ECART_NET_20.csv). Aucune modification d’inventaire n’a été effectuée.

Les trois promotions complètent les 198 identités côté Clover par une autre source. La vitrine NDG présente la pizza large à 16,99 $ (696VG01EBK32A), le repas familial à 40,99 $ (MWN740SNJ96GG) et le super familial à 59,99 $ (ZR8WS5W7FT1NA). Les noms, prix et identifiants sont conservés séparément des 195 lignes de l’inventaire. Ces trois offres figurent aussi sur DoorDash 41946420. La règle du brouillon de Po Poulet reste la commande téléphonique. Leur visibilité chez des tiers mérite une vérification marchande. Les 60 fiches sans visuel ont ainsi toutes une référence Clover documentée : 57 dans l’inventaire et trois dans la vitrine. La présence d’une référence ne certifie pas son achat en ligne.

La Poutine Steak est à 9,00 $ dans Clover, à 7,56 $ dans le champ succursale du maître et à 10,80 $ dans les deux vitrines. Le maître signale lui-même que le prix d’affiche est à confirmer. Les deux références Amande d’Uber restent distinctes des deux Amaretto. Sur Skip, le registre de la marque ne donne aucun magasin confirmé. Un export marchand daté par succursale permettrait de terminer les lignes ouvertes et de vérifier les taxes par article.

Les 67 images de plateforme retrouvées sur 42 des 60 fiches ont été examinées. Les rendus sont sans le bandeau de titre attendu. Certains combos réutilisent une photo pour plusieurs quantités. Le catalogue conserve 134 photos principales et quatre photos réservées au choix Gâteau Complet. Le relevé photo détaillé et les captures de recette sont dans le dossier Drive Po Poulet.

La recette isolée a reproduit un plantage de l’aide quand les liens marchands ne sont pas configurés. Le correctif couvre l’aide et la FAQ ainsi que l’orientation vers l’application d’origine pour les remboursements. Vérification du parcours d’aide Uber Eats sans transaction. Huit captures ont été réalisées sous Chromium en français, sur deux profils émulés (1440 × 900 et 390 × 844). Les trois pages menu, commande et aide sur les deux profils répondent HTTP 200. Aucun écart automatique axe sur les six vues corrigées avec les règles WCAG 2.0/2.1 A et AA sélectionnées. Les contrôles manuels et la reprise sur les appareils physiques d’origine restent ouverts. TypeScript et compilation Nitro réussis, 304 tests locaux réussis et 14 tests PostgreSQL réservés à l’environnement dédié.

Le domaine public sert la page d’attente et /healthz renvoie HTTP 404. Les tests simulés d’impression et de paiement et les captures d’aide ne certifient ni une impression physique, ni un débit, ni un remboursement. Pour la suite, utiliser des pièces historiques expurgées ou une caisse de formation et ses journaux. La PR nº 2 reste en brouillon. GitHub liste une seule PR dans ce dépôt, le nº 1 est une issue, et le lien de la seconde PR demandée est attendu. Les CI nº 137 et 138 ont réussi sur le correctif 768947c493022a0e6486a4329bc7010d9bc02a80. Les captures et la réponse /healthz du serveur isolé portent ce SHA. Les résultats CI de la tête documentaire sont consignés dans le commentaire final de la PR et le journal Drive.

[Maître v3](https://drive.google.com/file/d/1ge1qSMsteDoOkhwZL5BKeH34U7-dCFww/view) · [Relais du catalogue marchand](https://pppmtl.com/api/public/clover-menu) · [Vitrine Clover](https://6280.cloveronline.com/menu/all) · [Uber Eats NDG](https://www.ubereats.com/ca-fr/store/po-poulet-6280-somerled-ave/Xgj94FkUTWSfj_1dBqgEzA) · [DoorDash NDG](https://www.doordash.com/store/41946420/)

## Reprise du 10 décembre après 13 h 33 HNE, depuis 641372a1

Le premier nom Po Poulet isolé dans les flux d’octobre est `sous-marin-poulet_po-poulet.jpg`, commun aux 7 et 14 po. L’URL et les six ZIP de site vérifiés n’ont pas livré ses octets. Le [contrôle détaillé](PREMIUM_AND_CLOVER_REVIEW.md) et les [neuf noms de fichiers des flux](PHOTO_PISTES_FLUX_OCTOBRE.csv) évitent de reprendre la recherche par titre. Une copie OOEUF de Red Velvet a été extraite et vérifiée sur Drive. Son appartenance aux 73 reste ouverte. Les 19 noms et neuf copies déjà reliés à la récolte conservent leur décompte.

La prochaine source utile est une sauvegarde du poste d’octobre contenant `photos-premium/manifest.md`, `photos-premium/po-poulet/` ou `google-profils/`. Priorité au fichier de sous-marin identifié et à la concordance des dix fichiers avec le manifeste. Huit réserves de photos ont été précisées. Le catalogue reste à 138/198, dont quatre fiches avec image sur Gâteau Complet seulement. Statut NON FINALISÉ, PR nº 2 en brouillon. Les résultats CI et le SHA de cette passe sont consignés dans les journaux GitHub et Drive. Clover reste à 0/19 certifié LIVE. Le dernier contrôle du domaine rendait la page d’attente et /healthz renvoyait 404.

## Reprise après 24df7f1f, 10 décembre 2026, après 13 h 05 HNE

134 photos principales et quatre autres fiches illustrées uniquement au choix Gâteau Complet donnent 138/198 fiches avec un visuel vérifié. Les quatre formats 1 MCX attendent leur propre visuel. Le [contrôle des photos, de l’archive et des variantes](PREMIUM_AND_CLOVER_REVIEW.md) fournit les identifiants, sources et empreintes. Le parcours Chromium mobile a permis de refuser les traceurs puis de vérifier le choix et la livraison du bon WebP pour les quatre saveurs.

19/73 chemins historiques identifiés, neuf JPG récupérés. Le prochain fichier recherché est le manifeste intégral ou une sauvegarde d’octobre de `photos-premium/` ou de `google-profils/`. Les JPG sans bandeau des ZIP Pi Pita et Bolon sont déjà examinés. Restent 60 fiches entièrement à illustrer et quatre photos principales de cheesecake à trouver, dix originaux Po Poulet et huit affiches historiques. Le [CSV des 13 prix](CLOVER_VARIANTES_13.csv) donne les valeurs v3 et documente l’absence de rattachement marchand pour cinq articles. Aucun des 19 articles n’est certifié en production Po Poulet. Cible Coolify et SHA servi toujours à établir avant la recette. La PR nº 2 reste en brouillon. Le commentaire de fin de passe de la PR consigne le SHA poussé et les deux résultats CI.

## Récupération partielle du 23 octobre, après le commit dc6086d5

19/73 noms historiques documentés, 8/73 copies JPG récupérées et vérifiées sur les sites Pi Pita, Café Bolon et OOEUF. Le [CSV de provenance](PHOTO_RECOLTE_23_OCTOBRE_PARTIEL.csv) et le [ZIP vérifié sur Drive](https://drive.google.com/file/d/1u4RbHeL9LdubdKya_YapmjZJdipY46Yv/view) conservent les URL, tailles et empreintes. Le manifeste intégral, les dix fichiers Po Poulet et les huit affiches restent à retrouver dans la sauvegarde du répertoire `photos-premium` ou du lot de profils Google d’octobre. Aucun de ces huit fichiers ne justifie une attribution aux 64 fiches ouvertes.

La CI 129/130 a réussi sur le correctif `dc6086d5`. Le domaine nu et www servent la page d’attente ; les deux routes /healthz renvoient 404. Résultats de la CI documentaire dans la conversation de la PR nº 2. Clover : 19 identifiants au prix v3, 13 prix de variantes en attente pour cinq articles. Aucun des 19 identifiants dans le menu public observé.

## Reprise du 10 décembre 2026, depuis la CI 127/128 de la PR nº 2

Le [relevé marchand du 10 décembre à 12 h 19 HNE](PREMIUM_AND_CLOVER_REVIEW.md) identifie les 19 articles au prix de base v3, y compris huit sous-marins de 14 po distincts des 7 po. Les 13 valeurs de variantes de cinq articles et la présence des 19 dans la vitrine publique restent à prouver. La prochaine passe peut comparer ces identifiants directement, sans recréer d’articles ni solliciter Matt.

134/198 fiches illustrées. Les [motifs des 42 photos marchandes examinées](PHOTO_MAPPING_REVIEW.csv) sont consignés par fiche. Le catalogue et les cartes d’offres utilisent les visuels approuvés. Le manifeste des 147 variantes d’octobre est identifié. Retrouver le manifeste du 23 octobre et ses originaux, puis contrôler les 64 fiches. La cible Coolify Po Poulet et son SHA public restent nécessaires à la recette LIVE. La PR nº 2 reste en brouillon. Résultats de CI de cette révision dans la PR.

- Branche : `taktak/site-v1`, PR brouillon nº 2, base main e28d883. Dernier commit de code vérifié : `aef7a76`.
- Fait : clone pppmtl rebrandé Po Poulet ; 286 tests, tsc, build Nitro, fumée SSR (10 routes) OK.
- Non vérifié : Clover LIVE, PostgreSQL, déploiement, logo/photos réels, livraison, alerte fraude, GA4.
- Prochaine action exacte : réponses de Matt (docs/BLOCAGES.md PP-12, PP-14, PP-15), puis l'analyse concurrentielle et l'alerte fraude (docs/TASK_QUEUE.md).
- Règles : bun seulement ; pas de force push ; ne jamais éditer src/routeTree.gen.ts ; aucun secret ; aucun déploiement ni envoi externe sans « oui » de Matt.

## Reprise 2026-12-07 — ChatGPT
- WORKLOG reprise commit 3381fddd ; politique FR/EN nomme Pierre Lévesque, commit 9cc6fd347. Non déployé.
- Vérification textuelle : zéro occurrence boisson(s) dans data/menu.json, src/data/catalog.generated.ts, src/data/clover/inventory.snapshot.json, src/i18n/fr.ts. Excel Clover v3 Drive reste à corriger en conservant format et identifiants.
- Prix 1,20 livraison / 1,15 ramassage web confirmés par Matt ; intégration serveur et client à faire sans divergence Clover. GA4 absent du module analytics lu ; consentement à implémenter. Pop-up hook ne vérifie pas explicitement le compte inscrit ; à corriger. Rabais non confirmé.
- Restent : photos/logo réels, langues et mobile, droits confidentialité et espagnol, antifraude, SMTP, PostgreSQL LIVE, 22 articles Clover, concurrent, commandes/paiements, déploiement. Cibles Coolify PPP héritées à ne pas utiliser pour Po Poulet. Aucun paiement ni courriel final envoyé. Ne pas déclarer terminé.

## Suite — ChatGPT, 2026-12-07
- 651e5e22 : politique espagnole ajoutée avec Pierre Lévesque et contact pour droits. 9c62ff52 : pop-up bloqué si session non signed_out et sur checkout/orders. Pas de build ni preuve LIVE ; reconnaissance après déconnexion non résolue.
- Audit paiement : priceCloverCart dans providers/clover/checkout.ts additionne prix Clover et options ; buildHostedCheckoutRequest transmet unitPrice. order-service.ts construit aussi un prix initial. Il faut harmoniser UI, prix serveur, Interac et rapprochement avant activation ; ne pas modifier seulement le total. Excel v3 et 22 articles restent ouverts. Aucun secret ni transaction. Hochelaga non publié. Pas de fusion/déploiement ni courriel final.

## Reprise 04:42 — 2026-12-07 — ChatGPT
- 8c60a4b5 : priceCloverCart accepte un canal, applique priceFor au prix de base en cents et garde options fixes. 4fe21aee : devis, Hosted Checkout et Interac passent delivery/pickup. Non testé, non déployé. Ne pas activer paiement avant alignement panier, affichage, prix initiaux et rapprochement. Excel v3 et 22 articles toujours ouverts. Hochelaga non publié ; aucune clé LIVE ni transaction. Tous les autres gates précédents restent ouverts.

## Reprise 05:05 — ChatGPT
- 7bb4d301, fa1ca198, 7bebb0e2, 48d517ce : panier et checkout affichent prix par canal, prix initial serveur aligné. Tests de règles ajoutés, non exécutés. Vérifier autres consommateurs cartTotals/formatPrice, éventuels cycles imports, rapprochement et tests existants avant activation. Excel v3, 22 articles, autres gates et Drive restent ouverts. Aucun LIVE ni fusion.


## Reprise 14:36
Rotation 14h36 : notes GitHub/Drive relues. CI 47885434884 sur 2f7958d3 success, 287 tests, 14 ignorés, build OK (preuve rotation 14h17). PR #2 tête bdbaac0c confirmée, aucun run push/pull_request retourné pour ce SHA. Correctif aide 2bee4a38 : flottante desktop uniquement sur accueil/about/faq sans panneau ouvert, mobile dans le flux pour préserver dock commandes ; pas de recette mobile, directive flottante mobile non satisfaite. Droits Loi 25, consentement navigateur et tests popup restent ouverts. DoorDash NDG 27982486 bloqué, aucun tarif LIVE certifié. Aucun prix, déploiement ou courriel.

## Reprise complète — ChatGPT, 2026-12-08

- Branche `taktak/site-v1`, PR #2 toujours DRAFT, base `e28d883b`. HEAD documentaire/code au moment de cette note : `0d4111f4d1a6236c05e1f38e8eac242879ee8b0c`.
- CI déjà certifiée sur le HEAD précédent `a2279cd4d105b84f8300e39d2c43b742567342b6` : run 47994693148 SUCCESS ; typecheck, 301 tests, build ; migrations PostgreSQL temporaires 0001–0004 ; 14 tests PG réels réussis, puis durable-orders ciblé 7/7.
- Nouveau travail depuis ce HEAD : retrait de la bannière analytique globale trompeuse (aucun GA4/pixel actif), suppression du formulaire newsletter inerte et message explicite de non-activation, liens footer vers confidentialité/suppression, politique privacy FR/EN/ES alignée sur les fonctions réellement disponibles, page de demandes sans promesse de suppression automatisée/30 jours, tests de régression disclosures, SEO des emplacements corrigé pour le ramassage seulement, benchmark concurrent Jack Le Coq documenté, PP-01/PP-13 réconciliés avec décision Matt du 2026-12-06.
- Dernier CI exact du HEAD documentaire : PR run 48009634613 (#35) QUEUED à la dernière lecture. CI push run 48009480054 (#30) et PR run 48009485315 (#31) sur le commit code a7d64db5 ; run #32/#33 sur eff6f8ed ; ne pas confondre ces SHA. Vérifier #35 et ses logs avant certification finale.
- Fichiers modifiés : `src/routes/__root.tsx`, `src/components/layout/ppp-footer.tsx`, `public/privacy.html`, `public/data-deletion.html`, `src/lib/__tests__/privacy-pages.test.ts`, `src/config/locations.ts` ; documentation : `docs/BLOCAGES.md`, `docs/PROJECT_STATUS.md`, `docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md`.
- Pas de fusion ni déploiement. Aucun paiement LIVE. Aucune modification de prix ni création de produit.
- Architecture à préserver : TAKATAK reste l'autorité d'identité ; ne pas créer de base de comptes personnelle locale dans Po Poulet. Le portail automatisé de droits Loi 25 n'existe pas et doit être relié à une API master approuvée avant de prétendre qu'il est fonctionnel.
- Bloqueurs Matt/externe : clés Clover LIVE dans Coolify + feu vert recette ; cible Coolify Po Poulet réelle ; logo/photos officiels ; liens DoorDash/Uber Eats vérifiés ; 22 articles à ajouter dans Clover ; zones/frais livraison ; snippet fraude officiel Po Poulet ; décision GA4 oui/non ; éventuelle rétention et droits Loi 25 via contrat master ; tests navigateur mobile et restauration PostgreSQL réelle.
- Analyse concurrentielle terminée : `docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md`.
- Prochaine action : certifier le run exact #35 ; corriger ses échecs s'il y en a ; ensuite traiter uniquement les éléments techniques indépendants des décisions de Matt. Ne pas envoyer « TERMINÉ » tant que les gates LIVE et owner restent ouverts.


## Dernier relevé de tête — 2026-12-08
- HEAD PR #2 : 53773476f573061f5c9d7dea2d6ff36831d17603 (dernier commit de passation/worklog), branche taktak/site-v1, PR toujours DRAFT et non fusionnée.
- CI exacte push : run 48009756322 (#38) QUEUED ; CI exacte pull_request : run 48009767448 (#39) QUEUED. Aucun résultat pour ce HEAD au moment du relevé. Ne pas réutiliser la réussite de a2279cd4 comme preuve du nouveau HEAD.
- Dernier code fonctionnel commit : a7d64db5 (descriptions SEO ramassage seulement) ; tests de confidentialité ajoutés en 8541c671 ; documentation et passation ensuite.
- Vérification TAKATAK V1 main 5aadf092957d6aacc59284afadabccea9286b338 : il existe une page /data-deletion, mais aucune API de demande d'accès/rectification/suppression ni endpoint public dédié n'a été trouvé dans src/app/api. Le portail automatisé doit donc rester déclaré non disponible ; ne pas persister une seconde identité ni détourner /api/public/website-requests.
- Les politiques publiques corrigées restent un guide de contact manuel, pas une preuve de traitement opérationnel ni une validation juridique.


## Snapshot final de cette rotation — 2026-12-08
- Dernier HEAD avant ce commit documentaire : 60a3e618116ad3024fb94e2a3b83ec91aa5f7f23 ; PR #2 DRAFT, non fusionnée.
- Dernier HEAD de code à valider : a7d64db5f107a0a8d76cc0bcfb8945fd91986aa1. Les modifications code privacy/footer/test ont été ajoutées avant ce commit ; le commit courant et celui-ci sont de la documentation.
- CI exacte de la tête pré-doc : push run 48009996334 (#40) QUEUED ; pull_request run 48010004270 (#41) QUEUED. Les précédentes exécutions ont également été mises en file d'attente. Résultat exact du nouveau code non disponible à la fin de la rotation.
- Le HEAD a2279cd4 demeure le dernier HEAD avec CI complète explicitement réussie (301 tests, typecheck/build, 14 tests PostgreSQL réels, migrations temporaires). Ne pas attribuer cette preuve à a7d64db5.
- TAKATAK V1 main 5aadf092957d6aacc59284afadabccea9286b338 : page data-deletion informative seulement, aucune API master de droits trouvée. Droits automatisés non faits.
- État global : NON TERMINÉ. Aucun merge, déploiement, paiement LIVE, envoi externe ni courriel TERMINÉ.

## Reprise 2026-12-09 — Taktak (Claude)
- Tête de branche relue : b0675f4 (CI success, runs 48418346851 / 48418340252). Fait par moi : page /allergens, revérification en direct de Jack Le Coq, commit de code `39f6ea1`. Tests 291 réussis / 14 ignorés, tsc propre, build et fumée SSR OK en local.
- Reste bloqué (Matt / externe) : clés Clover LIVE ; cible Coolify + PostgreSQL LIVE ; logo/photos officiels ; liens DoorDash/Uber ; 22 articles dans Clover ; alerte fraude officielle (issue nº 1, snippet illisible) ; GA4 + consentement ; heures NDG sur Google/Apple ; zones/frais de livraison ; tableau d'allergènes.

## Reprise 2026-12-10 — Taktak (oui à tout de Matt)
- Ordre Matt 01:26 EST : OUI À TOUT sur les 11 points, « prends la meilleure décision intelligente, go », ne plus demander point par point.
- Code poussé (branche taktak/site-v1, commit distant 4cec98f5, 14 fichiers texte) : logo officiel, heures NDG 11–23, prix ×1,15/×1,20 confirmés en code, livraison PPP confirmée, alerte fraude officielle intégrée, GA4 avec consentement Loi 25. Tests 302/14 ignorés, tsc propre, build Nitro OK (local, 2026-12-10 ~01:35 EST). CI du nouveau HEAD à certifier.
- RESTE : (1) pousser le logo binaire public/brand/po-poulet-logo.png — le connecteur GitHub ne pousse pas le binaire (prouvé) ; le fichier est prêt dans le clone local (commit a5c51bf) et dans Drive ; une session git avec accès push doit le pousser, puis vérifier la tête. (2) 22 articles Clover dans le marchand réseau On2GO.CA (YJ4W50YPJQSQ1) — navigateur, docs/CLOVER_ADD_ITEMS.csv. (3) Heures 11 h–23 h sur Google Business (NDG + Saint-Léonard) et Apple Maps — navigateur, « oui » de Matt acquis. (4) Clover LIVE + Coolify : AUCUNE cible Coolify Po Poulet dans les notes (DEPLOYMENT.md = héritage PPP) ; clés à confirmer dans le coffre par le propriétaire, puis cible + PostgreSQL + déploiement par le développeur de Matt (PP-07). (5) Liens : DoorDash 27982486 INTERDIT de lier ; 41946420 + Uber Eats à vérifier (aucune boutique Uber Eats « Po Poulet » trouvée publiquement). (6) Tableau d'allergènes réel : aucune donnée au catalogue v3 — à fournir par la cuisine ; /allergens garde « appeler la cuisine ». (7) Photos : 10 premium locales + 73 assiettes Canva à mapper (visual_ref, 132 refs, 28 « à identifier », 20 « à produire ») — photos réelles seulement, jamais de mauvaise photo. (8) PP-02 Hochelaga, PP-09 198 items, PP-10 format du prix de base, PP-11 dessert manquant (17 déclarés / 16 présents), PP-17 API mobile : toujours ouverts, voir BLOCAGES.md.
- Aucun paiement, achat, déploiement ni envoi externe. PR #2 reste DRAFT.

## Reprise 2026-12-10 ~01:58 EST — Taktak (vérification publique des liens)
- Rapport du sous-agent de vérification reçu et réconcilié : DoorDash 27982486 vérifié publiquement (menu complet, 16 h 30–2 h 55, adresse affichée 6284) mais TOUJOURS INTERDIT de lier ; doublon « Poulet Poulet » 28719392 (6280) à clarifier ; 41946420 introuvable publiquement ; aucune boutique Uber Eats « Po Poulet » trouvée ; Google NDG 16 h–3 h confirmé ; Apple Maps non vérifié ; popoulet.ca = « coming soon ».
- Correction 2e ronde BMBD : Clover = 19 articles (nº 4–22), pas les 3 promos, Oréo reste 7,99 $ (voir BLOCAGES.md PP-16, TASK_QUEUE.md). Consigne navigateur corrigée avant toute création.
- Prochaine action exacte : (1) retour du navigateur Clover (19 IDs à consigner) ; (2) ensuite corriger Google Business + Apple Maps à 11 h–23 h (navigateur) ; (3) logo binaire à pousser par une session git ; (4) Coolify + clés (développeur/propriétaire).
- Notes poussées : commit 20d60fd8 (BLOCAGES, TASK_QUEUE, WORKLOG, AGENT_HANDOFF).
- 02:08 EST : navigateur Clover BLOQUÉ à la connexion 2FA (code authentificateur requis, rien créé, Oréo intact). En attente du code 6 chiffres de Matt (ou tapé par lui dans l'onglet Clover ouvert), puis reprise des 19.

## Reprise du 10 décembre 2026 — Codex

CI #75 (48552869107 push) et #76 (48552886225 PR) SUCCESS sur 884bb2e805ebd1d37489701822310c6e9dbc1cd1. Contrôle des 17 premiers trios dans Canva : 14 associés (1, 3, 4, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17), rendus officiels de page convertis en WebP et stockés sur la branche. Trios 2 et 5 retenus pour vérification du compte des six ailes ; trio 9 écarté car le visuel montre un seul hot-dog et de la poutine. Prochaine étape : contrôler les autres références Canva et retrouver le lot premium local avec son manifeste. Clover 0/19 ; aucune intervention DoorDash NDG, fusion ou mise en production.

### Deuxième lot

CI #77 (48554488101) et #78 (48554506605) SUCCESS sur 5f15b58143073a3816e820df953ab0c477495c9c. Deuxième lot : 62 rendus supplémentaires inspectés, 35 associations ajoutées ; total 49/198, 79 rendus inspectés. La table docs/PHOTO_MAPPING_REVIEW.csv contient les correspondances et les motifs des 30 visuels inspectés laissés en attente. Les 10 fichiers premium locaux et le manifeste délimitant les 73 Canva n’ont pas été retrouvés. Les images ajoutées sont des rendus de page Canva vérifiés et stockés localement en WebP. Reprendre avec le manifeste, les fichiers premium et les autres références Canva. Clover 0/19, production et recette LIVE ouvertes.

### Exports Canva finis

CI #79 (48554856685) et #80 (48554869667) SUCCESS sur a66bf1636af9eaa64d8d5052441152adc9888263. Le dossier Drive des exports Canva finis a été retrouvé (18eXYO8o335TiL1LktCcO1sTSduow_jEf). Sur 46 exports téléchargés et relus visuellement, 44 concordent. Ces 44 fichiers remplacent les rendus précédents dans le catalogue. Les cinq associations écartées sont le Trio 7 et les 4 assiettes libanaises (quantités discordantes sur l’export), et le 2 Pizzas Deluxe Bambino, le gâteau citron et la salade de choux (export exact non retrouvé). Le CSV identifie les 44 fichiers Drive et consigne les motifs d’attente. Reste à contrôler les autres exports, identifier le périmètre exact des 73 visuels et localiser les 10 fichiers premium. Le manifeste DoorDash NDG porte sur un autre lot, exclu de cette reprise. Clover 0/19, aucune modification DoorDash NDG, aucun achat, paiement, fusion ni déploiement.

### Priorité des photos dans le menu

CI #81 et #82 SUCCESS sur b380d0b8ac250455464bcc14859ea25dcd49dae4. Les 44 actifs officiels sont présents sur GitHub et concordent avec les 44 références du catalogue. Le commit 24086e025dc22181824e2a053874164d1d648967 fait passer les photos approuvées avant le secours Clover sur les fiches du menu. CI #83 et #84 ont échoué sur une assertion qui exigeait toujours le visuel Clover. Le test mis à jour contrôle la priorité officielle, le secours Clover et le cas sans photo ; typecheck déjà réussi sur 24086e025dc22181824e2a053874164d1d648967. La CI de la tête avec le test ajusté doit être confirmée dans la PR #2.

### Contrôle du format officiel

Le manifeste Drive « Pack bonnes versions images Canva » (1yjnRDswmghQAhRgZnL8rHWj6rZTlFPKi) impose le fond jaune et la bannière titre pour tous les sites. Les versions Drive et variantes des Trios 1, 3, 4, 12, 16 et 17 sont plaines : retraits de la branche brouillon et motifs reportés au CSV. Total 38/198 exports officiels concordants, sans prix imprimé. Prochaine reprise : parcourir le manifeste et la table CSV pour ouvrir et contrôler les autres exports ; localiser le lot premium de dix fichiers et confirmer son usage pour le site.

### Contrôle des exports restants et des candidats Clover

Reprise du 10 décembre. Depuis 41c1905961665a32d00474b33230801c09d8ce27, les 120 exports restants déclarés vérifiés dans le manifeste ont été téléchargés et inspectés. 58 concordent avec le produit et le format officiel et sont ajoutés, 62 ont un motif d’attente inscrit dans le CSV. Total 96/198 fiches associées. Les 73 assiettes désignent la récolte réseau intermarques du dossier historique ~/workspace/photos-premium/ (Drive NOTEPAD Canva Po Poulet 1GSHLFwS9CrN4rc7YbtTB0swKKX2bhHiD et MUSE 1E0uwJF1cw9G2Giu4-Gi6sHQibkUqOgRA), distincte de la série jaune. Les 10 fichiers locaux Po Poulet n’ont pas de liste ou de copie exploitable dans les sources retrouvées. Clover : 19 candidats recoupés avec l’instantané du 29 octobre 2026, 178 articles, aucun nom exact trouvé ; huit sous-marins ont un homonyme de format non indiqué dans Clover, déjà utilisé pour la fiche 7 pouces, à exclure comme preuve du 14 pouces. Accès marchand authentifié indisponible dans ce contexte, dernier blocage documenté 2FA. 0/19 certifiés ou créés LIVE. Prix et données Clover inchangés. PR brouillon et recette LIVE en attente. Prochaine étape : récupérer le dossier historique avec son inventaire Po Poulet, et relire les 19 fiches dans l’inventaire du marchand actif authentifié.

### Récolte premium et preuves Clover

La récolte premium est délimitée par marque. Le pack du 26 octobre décrit 73 photos de plats, dont les 10 Po Poulet du sous-dossier po-poulet/ (4 sans texte, 6 avec bannière/logo), et 8 affiches distinctes. Le manifeste nominatif et les fichiers du lot restent indisponibles. Aucun visuel de ce lot n’a pu être vérifié ou intégré. Le catalogue conserve ses 96 associations. La préparation Clover couvre les 19 fiches et les huit appariements historiques du 7 pouces. Aucune certification LIVE sur l’instantané du 29 octobre. Consulter docs/PREMIUM_AND_CLOVER_REVIEW.md.

### Visuels jaunes Clover versionnés

La récolte historique de 73 photos et 8 affiches reste documentée sans copie du manifest.md ni des JPG. Recherche par taille, chemins, noms, dossier Drive Canva de marque et dossier Produits, ainsi que dépôt de référence GitHub. 77 images de secours versionnées Clover ont été inspectées. Six variantes jaunes exactes ont été explicitement attribuées dans le catalogue : Trios 1, 3, 12, 16, 17 et 18. Leurs chemins utilisent les fichiers GitHub existants. Total 102/198 associations contrôlées, dont 96 exports Canva Drive et six fichiers Clover GitHub ; 71 autres fiches ont un secours statique Clover, 25 aucune image identifiée par le code. Les secours ne constituent pas des certifications visuelles ni une lecture LIVE. Salade Shawarma demeure en attente : l’annotation historique désigne une photo de steak et la fiche spécifie poulet. Clover 0/19 certifié LIVE, en attente du relevé marchand Matt. PR #2 en brouillon.

### Variantes Canva exactes retrouvées

Neuf pages Canva jaunes et sans prix vérifiées dans cette reprise et associées : Hamburger, Cheeseburger, Hot-dog Vapeur, Hot-dog Suprême, Hot-dog Toasté, Hot-dog Michigan, Sloppy Joe, Salade de choux et Gâteau Citron. Les rendus de page Canva ont été enregistrés en WebP. Le Gâteau Citron DAHL9XjjKT4 rend désormais une part lisible ; l’ancien défaut de rendu n’a pas été reproduit. 111/198 associations vérifiées, dont 96 exports Canva Drive, six fichiers Clover GitHub et neuf rendus Canva dans cette passe. Treize candidats supplémentaires restent en attente pour format/quantité, absence de fond jaune ou affiche d’un autre produit, avec motifs au CSV. Le manifeste nominatif et les fichiers du lot du 23 octobre restent introuvables ; ni les archives Drive recoupées ni les branches du dépôt n’ont livré l’archive, et les pages Canva retrouvées ne sont pas attribuées à cette récolte. Clover 0/19 certifié LIVE, relevé marchand Matt attendu. PR nº 2 brouillon.

### Recherche de variantes et lecture du classeur Clover

Neuf rendus Canva finis sans prix vérifiés et associés : Big Matt, Spaghetti régulière et gratinée, Burritos steak, haricots noirs et bœuf, Nachos haricots noirs, Trio nº 9 et Poutine Shish Taouk. Le visuel du Trio nº 9 montre deux hot-dogs suprêmes, les frites et un breuvage. Le classeur v3 décrit explicitement le Big Matt double servi seul. Neuf rendus enregistrés en WebP ; 120/198 associations. Les 13 réserves antérieures restent ouvertes faute de preuve de format ou de quantité, ou de visuel exact valide. Le classeur v3 précise les options part ou entier pour les quatre cheesecakes et les six ailes du Trio nº 2 ; motifs précisés dans le CSV. Les quatre variantes jaunes Deluxe montrent poutine et dessert absents des fiches v3 Po Poulet, écart maintenu. Le manifeste et les fichiers du 23 octobre n’ont pas été retrouvés ; le pack du 26 octobre reste le seul document retrouvé par la taille et le chemin. Audit Clover en lecture seule du classeur v3 Drive : 175 lignes nommées, 0/19 noms exacts ; les huit variantes sans taille correspondent à des lignes sans identifiant dans ce classeur. Le classeur est un document d’import distinct de l’instantané marchand, aucune preuve LIVE. Clover 0/19 LIVE attend le relevé Matt. PR nº 2 brouillon.

### Nouvelles variantes Canva exactes

Sept nouveaux rendus Canva finis sans prix, neuf fiches illustrées : Trio nº 4, Assiette Gyros, Assiette Souvlaki Porc, Assiette Shish Taouk, Salade Shish Taouk, Sous-marin Shawarma et Sous-marin Shish Taouk. Chaque sous-marin utilise le même visuel aux deux formats (7 et 14 po), selon la convention du manifeste des exports Canva pour les sous-marins. Cela ne constitue pas une preuve de format marchand. Total 129/198. Les 13 réserves précédentes restent ouvertes. Les nouvelles variantes du Trio nº 5 et de Tacos Bœuf restent également en attente, motifs au CSV. Le manifeste nominatif et l’archive du 23 octobre n’ont pas été retrouvés ; la recherche historique GitHub ne renvoie pas de commit pertinent, et Drive renvoie le pack récapitulatif d’octobre sans les JPG. Clover 0/19 certifié LIVE, toujours en attente du relevé marchand actuel de Matt. PR nº 2 brouillon.

### Composition des repas familiaux et Deluxe

4 Assiettes Libanais au Choix : rendu Canva DAHZaFdxL0w page 1 contrôlé et intégré. Le classeur v3 confirme quatre assiettes et quatre breuvages, tous visibles sur le rendu fini sans prix. Total 130/198. Le classeur confirme 12 tacos + 4 breuvages pour Tacos Trio Familiale, et 4 pitas + 4 frites + 4 breuvages pour 4 Pita Libanais Trio ; les variantes Canva inspectées ne représentent pas ces compositions. Il confirme aussi la poutine, le gâteau et quatre breuvages dans les quatre Deluxe ; leurs visuels et le texte actuel des fiches restent à réconcilier avant association. Les 13 réserves antérieures restent ouvertes, dont les 3 et 4 morceaux avec sauce et salade de chou non représentées. Le manifeste nominatif et l’archive d’octobre n’ont pas été retrouvés par date, métadonnées de dossier et mots du manifeste. Clover 0/19 certifié LIVE, aucune opération marchande, relevé Matt attendu. PR nº 2 brouillon.

### Variante du Trio nº 7 et dossiers Canva historiques

Trio nº 7 ajouté à partir de Canva DAHMkAOM_xM page 1 : le rendu all-dress montre deux hot-dogs, frites et breuvage, avec les mêmes garnitures visibles dans la référence vapeur DAHMqSf0-d0. Le classeur v3 confirme deux hot-dogs vapeur et les garnitures au choix. Total 131/198. Les crêpes, gaufres et Cheesecake Oreo restent en attente de preuves de garnitures ou de portion ; motifs précisés. Les 13 réserves historiques restent ouvertes. Les dossiers Canva PoPoulet/publie, Poulet frit, Pizza + Poulet frit et Produits ont été inventoriés : designs promo et produit, aucun fichier d’image de la récolte ni manifeste nominatif. L’archive d’octobre reste à retrouver. Clover 0/19 certifié LIVE, relevé Matt attendu. PR nº 2 brouillon.

### Production publique et intégrité des visuels

La page publique popoulet.ca affiche encore l’annonce « Notre nouveau site arrive bientôt ». /healthz et /menu n’ont pas produit de réponse exploitable dans cette vérification, donc SHA LIVE inconnu. Le code du brouillon expose /healthz (service, commit), et la documentation prévient que les paramètres Coolify hérités sont ceux de PPP. La cible Po Poulet reste à obtenir avant toute recette LIVE. Côté visuels, les pages alternatives de pizzas sont des affiches avec prix ou des menus, et le poulet popcorn isolé n’est pas une preuve d’un combo. Aucun nouveau visuel conforme retrouvé ; 131/198. Le manifeste nominatif et le lot original ne sont pas retrouvés dans les sources accessibles. Un test CI vérifie la concordance source/catalogue généré et la signature WebP de chaque fichier référencé. Clover reste 0/19 LIVE en attente du relevé Matt. PR nº 2 brouillon.

### Variante Salade Shawarma et notes d’hébergement

Salade Shawarma : variante Canva DAHIa_Dp5YY page 1 contrôlée et associée. Rendu jaune titré sans prix et distinct de l’ancien visuel au steak. Total 132/198. Le Combo nº 5 reste en attente : la nouvelle variante propose Pepsi ou frites, sans confirmer 10 ailes ou 12 croquettes. L’archive et le manifeste nominatifs du 23 octobre n’ont pas été retrouvés, y compris via la recherche de sauvegarde. Les notes Drive Hébergement, Serveur et Domaine & DNS attestent l’hébergement historique Mochahost et cPanel pour popoulet.ca ; aucun identifiant de cible Coolify Po Poulet trouvé. Les paramètres Coolify hérités du projet PPP restent impropres à identifier la cible. SHA LIVE inconnu ; Clover 0/19 certifié LIVE, relevé Matt attendu. PR nº 2 brouillon.

### Combo nº 5 et recette Nitro isolée

Combo nº 5 : huit designs et leurs pages comparés. DAHMtouyPMA montre deux Pepsi, des frites et de la salade de chou ; DAHIa0esXFU n’affiche pas de breuvage ; DAGXnKQC120 représente un ensemble pizza 8 po, ailes et frites ; DAHML4Fe070 offre Pepsi ou frites sans quantités certaines. Pas d’association. Catalogue 132/198. Aucun projet Po Poulet visible parmi les projets Lovable des espaces Takatak et Mathieu ; PPP MTL Revamp est distinct. Cible Coolify, manifeste et archive historique introuvables. Nouveau contrôle CI du serveur Nitro compilé : /healthz au SHA CI, menu SSR, catalogue mobile, livraison WebP et cartes désactivées sans clés. Contrôle isolé en lecture seule, sans commande, paiement ou déploiement. Clover 0/19 LIVE, relevé Matt attendu. PR nº 2 brouillon.

## Reprise 2026-12-10 — Taktak (Claude)
- Réconciliation des succursales de Jack Le Coq faite depuis les notes seulement (docs/CONCURRENT_JACK-LE-COQ-2026-12-08.md, section du 2026-12-10) : Verdun confirmée ; Villeray, Mile End, Laval, Châteauguay « à confirmer ». Aucun code touché. Commit de code relu : `960432e` (docs). Tête avant ma note : f43e03f, CI success (runs 48590941922 / 48590966497).
- Vérifié en local sur f43e03f + ma doc : tests 303 réussis / 14 ignorés, tsc propre, build Nitro réussi.
- À noter : un composant de consentement GA4 (analytics-consent.tsx, monté dans __root.tsx) a été ajouté par un autre agent avec la mention « Décision Matt 2026-12-10 ». Je ne l'ai ni activé ni modifié et je n'ai pas la preuve écrite de cette décision dans les notes : à confirmer par Matt.
- Inchangé et toujours bloqué : Clover LIVE, Coolify/PostgreSQL, logo/photos officiels, liens DoorDash/Uber Eats, 22 articles Clover, zones/frais de livraison, tableau d'allergènes, heures NDG Google/Apple. Aucun déploiement ni fusion.

### Desserts entiers et contrôle marchand du 10 décembre

Deux rendus Canva illustrent des variantes entières offertes au maître v3 : gâteau Oreo (DAGeHzj48VA p. 1) pour le gâteau entier et cheesecake pistache (DAGeH2voHW8 p. 1) pour le cheesecake entier. Chaque bannière nomme la saveur photographiée. Catalogue 134/198. Six autres réserves précisées au CSV. L’onglet Clover du marchand affiche le formulaire de connexion, les 19 entrées attendent leur certification LIVE. HTTPS /healthz renvoie 404 sur popoulet.ca. La cible Coolify, le manifeste et les originaux du 23 octobre restent à retrouver. Les résultats CI du commit sont consignés dans la PR nº 2 et sur Drive.


## Vérification finale de la reprise — 2026-12-11 09:23 EST

La branche a reçu une autre passe documentaire après l'audit du 10 décembre : tête actuelle observée `20b751364dd0ad29043689ff556a54a9dc4c9b94`, commit de prise en charge Claude/Taktak. Le compare avec `58b31d7eebed551480d8e8460ca18b2561837f7d` montre uniquement une nouvelle ligne de WORKLOG; aucun changement applicatif n'est introduit par ce commit. Les runs push `48724836116` et PR `48724844669` sur la tête `20b7513` sont SUCCESS. La PR #2 demeure OPEN / DRAFT / mergeable. La CI verte et la PR mergeable ne changent pas le verdict LIVE.

Le commit `58b31d7` qui portait les notes de marque et de statut a aussi reçu ses runs push `48665147748` et PR `48665158161` en SUCCESS. Le WORKLOG de la tête montre une nouvelle passe de polissage en cours par Claude/Taktak; ne pas écraser son travail. Cette reprise ChatGPT est close comme bloquée par les gates de production, pas comme projet terminé.

Tentative de création du brouillon Gmail avec le destinataire `takatak@muse.ai` et le sujet exact `TERMINÉ — POPOULET.CA` : le connecteur a exigé une autorisation et l'accès a été refusé. Aucun brouillon n'a été créé et aucun courriel n'a été envoyé. Ne pas réessayer sans nouvel accès/autorisation.

## Reprise finale — 2026-12-13 20:13 HNE

Reprise sans recommencer de zéro : notes GitHub et les deux notes Drive PENDANT/APRÈS du 12 décembre relues. Le rapport détaillé et le prochain point de reprise sont dans [`docs/FINALISATION-2026-12-13.md`](FINALISATION-2026-12-13.md).

État courant : `popoulet.ca` est servi par l'application partagée BMBD, pas par la PR #2. La PR #2 reste OPEN/DRAFT à `52f5c6f` avec CI push/PR `48958716492` et `48958719356` SUCCESS. BMBD PR #55 est OPEN/DRAFT à `069c9c5`, CI `49179571918` SUCCESS 2/2, non fusionnée/non déployée. L'instantané public garde encore les mentions NDG/BMBD et l'écart 193 accueil vs 196 menu.

Le dernier SHA `/healthz` historiquement prouvé est `2d547be0f50e200a4da926d0d208ee5696ef772a` (12 décembre), pas une preuve fraîche du 13 décembre. Dernier credential gate actif BMBD #230 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les contrôles suivants sont skipped; présence actuelle inconnue.

Aucun email, achat, paiement, commande, reset, secret, changement DNS, merge ou déploiement. Ne pas clore comme terminé : les gates P0 et marchand/cuisine restent ouverts.

## Reprise additionnelle — décisions et correctifs préparés (2026-12-13)

La note Drive « 2026-12-10 — Po Poulet — Oui à tout » a été relue intégralement : Matt a autorisé les 11 points et demandé de prendre les meilleures décisions sans revenir poser les questions une par une. Les décisions opérationnelles conservatrices sont maintenant consignées dans `docs/DECISIONS.md`.

Travail autonome supplémentaire : récupération du paquet Drive officiel `2026-10-30 — Alerte fraude appel en cours — TOUS les sites (28 snippets, 18 restaurants).zip`; le snippet exact `snippets/alerte-fraude-popoulet.html` a été intégré au BMBD PR #55 sous forme de composant React, monté uniquement sur `/account`, `/checkout` et `/orders/:id`. Le texte rappelle honnêtement qu'un site web ne détecte pas un appel en cours; snooze local 30 jours et Centre antifraude 1-888-495-8501 conservés.

Le logo Po Poulet approuvé a aussi été ajouté à BMBD PR #55 avec les fichiers optimisés WebP 256, PNG 256 et Open Graph 1200×630; les surfaces header, cartes, favicon, Open Graph et API mobile utilisent maintenant l'artwork de marque. Commit logo `990974b5d92e4384d705809b967dbe5d959d98d4`; commit alerte `50eb7f87c496da6c118fdb54c71c85e14e103910`.

**Important :** BMBD PR #55 est maintenant HEAD `50eb7f87c496da6c118fdb54c71c85e14e103910`, OPEN/DRAFT/mergeable. Les anciens tests 2/2 du HEAD `069c9c5` ne couvrent pas ces deux commits. Aucun workflow ni statut combiné n'est apparu pour le nouveau HEAD; CI = NON VÉRIFIÉ. Ne pas fusionner/déployer avant CI et revue.

Les recherches d'images Po Poulet dans Google Drive et la Library ChatGPT n'ont pas fait remonter de nouveaux fichiers image. Ne pas générer d'images : la consigne projet est d'utiliser les vraies photos. Le déficit de 60 visuels et 4 photos principales de parts reste ouvert.

Windsor.ai a été proposé comme connecteur possible pour Google Business Profile, GA4 et Google Merchant Center; non connecté. Aucune action Google Business/Apple Maps ni portail Clover/Uber/Skip n'a été effectuée.

## 2026-12-30 — Claude (cloud) : zod 4

Branche `claude/zod4-20261230`, sans PR, non fusionnée. zod ^4.6.7 (package.json, bun.lock). Build node-server, typecheck, lint et tests verts en local ; CI non lancée ; live non vérifié. Prochaine étape : revue, puis fusion seulement si le déploiement peut être prouvé.
