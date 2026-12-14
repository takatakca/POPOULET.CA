# Po Poulet — finalisation / reprise du 13 décembre 2026

Horodatage de la reprise : 2026-12-13 20:13 HNE (Montréal).
Compte rendu technique ChatGPT/Taktak; attribution textuelle seulement, aucune signature cryptographique ni signature personnelle de Matt.

## Reprise exacte — sources lues avant action

- Dépôt : `takatakca/POPOULET.CA`, branche `taktak/site-v1`, PR #2.
- Notes GitHub relues : `docs/AGENT_HANDOFF.md`, `docs/PROJECT_STATUS.md`, `docs/BLOCAGES.md`, `docs/TASK_QUEUE.md`, `docs/DEPLOYMENT.md`, `docs/LIVE-AUDIT-2026-12-12.md`, benchmark Jack Le Coq.
- Google Drive relu : note PENDANT `2026-12-12 — Po Poulet — Contrôle LIVE et travaux` et note APRÈS `2026-12-12 — Po Poulet — Bilan (APRÈS)`.
- Le point de reprise du 12 décembre était : domaine servi par l'application partagée BMBD, PR #2 Po Poulet prête mais non servie, correctif de résidus de marque préparé pour BMBD, sans fusion ni déploiement.

## Vérification publique actuelle — contenu observé

- `https://popoulet.ca/` s'ouvre et présente la marque Po Poulet. L'instantané du lecteur web est marqué « Crawled: yesterday » : c'est une observation du contenu public, pas un code HTTP horodaté du 13 décembre.
- Accueil : annonce 193 articles et deux emplacements ouverts; affiche encore Po Poulet NDG, la cuisine NDG sur Somerled, l'adresse 6280 Av. Somerled et le CTA « Appeler BMBD ». Cela contredit la configuration de marque BMBD qui limite Po Poulet à Saint-Léonard.
- `https://popoulet.ca/menu` : 17 catégories et 196 produits, soit un écart de 3 articles avec les 193 annoncés sur l'accueil. La page expose encore trois promotions téléphoniques BMBD/NDG et le texte « Appelez BMBD NDG pour commander et confirmer le lieu de ramassage ». Des boutons « Ajouter » sont visibles; aucune commande n'a été créée ni testée.
- Le titre du menu observé est encore `Full menu | Po Poulet Montréal` malgré le contenu français.
- Les lectures directes de `/healthz`, `/locations`, `/order` et `/privacy.html` n'ont pas été accessibles au lecteur web pendant cette reprise. Aucun statut HTTP ni SHA live frais n'est revendiqué pour ces routes.
- Dernière preuve exacte de santé conservée dans la note Drive du 12 décembre : `/healthz` sur `popoulet.ca` et `www.popoulet.ca` = HTTP 200, `status=ok`, `service=bmbd`, commit `2d547be0f50e200a4da926d0d208ee5696ef772a` (relevé 2026-12-12 09:19:43 UTC). Cette preuve est historique et ne certifie pas le SHA servi aujourd'hui.

## GitHub — code et CI

- Po Poulet PR #2 : OPEN / DRAFT / non fusionnée / mergeable. HEAD `52f5c6fea28091e720ca01892e68f75e259754b2`. CI push `48958716492` et pull_request `48958719356` : completed/success. La branche contient le site autonome, le logo optimisé et le Dockerfile vérifié en conteneur; elle n'est pas le build actuellement servi par `popoulet.ca`.
- BMBD PR #51 : fusionnée le 12 décembre, merge commit `018b120dbccfb715d2624807d9859f2361b704ff`; elle corrigeait l'isolation de marque des emplacements et des liens/avis Google. Le domaine public n'a pas été prouvé sur ce SHA.
- BMBD PR #55 : OPEN / DRAFT / non fusionnée, HEAD `069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, mergeable=true. CI #348 / run `49179571918` : completed/success 2/2. Le correctif rend les lieux, le support, les offres, le checkout et les écritures de panier dépendants de la marque et de ses cuisines autorisées. Po Poulet, limité à Saint-Léonard dans la configuration BMBD, est en lecture seule/téléphone; les écritures de commande non autorisées sont rejetées côté serveur.
- BMBD main observé ensuite : `d909a8572df7b3bd12337ad962ffb736bdca5a72`, commit documentaire de rafraîchissement des blocages après PR #55. PR #55 reste hors de main et hors production.

## Déploiement / blocage exact

- Le domaine Po Poulet est servi par l'application partagée BMBD, identifiée dans les notes BMBD comme Coolify app `td7hwku7bjyfq5gb82fotapc`; ne pas utiliser une cible héritée PPP ni basculer vers la PR #2 sans décision explicite.
- Le dernier contrôle actif du credential gate de déploiement BMBD (#230 / run `49073132949`) a échoué avant l'appel Coolify avec le message exact : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.` Les runs Coolify ultérieurs #285/#286/#287 sont `skipped`; l'état actuel du secret est donc inconnu. Aucune valeur de secret n'a été lue, demandée, copiée ou saisie.
- Le P0 suivant reste : review/autorisation écrite de PR #55, configuration du secret par l'administrateur dans GitHub Actions (valeur jamais partagée), CD applicatif contrôlé, puis GET exact-SHA sur `popoulet.ca`, `www.popoulet.ca` et l'alias retenu. Aucun déploiement n'a été lancé.

## Concurrent direct — Jack Le Coq

- Le benchmark existant a été relu et actualisé. Le site officiel présente Jack Le Coq comme une marque québécoise, met en avant le poulet frit ou grillé, les burgers, poutines et sauces maison, et expose les commandes à emporter/livraison, les succursales et une page allergènes.
- Pages officielles relues : Villeray, 618 rue Jarry E; Mile End, 200 rue Saint-Viateur O; Verdun, 4501 rue Wellington. Les horaires publiés sont détaillés par jour et incluent des fermetures tardives jusqu'à 4 h certains soirs.
- Instantané Uber Eats de Jarry : note affichée 4,6 avec 7 000+ évaluations; exemples de prix visibles : tenders 2/3/4 mcx à 19,95/24,95/30,95 $, combo poulet frit 18,95 $, poutine aux tendres 14,95 $. Ces données sont celles d'une plateforme tierce et d'une succursale; elles ne sont ni des prix garantis ni un classement indépendant.
- Avantages concurrentiels observables : identité de marque cohérente, parcours de commande visible, horaires locaux, menu structuré par formats et page allergènes. Priorités Po Poulet : corriger les résidus BMBD/NDG, rendre le canal de commande réellement opérationnel, fournir les photos et la matrice allergènes approuvées par la cuisine, et distinguer le support selon le canal d'achat. Aucun produit ou prix Jack Le Coq ne doit être copié.

## Fait / reste / interdictions

**Fait et vérifié :** notes de reprise lues; site et menu publics consultés; état PR #2 et CI vérifiés; PR #55 et CI vérifiés; benchmark Jack Le Coq actualisé.

**Reste :** review/autorisation et merge contrôlé de PR #55; secret Coolify administrateur; vrai CD et SHA live exact; Clover/MFA et certification des 19 articles sans doublons + 13 variantes/taxes; correction des 8 écarts Uber et identification Skip; Google Business/Apple Maps; 60 fiches sans visuel et 4 photos principales de parts à compléter (dernier mapping documenté 138/198); matrice allergènes cuisine; décisions PP-02, PP-09, PP-10 et PP-17. PP-11 est résolu : le 17e dessert Cheesecake CHOCOLAT CHIPS a été retiré et les 16 desserts affichés sont justes.

**Aucune action externe sensible :** aucun courriel, achat, paiement, commande, transaction, modification Clover, secret, reset, changement DNS, fusion ou déploiement n'a été effectué.

## Prochaine étape exacte

Le mainteneur/propriétaire doit examiner et autoriser PR #55; l'administrateur configure directement le secret Coolify à portée minimale; l'opérateur autorisé réalise le CD et prouve le SHA exact. Ensuite seulement, contrôles GET de `/healthz`, `/`, `/menu`, `/order`, `/api/mobile/v1/catalog`, `/api/public/clover-menu` et `/terms`, sans soumission de commande. Les accès MFA Clover, Google/Apple et les portails de livraison restent à effectuer par Matt dans ses sessions autorisées.

## Addendum — décisions Matt, paquet officiel et nouveau HEAD BMBD (2026-12-13)

La note Drive « 2026-12-10 — Po Poulet — Oui à tout » a été relue intégralement : Matt a autorisé les 11 points et demandé de choisir les meilleures décisions sans questions point par point. Décisions opérationnelles consignées dans `docs/DECISIONS.md` : PP-02 Hochelaga reste non publié tant que la fiche maître est pause/fermée et l'adresse contradictoire; PP-09 périmètre de 198 produits approuvé; PP-10 libellé « Dès 10,00 $ » pour base sans format explicitement nommé; PP-17 API mobile conservée dormante/non liée, sans CTA d'application.

Le paquet Drive `2026-10-30 — Alerte fraude appel en cours — TOUS les sites (28 snippets, 18 restaurants).zip` a été récupéré; le fichier officiel `snippets/alerte-fraude-popoulet.html` est maintenant intégré à BMBD PR #55 sur `/account`, `/checkout`, `/orders/:id`. Le site ne prétend pas détecter les appels actifs. Snooze 30 jours et Centre antifraude conservés.

Le logo approuvé Po Poulet est ajouté à BMBD PR #55 (WebP 256, PNG 256, Open Graph 1200×630), utilisé dans le header, les cartes, favicon, Open Graph et API mobile. Commits `990974b5d92e4384d705809b967dbe5d959d98d4` et `50eb7f87c496da6c118fdb54c71c85e14e103910`.

BMBD PR #55 est maintenant OPEN/DRAFT, HEAD `50eb7f87c496da6c118fdb54c71c85e14e103910`, mergeable. Aucun run CI ni statut combiné n'est apparu pour ce nouveau HEAD; les anciens 2/2 du HEAD `069c9c5` ne couvrent pas les nouveaux changements. Aucun merge ni déploiement.

Recherche d'images Po Poulet dans Google Drive et Library ChatGPT : aucun nouveau fichier image retourné; 60 visuels et 4 photos de parts restent à obtenir des originaux/cuisine. Pas d'images générées.

Windsor.ai a été proposé comme connecteur possible pour Google Business Profile, GA4 et Google Merchant Center; non connecté.

Nouvelle note Drive native créée dans le même dossier, car la note APRÈS existante est un fichier Markdown non éditable via l'API Google Docs : https://docs.google.com/document/d/15fJK-qRu4hUUTxMldHrZmbUkXMW2MxLtioS1ZVy6LJk/edit
