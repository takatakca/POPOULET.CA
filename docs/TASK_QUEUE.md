## File à jour — 2026-12-12 04:40 HNE (Taktak / Claude)

1. **Matt — choix du build servi sur popoulet.ca.** Aujourd'hui : app BMBD (`2d547be0`). Cette PR nº 2 est prête
   (Dockerfile vérifié). Ne rien basculer sans Matt.
2. **Matt — Po Poulet NDG affiché ou non.** Conflit entre ce dépôt (deux adresses) et la config BMBD (Saint-Léonard
   seulement, « ordre du propriétaire », 2026-12-06). Le LIVE montre les deux de façon incohérente.
3. **BMBD (autre dépôt) — résidus visibles sur popoulet.ca :** « APPELER BMBD », itinéraire « Bin Molle & Bin Dure,
   6280 », titre `/locations` BMBD, logo Po Poulet absent, bulle d'aide et fenêtre d'inscription absentes, titres
   anglais sur pages FR. **Patch prêt et testé** : `docs/bmbd-patches/2026-12-12-alias-brand-residue.patch`
   (4 premiers défauts). À appliquer dans `takatakca/BMBD.CA` par son agent/développeur, puis redéploiement
   (jeton Coolify, Matt). Restent côté BMBD : logo Po Poulet, bulle d'aide, fenêtre d'inscription hors BMBD,
   titres EN sur pages FR, et le point de préparation unique NDG (décision Matt).
4. Inchangé : Clover MFA (Matt), Google Business/Apple Maps (sessions Matt), portails livraison, photos/allergènes
   (cuisine). PP-02, PP-09, PP-10, PP-17 : décision Matt. **PP-11 : résolu** (voir BLOCAGES).

— Taktak (Claude), 2026-12-12 04:40 HNE

---

## Reprise priorisée — 2026-12-11 23:40 EST (état exact, sans doublons)

1. **Développeur/opérateur — identité de production (bloquant LIVE).** Le domaine sert maintenant une vitrine Po Poulet, mais son SHA n'est pas connu. Fournir l'ID exact de l'application Coolify qui dessert popoulet.ca, FQDN/record DNS/IP associés, base PostgreSQL, sauvegarde et rollback. Le WORKLOG dit « cible localisée DNS », mais les valeurs vérifiables manquent. Ne pas utiliser une cible PPP héritée et ne pas fusionner/déployer depuis cette session.
2. **Recette publique après publication autorisée.** Depuis l'URL de production vérifiée, obtenir /healthz HTTP 200, JSON status=ok, service=popoulet, SHA complet; comparer au commit effectivement livré. Ensuite tester /menu et /api/mobile/v1/catalog uniquement en GET. **Écart source/public déjà prouvé :** master 198, mappings Clover 176 (tous disponibles), 22 sans mapping donc indisponibles dans cette branche; le domaine annonce 193, au-dessus du maximum de ce snapshot. Ne pas présenter cela comme un simple filtre de lieu. Identifier le build/source réellement servi via SHA/ressource hébergement et relever son catalogue runtime avant toute correction.
3. **Matt — Clover/MFA (aucun doublon).** Après connexion du propriétaire et MFA dans le portail autorisé, contrôler les 19 fiches déjà listées, leurs variantes, taxes et présence réelle en vitrine. Ne pas recréer ces 19 fiches. Ne pas transmettre de code MFA/secret dans le chat.
4. **Portails de commande.** Corriger les huit écarts Uber seulement après session marchande autorisée et comparaison source; obtenir l'ID exact du magasin Skip NDG. DoorDash 27982486 reste interdit. Ne pas inventer ni publier de lien de boutique.
5. **Photos et cuisine.** Le mapping de référence indique 138/198 avec visuel contrôlé, 60 sans visuel et quatre photos principales de parts à compléter. Retrouver le manifeste et originaux Po Poulet du 23 octobre; associer uniquement les visuels authentifiés. Obtenir recettes/portions et matrice allergènes de la cuisine avant toute allégation.
6. **Décisions et fiches externes.** PP-02 statut/adresse Hochelaga, PP-09 périmètre master 198, PP-10 format du prix de base, PP-11 écart desserts 17 vs 16, PP-17 API mobile; fiches Google/Apple à mettre à jour uniquement depuis les sessions propriétaires autorisées.

**État accompli dans cette reprise :** HEAD PR e494 vérifié; PR #2 OPEN/DRAFT/non fusionnée; CI push/PR 48859874299 et 48859885017 SUCCESS sur ce HEAD; étapes détaillées relues; vitrine publique racine relue; existence des routes source vérifiée; fichier de logo retrouvé dans la branche; six notes de suivi proposées en un seul commit GitHub. **Non accompli :** SHA public, preuve/identité Coolify, routes de santé et menu GET exploitables, Clover live, portail des marketplaces, Google/Apple, Drive.

Google Drive reste indisponible (plugin DISABLED_BY_ADMIN / NOT_AVAILABLE); ne pas substituer Box/SharePoint ni changer de compte. Aucun email, achat, commande, transaction, modification de compte, reset, déconnexion, merge ou déploiement. Attribution horodatée : ChatGPT @ ChatGPT — 2026-12-11 23:40 EST.

---

# File des tâches (ordre)

## Priorités de reprise — état au 2026-12-10 17:36 EST

1. **Développeur de Matt :** confirmer l'identifiant exact de l'application Coolify Po Poulet, le domaine `popoulet.ca`, le service PostgreSQL, la sauvegarde de référence et le retour arrière. Le déploiement reste délégué; ne pas utiliser la configuration PPP ni fusionner PR #2 sans ce gate.
2. **Matt — accès marchand :** effectuer lui-même la connexion Clover et son MFA dans le navigateur autorisé, ou fournir un créneau/session authentifiée sans communiquer le code à ChatGPT. Ensuite, vérifier les 19 fiches déjà créées, rattacher uniquement les variantes prouvées, confirmer les 13 montants et les taxes encore manquantes; ne pas recréer les 19 articles.
3. **Portails de livraison :** corriger les huit prix Uber seulement dans le portail authentifié, après comparaison au maître v3. Identifier le magasin Skip NDG avec nom/adresse/ID. DoorDash 27982486 reste interdit; ne publier aucun lien DoorDash/Uber/Skip sans identité de magasin et URL vérifiées.
4. **Photos et cuisine :** retrouver le manifeste et les dix originaux Po Poulet du lot du 23 octobre; compléter 60 visuels manquants et quatre photos de parts principales; valider recettes, portions et marque servie à partir des factures Sysco; obtenir le tableau allergènes officiel avant publication.
5. **Décisions métier Matt/Pierre :** PP-02 statut et adresse Hochelaga; PP-09 périmètre des 198 produits; PP-10 format du prix de base « dès »; PP-11 fiche Dessert possiblement manquante (17 annoncés, 16 recensés); PP-17 conserver ou retirer l'API mobile héritée.
6. **Fiches locales :** avec la session de compte propriétaire, corriger Google Business NDG (16 h–3 h observé, cible décidée 11 h–23 h), Saint-Léonard et vérifier Apple Maps. Aucun envoi externe ou modification de plateforme n'est fait dans ce contrôle.
7. **Après déploiement autorisé :** exécuter uniquement les contrôles de lecture prévus dans `docs/DEPLOYMENT.md`; vérifier le SHA exact, les routes de menu et le catalogue mobile. Les essais de paiement, remboursement, webhook ou impression ne sont pas simulés en production.

**Terminés dans le code selon les décisions et le suivi les plus récents :** règle ramassage ×1,15 et livraison ×1,20; livraison fixe 5,00 $ / 12 FSA / 6 km / NDG; horaires 11 h–23 h; GA4 après consentement distinct; composant d'alerte fraude de marque; benchmark Jack Le Coq et page allergènes prudente. Les références historiques des blocages sont conservées ci-dessous pour audit.


1. FAIT (code, 2026-12-10, oui à tout de Matt) : réponses PP-12 (ramassage ×1,15 confirmé en code), PP-14 (livraison = PPP maître, 5,00 $ / 12 FSA / 6 km), PP-15 (logo officiel intégré ; binaire à pousser par une session git — voir BLOCAGES), clés Clover LIVE (PP-06) et liens DoorDash/Uber (PP-03) — voir points 2 et 5.
2. INVENTAIRE CONFIRMÉ (10 décembre à 12 h 19 HNE). Les [19 articles v3](CLOVER_LIVE_19.csv) existent chez On2GO.ca. Les [13 valeurs du maître pour cinq fiches](CLOVER_VARIANTES_13.csv) sont documentées. Vérifier les tarifs effectivement rattachés à ces articles ainsi que la publication des 19 dans la vitrine. Les trois promotions téléphoniques restent hors de cette liste.
3. FAIT (code, 2026-12-10) : alerte fraude officielle Po Poulet intégrée (snippet verbatim Drive 2026-10-30) sur connexion, inscription, paiement, confirmation.
4. FAIT (code, 2026-12-10) : GA4 G-7BFBQEJ4DP avec consentement distinct préalable (Loi 25), choix horodaté, révocable depuis le pied de page ; privacy.html FR/EN/ES mise à jour. GA4 ne se charge qu'après acceptation.
5. Liens de commande NDG. Les vitrines DoorDash 41946420 et Uber Eats 5e08fde0-5914-4d64-9f8f-fd5d06a804cc ont été retrouvées et leur catalogue a été comparé au maître. Le magasin DoorDash 27982486 reste interdit de lien. L’activation du lien client, la correction des huit prix Uber et l’identification du magasin Skip sont encore ouvertes. Voir le [rapprochement du 10 décembre](AGENT_HANDOFF.md).
6. À FAIRE (développeur de Matt) : cible Coolify Po Poulet + PostgreSQL LIVE + déploiement ; clés Clover LIVE à confirmer dans le coffre par le propriétaire. AUCUNE cible Coolify Po Poulet n'existe dans les notes — voir BLOCAGES.md (note précise unique).
7. À FAIRE (navigateur, « oui » de Matt acquis) : corriger les fiches Google Business (NDG + Saint-Léonard) et Apple Maps à 11 h–23 h — Google NDG confirmé 16 h–3 h le 2026-12-10 ; Apple Maps : aucune fiche trouvée publiquement, vérification directe requise. Lancer après la tâche Clover (une seule fenêtre navigateur à la fois sur le compte).
8. FAIT (code, 2026-12-10) : analyse Jack Le Coq + page /allergens. Reste : tableau d'allergènes réel (aucune donnée au catalogue v3 — à fournir par la cuisine).
9. Photos des plats. 134 fiches ont une photo principale et quatre autres une photo de l’option Gâteau Complet. Contrôler les 60 fiches sans aucun visuel et les quatre parts individuelles et retrouver le manifeste nominatif de la récolte du 23 octobre, 73 plats dont 10 Po Poulet, et 8 affiches. [État par fiche](PHOTO_MAPPING_REVIEW.csv).
10. OUVERT : PP-02 Hochelaga, PP-09 198 items, PP-10 format du prix de base, PP-11 dessert manquant (17 déclarés / 16 présents), PP-17 API mobile.

## File P0 actualisée — 2026-12-13 20:13 HNE

1. **Matt/mainteneur :** review et autorisation écrite de BMBD PR #55 (`069c9c5af2e190d3f5720f72ee66a04c4bf26cf6`, CI #348 / `49179571918` SUCCESS 2/2). Rester DRAFT tant que la revue n'est pas faite.
2. **Administrateur GitHub :** configurer directement `BMBD_COOLIFY_API_TOKEN` limité à l'app `td7hwku7bjyfq5gb82fotapc`; ne jamais copier la valeur dans le chat. Dernier échec actif #230 : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
3. **Opérateur autorisé :** après autorisation/merge, lancer le vrai CD et vérifier le SHA exact sur `popoulet.ca`, `www.popoulet.ca` et l'alias retenu; GET uniquement sur health, menu, catalogue mobile, Clover et terms. Aucun POST/checkout.
4. **Matt — Clover :** session MFA; vérifier les 19 articles existants sans les recréer, rattacher les 13 variantes prouvées et compléter taxes/prix; obtenir le reçu ventilé.
5. **Matt — livraison :** corriger les 8 écarts Uber dans le portail authentifié; confirmer l'ID Skip NDG par capture/export officiel; ne jamais lier DoorDash 27982486.
6. **Cuisine / Matt :** retrouver les originaux et le manifeste Po Poulet; compléter 60 visuels + 4 photos principales de parts; produire et approuver la matrice allergènes.
7. **Matt — fiches externes et décisions :** Google Business/Apple Maps; PP-02, PP-09, PP-10 et PP-17. PP-11 résolu.

Po Poulet PR #2 reste OPEN/DRAFT et n'est pas la cible de production actuelle. Voir `docs/FINALISATION-2026-12-13.md`. Aucun email, achat, commande, paiement, reset, merge ou déploiement.

## File actualisée — après correctifs PR #55 (2026-12-13)

1. **CI/revue :** obtenir un run CI et statuts complets sur le HEAD BMBD PR #55 `50eb7f87c496da6c118fdb54c71c85e14e103910` (logo + alerte fraude ajoutés); les anciens 2/2 ne couvrent pas ce HEAD. Garder DRAFT tant que CI/revue ne sont pas concluants.
2. **Release gate :** revue/autorisation écrite de PR #55; administrateur configure le secret Coolify minimalement; CD contrôlé; vérification du SHA exact sur les domaines. Dernier message gate connu inchangé : `Missing BMBD_COOLIFY_API_TOKEN, COOLIFY_TOKEN or COOLIFY_API_TOKEN Actions secret.`
3. **Catalogue :** mettre les 198 produits maîtres sur le clone BMBD, réconcilier les compteurs 193/196, exclure les 3 promos téléphoniques du total Clover; 19 produits Clover déjà présents, 13 variantes à vérifier après MFA, sans doublons.
4. **Prix :** appliquer le libellé « Dès 10,00 $ » lorsque le format de base n'est pas explicitement nommé; n'inventer aucun format et ne pas changer les prix source Clover.
5. **PP-02 :** garder Hochelaga non publié jusqu'à preuve officielle; configuration visible = Saint-Léonard seulement. **PP-17 :** API mobile dormante/non liée, pas de CTA app.
6. **Marketplaces et fiches :** 8 écarts Uber, identifier Skip, ne pas lier DoorDash 27982486; mettre à jour Google Business/Apple Maps via session propriétaire (heures 11–23 approuvées).
7. **Photos/cuisine :** 60 visuels et 4 photos principales de parts; demander les originaux à la cuisine; matrice allergènes réelle. Pas d'images générées.
8. **Fraude :** valider CI et comportement du snippet officiel déjà ajouté au PR #55 sur `/account`, `/checkout`, `/orders/:id`; aucun claim de détection d'appel.

Le plugin Windsor.ai a été proposé pour Google Business Profile, GA4 et Google Merchant Center; il n'est pas connecté.
