# Blocages et décisions en attente — Po Poulet (popoulet.ca)

Signé : Taktak — 2026-12-05. Règle du groupe : conflit entre sources = STOP et demande à Matt, jamais deviner. Chaque ligne indique ce que le site fait en attendant.

| Code | Sujet | Conflit / blocage | Ce que le site fait | Décision requise |
|---|---|---|---|---|
| PP-01 | Heures NDG (6280 av. Somerled) | COMPANY-INFORMATION v3 (2026-10-31) : 11:00–23:00 partout, seule exception PPP NDG 16:00–3:00. Fiche maître Po Poulet (addendum 2026-11-05) : NDG = 16h–3h pour toutes les marques (règle de Pierre). Google Maps et Apple Maps affichent 16h–3h ; Yellow Pages affiche 11h–23h. | Heures NDG non affichées ; la page dit « appelez-nous au 450-999-4999 ». | Matt : heures officielles de Po Poulet NDG. |
| PP-02 | Hochelaga (3583 rue Sainte-Catherine E) | Statut : fiche maître = « en pause / fermé, ne pas utiliser » (conflit pause vs fermé non tranché) ; fichier des blocages = déménagement vers 5839 Jean-Talon E. Code postal : H1W 2E6 (COMPANY-INFORMATION, fiche annuaire) contre H1W 3E4 (README et issue nº 1). | Emplacement non publié (`published:false` dans `data/company.json`). Code postal du README retiré. | Matt ou Pierre : ouvert, en pause ou fermé ? Bon code postal ? |
| PP-03 | Liens de commande DoorDash et Uber Eats | Aucune URL publique vérifiée dans les sources lues (magasins DoorDash 27982486 et 41946420 connus, URL non confirmées). | Boutons absents ; commande par téléphone. `orderLinks` dans `data/company.json` à remplir. | URL publiques confirmées. |
| PP-04 | Photos officielles | Les exports Canva finis (bandeau jaune + titre) ne sont pas dans le dépôt ; le flux Merchant pointe vers des images « À HÉBERGER ». | Site sans photo de plat (texte seulement, aucune image générée). | Déposer les exports dans `public/images/produits/` puis relier. |
| PP-05 | Snippet d'alerte fraude officiel de la marque | Le paquet officiel (Drive 1CJJbQtG2Vgi5cYjKo9ixXF85J00ThTQa, zip de 28 snippets) n'est pas lisible depuis cette session. | `src/fraud-alert.html` dérive du composant takatak.ca du 2026-10-30, texte personnalisé Po Poulet, intégré sur /commander. | Remplacer par `alerte-fraude-popoulet.html` du zip si différent. |
| PP-06 | Commande en ligne avec paiement (Clover) | Exige les clés Clover LIVE (jamais en mode test) dans les variables Coolify, hors dépôt. | Non construit. Aucune page de paiement ni de connexion pour l'instant ; l'alerte fraude est déjà en place pour quand elles existeront. | Matt : feu vert et clés LIVE posées par le propriétaire dans Coolify. |
| PP-07 | Déploiement | Contabo : serveur revenu le 2026-12-05 ; réparation et déploiements délégués au développeur de Matt (ne pas relancer). Brief nº 1 : ne pas déployer. | Aucun déploiement. `Dockerfile` prêt, jamais exécuté. Livraison par PR, non fusionnée. | Matt : fusionner et déployer quand il le décide. |
| PP-08 | Analytique GA4 (G-7BFBQEJ4DP) | Dépose des témoins ; Loi 25 (Québec) demande un consentement. | Pas de GA4 dans le site. | Matt : bandeau de consentement, oui ou non. |
| PP-09 | Portée du menu | Le catalogue maître v3 contient 198 fiches (pizza, tacos, sous-marins, etc.) ; DoorDash NDG de référence a 173 items. | Les 198 fiches affichées, comme le flux Merchant Po Poulet. | Matt : confirmer que les 198 vont sur popoulet.ca. |
| PP-10 | Prix « dès » | Pour les produits avec formats (pizza, poutine…), le catalogue donne un prix de base et des formats d'affiche ; le format du prix de base n'est pas nommé (ex. Pizza Napolitaine : base 10,00 $, puis 10" 13,99 $). | Affichage « dès 10,00 $ » + formats listés. Aucun prix modifié. | Matt : nommer le format du prix de base. |
| PP-11 | Anomalie du catalogue | L'en-tête « Desserts (17) » ne liste que 16 fiches ; le total reste 198. | Les 16 fiches présentes sont affichées. | Vérifier si une fiche Dessert manque. |

## En attente d'un « oui » de Matt (aucun envoi fait)

- Courriel de corrections Pages Jaunes v2 (prêt, attend « envoie »).
- Les liens du site sur les fiches Yellow Pages sont faux (NDG → pppmtl.com/marques/pouletpoulet, SL → pppmtl.com/marques/bolon) ; la fiche Google Maps NDG affiche clover.com au lieu de popoulet.ca. Corrections aux plateformes = envois externes, non faits.
