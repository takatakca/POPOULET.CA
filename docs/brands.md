# POPOULET.CA — marque et succursales

Ce dépôt contient **une seule marque : Po Poulet**. Les instructions multi-marques du dépôt parent PPP ne s'appliquent pas à cette copie. Ne pas réintroduire le registre des 18 franchises, des menus d'autres marques ou des liens de livraison d'autres restaurants.

## Sources applicatives

- `src/config/brands.ts` : marque unique `popoulet`, domaine canonique `popoulet.ca`, nom Po Poulet, contenu FR/EN et identifiants de cuisine. `resolveBrandId()` résout le domaine et retombe sur Po Poulet.
- `src/config/locations.ts` : deux succursales publiées dans l'application — NDG, 6280 av. Somerled, et Saint-Léonard, 5839 rue Jean-Talon E. Les deux affichent 11 h–23 h tous les jours selon la décision de Matt du 2026-12-06.
- `data/company.json` : source des informations publiques de marque et registre des lieux; Hochelaga y est non publié et en conflit de statut/adresse (PP-02). Ne pas le réactiver sans décision de Matt/Pierre.
- `src/config/delivery.ts` : livraison directe limitée à NDG, frais fixes de 5,00 $, 12 FSA et rayon indicatif de 6 km. Ne pas étendre à Saint-Léonard ou Hochelaga sans nouvelle décision.
- `src/data/catalog.generated.ts` et les sources catalogue maître v3 : menu Po Poulet seulement. Clover demeure l'autorité des prix.

## Liens de commande

- Un lien externe ne doit être rendu visible que si l'identité du magasin, l'URL et son état actif sont vérifiés.
- DoorDash 27982486 est explicitement interdit pour Po Poulet; ne jamais l'ajouter.
- Le lien DoorDash 34494017 présent comme entrée désactivée dans `src/config/brands.ts` est noté comme ancien/inactif et ne constitue pas une autorisation de publication.
- Uber Eats et Skip restent non confirmés pour le magasin NDG; ne pas fabriquer d'URL ni réutiliser les liens d'une autre marque.
- Les boutons et le flux de commande du site ne prouvent pas qu'un paiement ou qu'une commande fonctionne en production. Voir `docs/DEPLOYMENT.md` et `docs/BLOCAGES.md`.

## Hôtes et publication

Le domaine public attendu est `https://popoulet.ca`. Les hôtes de prévisualisation doivent rester non indexés. L'application utilise des fonctions serveur et une base PostgreSQL : une copie statique ou le lien On2Go de la page d'attente ne constitue pas le nouveau site. Aucun déploiement avant confirmation de l'application Coolify Po Poulet, de sa base, de la sauvegarde et du retour arrière par le développeur responsable.
