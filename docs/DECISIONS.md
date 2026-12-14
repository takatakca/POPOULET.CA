# Décisions approuvées

Source : ordres de Matt. Signé Taktak.

- 2026-12-06 : le site est une copie du code pppmtl, rebrandée (logo, nom, textes, menu, données). On ne rebâtit pas.
- 2026-12-06 : données de Po Poulet seulement. NDG 6280 av. Somerled (O'Crêpe = 6284, autre marque), Saint-Léonard 5839 rue Jean-Talon E, (450) 999-4999, 11 h–23 h (16 h–3 h = PPP NDG seulement), prix v3, mot « breuvage ».
- Suppléments : DUO +2,50 $ (breuvage), TRIO +5 $, COMBO +7 $, plats principaux seulement. Plateformes ×1,20 ; ramassage app ×1,15.
- Photos réelles seulement ; aucun prix dans les visuels ni les publications.
- Clover = autorité des prix, LIVE seulement. PostgreSQL (Coolify) seulement, jamais MongoDB. Pas de WordPress.
- Hypothèses de Taktak à confirmer : DUO/TRIO/COMBO sur Sous-marins, Pita/Wrap/Assiette, Casse-croûte, Mexicain ; livraison du site désactivée ; liens DoorDash 27982486 et téléphone TripAdvisor 514-458-4587 jamais utilisés.

- 2026-12-10 (Matt, « oui à tout ») : exécuter les 11 points bloqués, meilleure décision intelligente, ne plus demander point par point. Logo/photos = librairie ChatGPT takatak.ca@gmail.com (Drive/Canva, dossier marque). Prix loi catalogue v3 : ramassage ×1,15, livraison ×1,20, mêmes articles et mêmes prix partout. 22 articles v3 à ajouter dans Clover. Heures NDG = 11 h–23 h partout (corriger Google et Apple). Clés Clover / cible de déploiement : utiliser notes GitHub/Drive/coffre ; si une clé précise manque vraiment, la noter une seule fois précisément et continuer tout le reste. Notes complètes GitHub + Drive à chaque étape.
- 2026-12-10 : livraison site confirmée = PPP maître — frais fixe 5,00 $, 12 FSA autour de NDG, rayon 6 km, succursale NDG seulement (valeurs vérifiées identiques à pppmtl.com main).
- 2026-12-10 : GA4 = OUI avec consentement distinct préalable (Loi 25), G-7BFBQEJ4DP, choix horodaté, révocable depuis le pied de page.
- 2026-12-10 : logo officiel = « Logo Po-Poulet suggestion.png » (Drive, poulet en uniforme bleu) — approuvé par le oui-à-tout ; le provisoire texte « PO POULET » est remplacé.
- 2026-12-10 : DoorDash magasin 27982486 = INTERDIT de lier (ancienne commande NDG ; test brands.test.ts + interdiction interne). Ne jamais le mettre en lien sur le site.

## Décisions opérationnelles dérivées de l'ordre Matt « OUI À TOUT » (10 décembre 2026)

- **PP-02 — Hochelaga :** ne pas publier ni ajouter cette adresse à Po Poulet pour le moment. La fiche maître indique pause/fermé et les sources donnent deux adresses incompatibles. La configuration BMBD de Po Poulet reste Saint-Léonard seulement; aucun lieu NDG/Hochelaga ne doit être exposé sans preuve officielle plus récente.
- **PP-09 — Catalogue :** périmètre approuvé = 198 produits du catalogue maître v3. La mise en production BMBD doit réconcilier les compteurs accueil/menu avec ces 198. Les trois promotions téléphoniques restent hors Clover et hors compte produit; ne pas créer de doublons.
- **PP-10 — Prix sans format de base nommé :** afficher « Dès 10,00 $ » et ne présenter que les formats réellement vérifiés; ne jamais inventer une taille ou modifier un prix Clover sans preuve.
- **PP-17 — API mobile :** conserver l'API en compatibilité, dormante et non liée depuis le site; ne pas annoncer d'application native ni publier de CTA de téléchargement tant qu'aucune application Po Poulet n'est disponible.
- **PP-18 — Alerte fraude :** utiliser le snippet officiel `alerte-fraude-popoulet.html` du ZIP du 30 octobre sur les étapes sensibles. Le web ne détecte pas un appel actif; l'avertissement se présente à l'arrivée sur compte/checkout/confirmation.
- Ces choix exécutent l'ordre « OUI À TOUT » de façon prudente; ils n'autorisent pas à contourner les accès MFA, secrets, contrôles de sécurité ou la revue de code.
