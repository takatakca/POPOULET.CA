# Passation agent — 2026-12-06 (Taktak)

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
